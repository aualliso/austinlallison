#!/usr/bin/env node
// film-corners.mjs: a small corner editor that runs in your browser.
// For every camera-original clip (every take), drag the four corners of the
// projected picture; the straightened result is previewed live, and Save
// writes the corners into film-work/crops.json for the encode to use.
//
// Usage (from the website project folder):
//   node scripts/film-corners.mjs "F:\Allison Film Archive - Generation 0"
// then use the page it opens (http://localhost:4330). Stop with Ctrl+C.
//
// Starts from the corners film-crops.mjs detected, where it has run.
// Don't run film-crops.mjs while the editor is open: both write crops.json.
// Nothing in the scans folder is changed. Needs ffmpeg and ffprobe on PATH.

import http from 'node:http';
import { spawnSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { MARGIN, CANVAS, measure, placement, buildFilter, roundQuad } from './film-geometry.mjs';

const PORT = 4330;
const SKIP = /obsolete|[\\/]master[\\/]|[\\/]youtube[\\/]|\(old\)|copy/i;

const scansDir = process.argv[2];
if (!scansDir || !fs.existsSync(scansDir)) {
  console.error('Give the scans folder, e.g. node scripts/film-corners.mjs "F:\\Allison Film Archive - Generation 0"');
  process.exit(1);
}
const outDir = path.resolve('film-work');
const frameDir = path.join(outDir, 'frames');
fs.mkdirSync(frameDir, { recursive: true });
const cropsPath = path.join(outDir, 'crops.json');
const load = () => (fs.existsSync(cropsPath) ? JSON.parse(fs.readFileSync(cropsPath, 'utf8')) : {});
const saveAll = (c) => { fs.writeFileSync(cropsPath + '.tmp', JSON.stringify(c, null, 2)); fs.renameSync(cropsPath + '.tmp', cropsPath); };

// Same clip list as film-crops.mjs: every take, nothing obsolete.
function findClips() {
  const out = [];
  for (const year of fs.readdirSync(scansDir)) {
    if (!/^\d{4}$/.test(year)) continue;
    const yearDir = path.join(scansDir, year);
    if (!fs.statSync(yearDir).isDirectory()) continue;
    for (const num of fs.readdirSync(yearDir)) {
      if (!/^\d+$/.test(num)) continue;
      const walk = (dir) => {
        for (const name of fs.readdirSync(dir)) {
          const full = path.join(dir, name);
          if (fs.statSync(full).isDirectory()) { walk(full); continue; }
          if (!/\.mov$/i.test(name)) continue;
          const rel = path.relative(scansDir, full);
          if (SKIP.test(path.sep + rel)) continue;
          out.push({ reel: `${year}, ${num}`, rel });
        }
      };
      walk(path.join(yearDir, num));
    }
  }
  // Versions listed in reels.json that aren't camera originals but still need
  // corners (the 1965, 1 HD render).
  const reelsPath = path.join(outDir, 'reels.json');
  if (fs.existsSync(reelsPath)) {
    for (const r of JSON.parse(fs.readFileSync(reelsPath, 'utf8')).reels) {
      for (const v of r.versions) {
        if (v.kind === 'hd-render' && fs.existsSync(path.join(scansDir, v.source))) out.push({ reel: r.reel, rel: v.source });
      }
    }
  }
  return out.sort((a, b) => a.rel.localeCompare(b.rel, undefined, { numeric: true }));
}

// A raw .m2v stream records no length: count its frames instead.
function countDuration(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_packets',
    '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', file], { encoding: 'utf8' });
  const n = parseInt(r.stdout, 10);
  return n > 0 ? n / (30000 / 1001) : 0;
}

function probe(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || 'ffprobe failed');
  const j = JSON.parse(r.stdout);
  let duration = parseFloat(j.format.duration);
  if (!(duration > 0)) duration = countDuration(file);
  return { w: j.streams[0].width, h: j.streams[0].height, duration };
}

