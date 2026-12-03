/**
 * src/scripts/light-table/lightbox.ts — THE VIEWING STATION
 *
 * A native <dialog>, opened with showModal(). That gives, for free, what
 * used to be hand-built: the rest of the page made inert, the top layer
 * (nothing on the board can stack above it), and Escape. The hand-rolled
 * Tab trap is gone too; a modal dialog keeps focus inside itself and the
 * browser's own chrome, which is the behaviour readers expect.
 *
 * Plates are links to their plate records. A plain click opens the
 * station instead; a modified click (new tab, new window) and a middle
 * click are left to the browser, so the record is always one gesture
 * away.
 */
import type { PlateRecord } from './types';
import { clamp } from './board';
import { buildVerso, versoLabel } from './verso';

const LB_MAX = 4;
/** Past this the station copy runs out of pixels; fetch the detail file. */
const DETAIL_AT = 1.5;
const FADE_MS = 300;

export function createLightbox(o: {
  modal: HTMLDialogElement;
  table: HTMLElement;
  plates: PlateRecord[];
  wasDrag: () => boolean;
  /** Is this plate lying face-down on the desk? It opens showing its back. */
  isFaceDown?: (i: number) => boolean;
  /** Hands the side the reader left the print on back to the desk. */
  onClose?: (i: number, faceDown: boolean) => void;
  series: string;
  photographer: string;
  reduceMotion: boolean;
  signal: AbortSignal;
}) {
  const { modal, table, plates, wasDrag, isFaceDown, onClose, series, photographer, reduceMotion, signal } = o;
  const sig = { signal };
  const total = plates.length;

  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;
  const img = $<HTMLImageElement>('lightbox-img')!;
  const stage = $('lightbox-stage')!;
  const titleEl = $('lightbox-plate-title');
  const specsEl = $('lightbox-specs');
  const coordsEl = $('lightbox-coords');
  const captionEl = $('lightbox-caption');
  const notesEl = $('lightbox-notes');
  const progressEl = $('lightbox-progress');
  const liveEl = $('lightbox-live');
  const orderPrintEl = $<HTMLAnchorElement>('lightbox-order-print');
  const licenseEl = $<HTMLAnchorElement>('lightbox-license');
  const recordEl = $<HTMLAnchorElement>('lightbox-record');
  const actionsEl = $('lightbox-actions');
  const closeBtn = $('close-lightbox');
  const printEl = $('lightbox-print');
  const versoEl = $('lightbox-verso');
  const turnBtn = $<HTMLButtonElement>('btn-turn');
  const turnLabel = $('btn-turn-label');
  const zoomBtns = ['btn-zoom-in', 'btn-zoom-out', 'btn-zoom-reset']
    .map((id) => $<HTMLButtonElement>(id))
    .filter((b): b is HTMLButtonElement => !!b);
  const licenseEmail = modal.dataset.licenseEmail || '';
  const thumbnails = Array.from(document.querySelectorAll<HTMLButtonElement>('.thumbnail-btn'));

  const isOpen = () => modal.open;

  /* The open plate belongs in the URL — it makes a view shareable and is
     what the plate index links back into. replaceState: stepping through
     fourteen plates shouldn't cost fourteen presses of Back. */
  const syncUrl = (no: string | null) => {
    const url = new URL(window.location.href);
    if (no) url.searchParams.set('plate', no);
    else url.searchParams.delete('plate');
    history.replaceState(history.state, '', url);
  };

  /* ══ ZOOM ══════════════════════════════════════════════════════════
     Transform-scaling an image stretches a bitmap rasterized at 1x —
     that's the blur. So the transform is used only WHILE a gesture is in
     flight; once it settles the zoom is written to the element's real
     width/height ("baked") and the browser redraws from the full file. */
  let current = 0;
  let lastFocus: HTMLElement | null = null;
  let lbScale = 1;
  let lbX = 0;
  let lbY = 0;
  let baseW = 0;
  let baseH = 0;
  let insetX = 0; // the mat — padding + border — which mustn't grow with zoom
  let insetY = 0;
  let baked = false;
  let detailWanted = false;
  let bakeTimer = 0;
  let closeTimer = 0;

  /* ── THE PRINT'S OWN SIZE ──────────────────────────────────────
     The <img> carries width/height attributes so it holds its shape
     before the file lands — but those make its BOX as wide as the full
     file, and max-height then letterboxes the picture inside it. A tall
     photograph on a short screen came out as a wide box with the picture
     in the middle: white mat bulging out at both sides, and a back (which
     copies the box) nearly square. So the box is fitted to the picture
     itself — contain-fit of the real aspect into the stage, plus the mat
     — and that fitted size is the print's resting size. */
  let fitW = 0;
  let fitH = 0;

  const fitBox = (fromRecord = false) => {
    const rec = plates[current];
    // right after a new src the element can still report the LAST file's
    // size, so before load the record's own dimensions are the truth
    const nw = (!fromRecord && img.naturalWidth) || rec.w;
    const nh = (!fromRecord && img.naturalHeight) || rec.h;
    const host = img.parentElement;
    if (!nw || !nh || !host) return;
    const cs = getComputedStyle(img);
    const px = (v: string) => parseFloat(v) || 0;
    const mx = px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth);
    const my = px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth);
    const k = Math.min((host.clientWidth - mx) / nw, (host.clientHeight - my) / nh, 1);
    if (!(k > 0)) return;
    fitW = Math.round(nw * k + mx);
    fitH = Math.round(nh * k + my);
    if (!baked) {
      img.style.width = `${fitW}px`;
      img.style.height = `${fitH}px`;
    }
  };

  const unbake = () => {
    if (!baked) return;
    baked = false;
    for (const p of ['maxWidth', 'maxHeight', 'flexShrink'] as const) img.style[p] = '';
    // back to the print's resting size, not to the attribute-sized box
    img.style.width = fitW ? `${fitW}px` : '';
    img.style.height = fitH ? `${fitH}px` : '';
  };

  const measure = () => {
    unbake();
    const { transform, transition } = img.style;
    img.style.transition = 'none';
    img.style.transform = 'none';
    const r = img.getBoundingClientRect();
    baseW = r.width;
    baseH = r.height;
    const cs = getComputedStyle(img);
    const px = (v: string) => parseFloat(v) || 0;
    insetX = px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth);
    insetY = px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth);
    img.style.transform = transform;
    img.style.transition = transition;
  };

  const visualW = () => (baked ? (baseW - insetX) * lbScale + insetX : baseW * lbScale);
  const visualH = () => (baked ? (baseH - insetY) * lbScale + insetY : baseH * lbScale);

  /** Pan clamped to the print's own edges, so it follows the pointer 1:1. */
  const clampLb = () => {
    const rect = stage.getBoundingClientRect();
    const ox = Math.max(0, (visualW() - rect.width) / 2);
    const oy = Math.max(0, (visualH() - rect.height) / 2);
    lbX = clamp(lbX, -ox, ox);
    lbY = clamp(lbY, -oy, oy);
  };

  const bake = () => {
    img.classList.remove('is-zooming');
    img.style.transition = 'opacity 200ms ease';
    if (lbScale === 1) {
      unbake();
      img.style.transform = `translate3d(${lbX}px, ${lbY}px, 0)`;
      return;
    }
    baked = true;
    img.style.maxWidth = 'none';
    img.style.maxHeight = 'none';
    img.style.flexShrink = '0';
    img.style.width = `${(baseW - insetX) * lbScale + insetX}px`;
    img.style.height = `${(baseH - insetY) * lbScale + insetY}px`;
    clampLb();
    img.style.transform = `translate3d(${lbX}px, ${lbY}px, 0)`;
  };

  const applyLb = (animate = false) => {
    unbake();
    clampLb();
    // will-change only during the gesture — left on, it pins the layer
    // at whatever scale it was last rasterized
    img.classList.add('is-zooming');
    img.style.transition = animate
      ? 'transform 220ms cubic-bezier(0.25, 1, 0.5, 1), opacity 200ms ease'
      : 'transform 0s, opacity 200ms ease';
    img.style.transform = `translate3d(${lbX}px, ${lbY}px, 0) scale(${lbScale})`;
    img.style.cursor = lbScale > 1 ? 'grab' : 'zoom-in';
    window.clearTimeout(bakeTimer);
    bakeTimer = window.setTimeout(bake, 150);
  };

  const resetLb = (animate = false) => {
    lbScale = 1;
    lbX = 0;
    lbY = 0;
    applyLb(animate);
  };

  /** Fetch the big file once, in the background, and swap it in when decoded. */
  const requestDetail = () => {
    if (detailWanted) return;
    const rec = plates[current];
    if (!rec.detail || rec.detail === rec.full) return;
    detailWanted = true;
    const pre = new Image();
    pre.decoding = 'async';
    pre.onload = () => {
      if (plates[current] === rec && isOpen()) img.src = rec.detail;
    };
    pre.src = rec.detail;
  };

  /** Zoom about a client point, keeping it fixed. */
  const zoomLbAt = (clientX: number, clientY: number, next: number, animate = false) => {
    if (faceDown) return; // nothing to inspect on the back with a loupe
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const target = clamp(next, 1, LB_MAX);
    const ux = (clientX - cx - lbX) / lbScale;
    const uy = (clientY - cy - lbY) / lbScale;
    lbX = clientX - cx - ux * target;
    lbY = clientY - cy - uy * target;
    lbScale = target;
    if (lbScale === 1) {
      lbX = 0;
      lbY = 0;
    }
    if (lbScale > DETAIL_AT) requestDetail();
    applyLb(animate);
  };

  const stepZoom = (delta: number) => {
    const rect = stage.getBoundingClientRect();
    zoomLbAt(rect.left + rect.width / 2, rect.top + rect.height / 2, lbScale + delta, true);
  };

  /* ══ TURNING THE PRINT OVER ════════════════════════════════════════
     The print and its back are two faces of one card (#lightbox-print,
     preserve-3d); turning it is a rotateY on the card. The back is laid
     exactly over the image's own box — mat included — measured from the
     image's offsets, which a transform doesn't change. A turned print
     can't be zoomed, and moving to another plate brings it up face-up. */
  let faceDown = false;

  const placeVerso = () => {
    if (!versoEl) return;
    versoEl.style.left = `${img.offsetLeft}px`;
    versoEl.style.top = `${img.offsetTop}px`;
    versoEl.style.width = `${img.offsetWidth}px`;
    versoEl.style.height = `${img.offsetHeight}px`;
  };

  const fillVerso = () => {
    if (!versoEl) return;
    const rec = plates[current];
    versoEl.textContent = '';
    versoEl.append(buildVerso(rec, series));
    versoEl.setAttribute('aria-label', versoLabel(rec, photographer));
  };

  const setFace = (down: boolean, animate = !reduceMotion) => {
    if (down) {
      resetLb();
      fillVerso();
      placeVerso();
    }
    faceDown = down;
    if (printEl) {
      printEl.style.transition = animate ? '' : 'none';
      printEl.style.transform = down ? 'rotateY(180deg)' : '';
    }
    img.setAttribute('aria-hidden', String(down));
    versoEl?.setAttribute('aria-hidden', String(!down));
    turnBtn?.setAttribute('aria-pressed', String(down));
    if (turnLabel) turnLabel.textContent = down ? 'Turn back' : 'Turn over';
    zoomBtns.forEach((b) => (b.disabled = down));
    img.style.cursor = down ? 'default' : 'zoom-in';
  };

  /* ══ PLATES ════════════════════════════════════════════════════════ */

  const preload = (i: number) => {
    const rec = plates[(i + total) % total];
    if (rec) new Image().src = rec.full;
  };

  const setThumb = (i: number) => {
    thumbnails.forEach((t, n) => {
      const on = n === i;
      t.classList.toggle('opacity-100', on);
      t.classList.toggle('border-caprock', on);
      t.classList.toggle('opacity-40', !on);
      t.classList.toggle('border-transparent', !on);
      if (on) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
      t.setAttribute('aria-current', on ? 'true' : 'false');
    });
  };

  /** Show plate `index`. `announce` speaks it through the live region —
      for moving between plates, not for opening, where the dialog's own
      label already says what it is. */
  const loadPlate = (index: number, announce = true) => {
    current = (index + total) % total;
    const rec = plates[current];
    detailWanted = false;
    if (faceDown) setFace(false, false); // a new plate comes up face-up
    resetLb();

    /* width/height ATTRIBUTES, set before the file starts downloading,
       let the browser hold the frame's shape pre-decode. Without them
       the box is 0 until the file lands, then snaps — the page jump. */
    if (rec.w && rec.h) {
      img.width = rec.w;
      img.height = rec.h;
    } else {
      img.removeAttribute('width');
      img.removeAttribute('height');
    }
    img.classList.add('is-loading');
    img.src = rec.full;
    // fitted from the record's own dimensions now, so it holds the right
    // shape before the file lands; refined from the real file on load
    fitBox(true);
    img.alt = rec.title;

    if (titleEl) {
      titleEl.textContent = '';
      const tag = document.createElement('span');
      tag.className = 'text-iron/40';
      tag.textContent = rec.plate;
      titleEl.append(tag, document.createTextNode(` • ${rec.title}`));
    }
    if (specsEl) specsEl.textContent = rec.specs;
    if (coordsEl) coordsEl.textContent = rec.coords;
    if (captionEl) captionEl.textContent = rec.caption;
    notesEl?.classList.toggle('hidden', !rec.caption);
    if (progressEl) progressEl.textContent = `Plate ${current + 1} of ${total}`;
    if (liveEl && announce) liveEl.textContent = `Plate ${current + 1} of ${total}: ${rec.plate}, ${rec.title}`;

    // an untitled plate has no record page
    if (recordEl) {
      recordEl.hidden = !rec.href;
      recordEl.href = rec.href || '#';
    }

    // prints and licensing: gated per gallery by `sellable`; a print also
    // needs a real checkout link per plate
    const canPrint = rec.sellable && !!rec.printLink;
    const canLicense = rec.sellable && !!licenseEmail;
    if (orderPrintEl) {
      orderPrintEl.classList.toggle('hidden', !canPrint);
      orderPrintEl.href = canPrint ? rec.printLink : '#';
    }
    if (licenseEl) {
      licenseEl.classList.toggle('hidden', !canLicense);
      if (canLicense) {
        const subject = encodeURIComponent(`Licensing inquiry — ${rec.plate}: ${rec.title}`);
        licenseEl.href = `mailto:${licenseEmail}?subject=${subject}`;
      }
    }
    // nothing to offer? don't leave a bordered empty row behind
    actionsEl?.classList.toggle('hidden', !rec.href && !canPrint && !canLicense);

    setThumb(current);
    syncUrl(rec.no);
    preload(current + 1);
    preload(current - 1);
  };

  img.addEventListener(
    'load',
    () => {
      img.classList.remove('is-loading');
      fitBox();
      measure();
      applyLb();
      placeVerso();
    },
    sig,
  );

  /* ══ OPEN / CLOSE ══════════════════════════════════════════════════ */

  const open = (index: number, from: HTMLElement | null) => {
    if (modal.open) {
      loadPlate(index);
      return;
    }
    window.clearTimeout(closeTimer);
    lastFocus = from;
    modal.classList.add('opacity-0');
    modal.showModal();
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.remove('opacity-0')));
    loadPlate(index, false);
    // picked up from the desk face-down: it arrives showing its back
    if (isFaceDown?.(current)) setFace(true, false);
    closeBtn?.focus();
  };

  /** Fade, then close. The dialog's own `close` event does the cleanup,
      so a close the browser forces (Escape it won't let us defer) is
      tidied exactly the same way. */
  const close = () => {
    if (!modal.open || closeTimer) return;
    modal.classList.add('opacity-0');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    closeTimer = window.setTimeout(() => modal.close(), reduceMotion ? 0 : FADE_MS);
  };

  modal.addEventListener(
    'cancel',
    (e) => {
      e.preventDefault();
      close();
    },
    sig,
  );

  modal.addEventListener(
    'close',
    () => {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
      modal.classList.add('opacity-0');
      syncUrl(null);
      // put it back on the desk the way up the reader left it
      onClose?.(current, faceDown);
      if (faceDown) setFace(false, false);
      resetLb();
      if (liveEl) liveEl.textContent = '';
      lastFocus?.focus();
      lastFocus = null;
    },
    sig,
  );

  /* ══ WIRING ════════════════════════════════════════════════════════ */

  table.querySelectorAll<HTMLElement>('[data-lightbox-trigger]').forEach((trigger) => {
    trigger.addEventListener(
      'click',
      (e) => {
        // new tab, new window, download: the link's own job
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        if (wasDrag()) return; // a drag that ended over a plate, not a click
        open(Number(trigger.dataset.index), trigger);
      },
      sig,
    );
  });

  thumbnails.forEach((thumb) =>
    thumb.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        loadPlate(Number(thumb.dataset.index || 0));
      },
      sig,
    ),
  );

  const on = (id: string, fn: () => void) =>
    $(id)?.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        fn();
      },
      sig,
    );
  on('nav-prev', () => loadPlate(current - 1));
  on('nav-next', () => loadPlate(current + 1));
  on('btn-zoom-in', () => stepZoom(0.5));
  on('btn-zoom-out', () => stepZoom(-0.5));
  on('btn-zoom-reset', () => resetLb(true));
  on('btn-turn', () => {
    setFace(!faceDown);
    if (liveEl) liveEl.textContent = faceDown ? `Turned over: ${versoLabel(plates[current], photographer)}` : 'Turned back to the photograph';
  });
  // the back itself: click it to turn the print face-up again
  versoEl?.addEventListener(
    'click',
    (e) => {
      e.stopPropagation();
      setFace(false);
    },
    sig,
  );
  on('close-lightbox', close);
  on('btn-fullscreen', () => {
    if (!document.fullscreenElement) modal.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  // the backdrop — anything that isn't the print or a control — closes
  modal.addEventListener(
    'click',
    (e) => {
      if ((e.target as HTMLElement).closest('a, button, #lightbox-img, #lightbox-verso, #lightbox-notes, #thumbnail-strip')) return;
      close();
    },
    sig,
  );

  stage.addEventListener(
    'wheel',
    (e) => {
      if (!isOpen()) return;
      e.preventDefault();
      zoomLbAt(e.clientX, e.clientY, lbScale * Math.exp(-e.deltaY * 0.0018));
    },
    { passive: false, signal },
  );

  /* Pointer: drag to pan when zoomed, swipe to change plates when not. */
  const pointers = new Map<number, { x: number; y: number }>();
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;
  let lbMoved = false;
  let pinch = 0;
  let pinchScale = 1;

  const regrab = (x: number, y: number) => {
    dragging = true;
    startX = x;
    startY = y;
    originX = lbX;
    originY = lbY;
  };

  stage.addEventListener(
    'pointerdown',
    (e) => {
      if ((e.target as HTMLElement).closest('button')) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      lbMoved = false;
      if (pointers.size === 1) regrab(e.clientX, e.clientY);
      else if (pointers.size === 2) {
        dragging = false;
        const [a, b] = [...pointers.values()];
        pinch = Math.hypot(a.x - b.x, a.y - b.y);
        pinchScale = lbScale;
      }
    },
    sig,
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!isOpen() || !pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size >= 2 && pinch > 0) {
        const [a, b] = [...pointers.values()];
        zoomLbAt((a.x + b.x) / 2, (a.y + b.y) / 2, (Math.hypot(a.x - b.x, a.y - b.y) / pinch) * pinchScale);
        lbMoved = true;
        return;
      }
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 6) lbMoved = true;
      if (lbScale > 1) {
        lbX = originX + dx;
        lbY = originY + dy;
        applyLb();
      } else {
        // rubber-band the print with the finger, ready to change plates
        img.style.transition = 'none';
        img.style.transform = `translate3d(${dx * 0.55}px, 0, 0) scale(1)`;
      }
    },
    sig,
  );

  const release = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    const dx = e.clientX - startX;
    pointers.delete(e.pointerId);
    if (pointers.size === 1) {
      const [p] = [...pointers.values()];
      pinch = 0;
      regrab(p.x, p.y);
      return;
    }
    if (pointers.size > 0) return;
    dragging = false;
    pinch = 0;
    if (lbScale === 1 && lbMoved) {
      if (Math.abs(dx) > 60) loadPlate(dx < 0 ? current + 1 : current - 1);
      else applyLb(true); // spring back
    }
    window.setTimeout(() => {
      lbMoved = false;
    }, 0);
  };
  window.addEventListener('pointerup', release, sig);
  window.addEventListener('pointercancel', release, sig);

  // click / tap toggles a 2.5x inspection zoom on the point you touched
  img.addEventListener(
    'click',
    (e) => {
      if (lbMoved) return;
      if (lbScale === 1) zoomLbAt(e.clientX, e.clientY, 2.5, true);
      else resetLb(true);
    },
    sig,
  );

  window.addEventListener(
    'resize',
    () => {
      if (!isOpen()) return;
      fitBox();
      measure();
      applyLb();
      placeVerso();
    },
    sig,
  );

  /* Keys belong to the dialog — they act only while it holds focus,
     which a modal dialog always does while open. Escape is the dialog's
     own `cancel`, above. */
  modal.addEventListener(
    'keydown',
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowRight': loadPlate(current + 1); break;
        case 'ArrowLeft': loadPlate(current - 1); break;
        case '+': case '=': stepZoom(0.5); break;
        case '-': case '_': stepZoom(-0.5); break;
        case '0': resetLb(true); break;
        default: return;
      }
      e.preventDefault();
    },
    sig,
  );

  return { open, close, isOpen, syncUrl };
}