// Make sure every clip has an entry with a frame size, duration and corners.
const clips = findClips();
const crops = load();
for (const c of clips) {
  const e = crops[c.rel];
  if (e && e.version === 2 && e.frame && e.duration) continue;
  process.stdout.write(`Reading ${c.rel} ... `);
  try {
    const info = probe(path.join(scansDir, c.rel));
    const frame = { w: info.w, h: info.h };
    const used = {
      tl: [frame.w * 0.22, frame.h * 0.1], tr: [frame.w * 0.78, frame.h * 0.1],
      bl: [frame.w * 0.22, frame.h * 0.9], br: [frame.w * 0.78, frame.h * 0.9],
    };
    crops[c.rel] = { version: 2, reel: c.reel, frame, duration: info.duration, detected: null, used,
      margin: MARGIN, measure: measure(used), filter: buildFilter(used, MARGIN, frame),
      warnings: ['not detected: placed by hand'], thumb: c.rel.replace(/[\\/: ,]+/g, '_').replace(/\.mov$/i, ''),
      override: null, checked: false };
    console.log('ok');
  } catch (err) { console.log('FAILED: ' + err.message.split('\n')[0]); }
}
saveAll(crops);

// One full-size still per clip and position, made on first request.
function frameFile(rel, pos) {
  const e = load()[rel];
  const name = `${e.thumb}_${pos}.jpg`;
  const out = path.join(frameDir, name);
  if (!fs.existsSync(out)) {
    const t = Math.max(0, Math.min(e.duration - 0.5, e.duration * pos / 100));
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-ss', t.toFixed(2), '-i', path.join(scansDir, rel),
      '-frames:v', '1', '-q:v', '3', out]);
    if (r.status !== 0) throw new Error(String(r.stderr));
  }
  return out;
}

const json = (res, obj, code = 200) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  try {
    if (url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(PAGE);
    }
    if (url.pathname === '/api/clips') {
      const c = load();
      return json(res, { canvas: CANVAS, margin: MARGIN, clips: clips.filter((k) => c[k.rel]).map((k) => {
        const e = c[k.rel];
        return { rel: k.rel, reel: k.reel, frame: e.frame, used: e.used, detected: e.detected,
          margin: e.margin ?? MARGIN, checked: !!e.checked, warnings: e.warnings || [] };
      }) });
    }
    if (url.pathname === '/frame') {
      const file = frameFile(url.searchParams.get('rel'), parseInt(url.searchParams.get('pos') || '40', 10));
      res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'max-age=3600' });
      return fs.createReadStream(file).pipe(res);
    }
    if (url.pathname === '/api/save' && req.method === 'POST') {
      let body = '';
      req.on('data', (d) => { body += d; });
      req.on('end', () => {
        try {
          const { rel, corners, margin } = JSON.parse(body);
          const c = load();
          const e = c[rel];
          if (!e) return json(res, { error: 'unknown clip' }, 404);
          for (const k of ['tl', 'tr', 'bl', 'br']) {
            const p = corners[k];
            if (!Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite)) return json(res, { error: 'bad corners' }, 400);
          }
          const mg = Math.min(0.25, Math.max(0, Number(margin) || 0));
          const q = roundQuad(corners);
          e.override = { ...q, margin: mg };
          e.used = q; e.margin = mg; e.measure = measure(q);
          e.filter = buildFilter(q, mg, e.frame);
          e.checked = true;
          saveAll(c);
          json(res, { ok: true, measure: e.measure, placement: placement(q, mg) });
        } catch (err) { json(res, { error: err.message }, 500); }
      });
      return;
    }
    res.writeHead(404); res.end('not found');
  } catch (err) {
    json(res, { error: err.message.split('\n')[0] }, 500);
  }
});

server.listen(PORT, '127.0.0.1', () => {
  const url = `http://localhost:${PORT}`;
  console.log(`\nCorner editor running: ${url}  (Ctrl+C to stop)`);
  if (process.platform === 'win32') spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' });
});

// ---------------------------------------------------------------------------
const PAGE = String.raw`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Film corners</title>
<style>
*{box-sizing:border-box}
body{margin:0;font:14px system-ui,sans-serif;background:#1b1714;color:#ede7da;display:grid;grid-template-columns:260px 1fr;height:100vh}
#list{overflow:auto;border-right:1px solid #3a302a;padding:8px 0}
#list h3{margin:12px 12px 4px;font-size:12px;color:#b7a993;font-weight:600;letter-spacing:.05em}
#list button{display:flex;gap:8px;align-items:center;width:100%;text-align:left;background:none;border:0;color:#ede7da;padding:5px 12px;font:inherit;font-size:13px;cursor:pointer}
#list button:hover{background:#2a231e}#list button.on{background:#4a3c31}
.dot{width:9px;height:9px;border-radius:50%;flex:none;border:1.5px solid #8a7a6a}
.dot.done{background:#7dd77d;border-color:#7dd77d}.dot.flag{border-color:#e8b44f}
main{display:grid;grid-template-rows:auto 1fr auto;min-width:0;min-height:0}
header{padding:10px 16px;display:flex;gap:16px;align-items:baseline;border-bottom:1px solid #3a302a}
header b{font-size:16px}header span{color:#b7a993}
#work{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:16px;padding:16px;min-height:0}
#stage{position:relative;align-self:start;user-select:none;touch-action:none}
#stage img{display:block;width:100%;height:auto}
#stage svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.keep{fill:none;stroke:#7dff7d;stroke-width:1.5}.edge{fill:rgba(255,176,0,.06);stroke:#ffb000;stroke-width:2}
.h{fill:rgba(255,176,0,.25);stroke:#ffb000;stroke-width:2;cursor:grab}.h.sel{fill:#ffb000}
#side{display:flex;flex-direction:column;gap:12px}
#prev{position:relative;width:360px;height:270px;background:#000;overflow:hidden}
#prev img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none}
#stats{font-size:13px;color:#cbbfa9;line-height:1.6}
label{display:flex;gap:8px;align-items:center;font-size:13px}
footer{display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px;border-top:1px solid #3a302a;align-items:center}
footer button{background:#2a231e;color:#ede7da;border:1px solid #6a5a4c;border-radius:2px;padding:8px 12px;font:inherit;cursor:pointer}
footer button.primary{background:#ede7da;color:#211913;border-color:#ede7da;font-weight:600}
footer .hint{color:#8a7a6a;font-size:12px;margin-left:auto}
#msg{color:#9fd49a;font-size:13px}
</style></head><body>
<nav id="list"></nav>
<main>
<header><b id="title">Loading…</b><span id="file"></span><span id="count"></span></header>
<div id="work">
  <div id="stage"><img id="img" alt=""><svg id="svg"></svg></div>
  <div id="side">
    <div id="prev"><img id="pimg" alt=""></div>
    <div id="stats"></div>
    <label>Black margin <input id="margin" type="range" min="0" max="0.15" step="0.005"> <span id="mval"></span></label>
    <div id="msg"></div>
  </div>
</div>
<footer>
  <button class="primary" id="save">Save &amp; next (Enter)</button>
  <button id="copy">Copy previous clip's corners (C)</button>
  <button id="reset">Back to detected (R)</button>
  <button id="other">Another frame (F)</button>
  <span class="hint">Drag a corner · click one, then arrow keys nudge 1px (Shift: 10px) · Tab selects the next corner</span>
</footer>
</main>
<script>
const KEYS=['tl','tr','br','bl'];
const POS=[40,20,60,80,30,70];
let D,clips=[],i=0,q=null,margin=0.05,sel=null,pos=0,lastSaved=null;
const $=id=>document.getElementById(id);
const img=$('img'),svg=$('svg'),pimg=$('pimg');

async function init(){
  D=await (await fetch('/api/clips')).json();clips=D.clips;
  const first=clips.findIndex(c=>!c.checked);i=first<0?0:first;
  renderList();show();
}
function renderList(){
  let html='',reel='';
  clips.forEach((c,k)=>{
    if(c.reel!==reel){reel=c.reel;html+='<h3>'+reel+'</h3>'}
    const cls=c.checked?'done':(c.warnings.length?'flag':'');
    html+='<button data-k="'+k+'" class="'+(k===i?'on':'')+'"><span class="dot '+cls+'"></span>'+c.rel.split(/[\\/]/).slice(2).join('/')+'</button>';
  });
  $('list').innerHTML=html;
  $('list').querySelectorAll('button').forEach(b=>b.onclick=()=>{i=+b.dataset.k;show()});
  const done=clips.filter(c=>c.checked).length;
  $('count').textContent=done+' of '+clips.length+' checked';
  const on=$('list').querySelector('.on');if(on)on.scrollIntoView({block:'nearest'});
}
function clone(x){return JSON.parse(JSON.stringify(x))}
function show(){
  const c=clips[i];q=clone(c.used);margin=c.margin;pos=0;sel=null;
  $('title').textContent=c.reel;$('file').textContent=c.rel+(c.checked?'  ✓ saved':'');
  $('margin').value=margin;$('msg').textContent='';
  loadFrame();renderList();
}
function loadFrame(){
  const c=clips[i];const src='/frame?rel='+encodeURIComponent(c.rel)+'&pos='+POS[pos];
  img.onload=()=>draw();img.src=src;pimg.src=src;
}
function sc(){return img.clientWidth/clips[i].frame.w}
function grow(qq,m){const cx=(qq.tl[0]+qq.tr[0]+qq.bl[0]+qq.br[0])/4,cy=(qq.tl[1]+qq.tr[1]+qq.bl[1]+qq.br[1])/4,k=1+2*m;
  const o={};for(const n of KEYS)o[n]=[cx+(qq[n][0]-cx)*k,cy+(qq[n][1]-cy)*k];return o}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function measure(qq){const w=(dist(qq.tl,qq.tr)+dist(qq.bl,qq.br))/2,h=(dist(qq.tl,qq.bl)+dist(qq.tr,qq.br))/2;
  const t=(Math.atan2(qq.tr[1]-qq.tl[1],qq.tr[0]-qq.tl[0])+Math.atan2(qq.br[1]-qq.bl[1],qq.br[0]-qq.bl[0]))/2;
  return{w,h,aspect:w/h,tilt:t*180/Math.PI,key:Math.max(Math.abs(dist(qq.tl,qq.tr)-dist(qq.bl,qq.br))/w,Math.abs(dist(qq.tl,qq.bl)-dist(qq.tr,qq.br))/h)}}
function draw(){
  const s=sc(),f=clips[i].frame;
  svg.setAttribute('viewBox','0 0 '+img.clientWidth+' '+img.clientHeight);
  const pts=o=>KEYS.map(k=>(o[k][0]*s).toFixed(1)+','+(o[k][1]*s).toFixed(1)).join(' ');
  let h='<polygon class="keep" points="'+pts(grow(q,margin))+'"/><polygon class="edge" points="'+pts(q)+'"/>';
  for(const k of KEYS)h+='<circle class="h'+(sel===k?' sel':'')+'" data-k="'+k+'" cx="'+q[k][0]*s+'" cy="'+q[k][1]*s+'" r="9"/>';
  svg.innerHTML=h;
  const m=measure(q);
  $('stats').innerHTML='Tilt '+m.tilt.toFixed(1)+'° · keystone '+(m.key*100).toFixed(1)+'%<br>Picture '+Math.round(m.w)+' × '+Math.round(m.h)+' px · '+m.aspect.toFixed(2)+':1';
  $('mval').textContent=(margin*100).toFixed(1)+'%';
  preview();
}
// Live preview: the same corner-to-rectangle warp as the encode, as a CSS matrix3d.
function homography(src,dst){
  const A=[],b=[];
  for(let k=0;k<4;k++){const[x,y]=src[k],[u,v]=dst[k];
    A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
  for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;
    [A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];
    for(let r=0;r<8;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let k=c;k<8;k++)A[r][k]-=f*A[c][k];b[r]-=f*b[c]}}
  return b.map((v,k)=>v/A[k][k]).concat(1);
}
function preview(){
  const g=grow(q,margin),m=measure(g),C=D.canvas,box=$('prev');
  const S=box.clientWidth/C.w;
  const s=Math.min(C.w/m.w,C.h/m.h),ow=m.w*s*S,oh=m.h*s*S,ox=(box.clientWidth-ow)/2,oy=(box.clientHeight-oh)/2;
  const h=homography([g.tl,g.tr,g.br,g.bl],[[ox,oy],[ox+ow,oy],[ox+ow,oy+oh],[ox,oy+oh]]);
  pimg.style.width=clips[i].frame.w+'px';
  pimg.style.transform='matrix3d('+[h[0],h[3],0,h[6],h[1],h[4],0,h[7],0,0,1,0,h[2],h[5],0,h[8]].join(',')+')';
  pimg.style.clipPath='polygon('+KEYS.map(k=>g[k][0]+'px '+g[k][1]+'px').join(',')+')';
}
let drag=null;
svg.addEventListener('pointerdown',e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;
  sel=k;drag=k;svg.setPointerCapture(e.pointerId);draw()});
svg.addEventListener('pointermove',e=>{if(!drag)return;if(e.buttons===0){drag=null;return}
  const r=img.getBoundingClientRect(),s=sc(),f=clips[i].frame;
  q[drag]=[Math.max(0,Math.min(f.w,(e.clientX-r.left)/s)),Math.max(0,Math.min(f.h,(e.clientY-r.top)/s))];draw()});
const stop=()=>{drag=null};
svg.addEventListener('pointerup',stop);svg.addEventListener('pointercancel',stop);svg.addEventListener('lostpointercapture',stop);
window.addEventListener('resize',()=>draw());
$('margin').oninput=e=>{margin=+e.target.value;draw()};
async function save(){
  const c=clips[i];
  const r=await fetch('/api/save',{method:'POST',body:JSON.stringify({rel:c.rel,corners:q,margin})});
  const j=await r.json();
  if(!r.ok){$('msg').style.color='#e8b44f';$('msg').textContent='Not saved: '+j.error;return}
  c.used=clone(q);c.margin=margin;c.checked=true;lastSaved={q:clone(q),margin};
  if(i<clips.length-1)i++;show();
}
function copyPrev(){
  const src=lastSaved||(i>0?{q:clips[i-1].used,margin:clips[i-1].margin}:null);
  if(!src)return;q=clone(src.q);margin=src.margin;$('margin').value=margin;
  $('msg').style.color='#9fd49a';$('msg').textContent='Copied corners from '+(lastSaved?'the last saved clip':'the clip above');draw();
}
function reset(){const c=clips[i];q=clone(c.detected||c.used);margin=D.margin;$('margin').value=margin;draw()}
function other(){pos=(pos+1)%POS.length;loadFrame()}
$('save').onclick=save;$('copy').onclick=copyPrev;$('reset').onclick=reset;$('other').onclick=other;
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(e.key==='Enter'){e.preventDefault();save();return}
  if(e.key==='c'||e.key==='C'){copyPrev();return}
  if(e.key==='r'||e.key==='R'){reset();return}
  if(e.key==='f'||e.key==='F'){other();return}
  if(e.key==='Tab'){e.preventDefault();sel=KEYS[(KEYS.indexOf(sel)+1)%4];draw();return}
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(d&&sel){e.preventDefault();const n=e.shiftKey?10:1;q[sel]=[q[sel][0]+d[0]*n,q[sel][1]+d[1]*n];draw()}
});
init();
</script></body></html>`;
