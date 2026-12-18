// src/data/publications/index.ts
//
// The index the publications system has never had.
//
// It does NOT restate any citation. It reads the CITATION every article data
// file already exports, so the one list of what exists is the set of files in
// this folder. Add an article the normal way (data file + page) and it appears
// on /publications with no second edit; delete one and its entry goes with it.
// An article page that exists but is unreachable from the index becomes
// impossible by construction - which is how ja_cattle_company and
// newspapers_oil_and_railroad_land went missing from the hand-written page.
//
// REVISED 2026-10-12 for the catalogue redesign of /publications. Each entry
// can now carry a SHOW block: which "form" it appears in on the page
// (feature spread, newspaper, magazine, archive, book), its opening line, and
// which images to show. Images are named by FILE and resolved against the
// article's own FIGURES register, so captions, credits and alt text are read
// from the data file that already holds them - never typed twice. A piece
// with no SHOW block still appears: its form is derived from its section and
// its first figure is used, so a new article is never invisible.
//
// REVISED 2026-12-18: cv.astro now reads its publication lists from here
// too, so a title, volume or section is written once for both pages.
// - SECTIONS 'articles' is the three refereed articles only. Two pieces whose
//   data files still say status 'record' are placed by hand (EXTRAS `section`):
//   Maps and Newspapers under notes, Unusual Annotations under magazines.
// - dateValue() and sourceParts() are exported for the CV. sourceLine() is
//   built from sourceParts(), so a card and a CV line cannot disagree.
//
// Consumed by src/pages/publications.astro and src/pages/cv.astro. The
// home-page Publications leaf can move onto it next.

import type { Citation, FigureSet } from '../../lib/citation';

/* ------------------------------------------------------------------ *
 * 1. Read every article data module in this folder.
 * ------------------------------------------------------------------ */

type Mod = {
  CITATION?: Citation;
  default?: Citation;
  FIGURES?: FigureSet;
  NOTES?: unknown[];
};

// Vite resolves this at build time. Files starting with an underscore are
// conventionally non-routable in Astro, and _template.ts is not an article.
const modules = import.meta.glob<Mod>('./*.ts', { eager: true });

const slugOf = (path: string) => path.replace(/^\.\//, '').replace(/\.ts$/, '');

/* ------------------------------------------------------------------ *
 * 2. Presentation data that is NOT citation metadata.
 *
 * A thumbnail or an opening line is not a bibliographic fact, so it does
 * not belong in Citation. It belongs here, in one table, keyed by slug.
 *
 * The keys are checked against the modules above at build time: a typo
 * or a renamed data file throws instead of silently dropping an entry.
 * ------------------------------------------------------------------ */

/** Where a piece appears on /publications. */
export type Form = 'feature' | 'newspaper' | 'magazine' | 'archive' | 'book';

/** The three layouts a feature spread can take. */
export type Layout = 'portrait' | 'shelf' | 'panorama';

/**
 * What kind of physical object an image shows, so the page can present it as
 * that object rather than as one more shadowed rectangle:
 *   'print'     a photographic print - white border, lies flat
 *   'clipping'  newsprint or a printed advertisement - flat, no border
 *   'pamphlet'  a bound cover - spine edge, sits up off the page
 *   'document'  a manuscript or archival sheet - in a clear mylar sleeve
 *   'notebook'  a bound notebook page - held by photo corners
 *   'plate'     a modern photograph reproduced edge to edge (the default)
 */
export type ObjectKind = 'print' | 'clipping' | 'pamphlet' | 'document' | 'notebook' | 'plate';

/**
 * One image to show. Name it by `file` - the same file name used in the
 * article's FIGURES - and its caption, credit and alt come from there.
 * Use `src` instead (a path under /public) only for an image the article's
 * figure register does not contain; then supply alt/caption/credit here.
 * Any field given here overrides the register.
 */
export type ShowImage = {
  file?: string;
  src?: string;
  alt?: string;
  caption?: string;
  credit?: string;
  /** Short line for tight spots (archive slips); falls back to caption. */
  label?: string;
  /** CSS object-position for cropped frames, e.g. '40% 50%'. */
  position?: string;
  /** What the image is a picture of. Defaults to 'plate'. */
  object?: ObjectKind;
  /** 'whole' shows the entire image, never cropped, on a white ground -
      for wide title art whose lettering a crop would cut. Default 'cover'. */
  fit?: 'cover' | 'whole';
};

export type Show = {
  form: Form;
  /** Order within its form. Lower comes first. */
  order: number;
  /** Feature spreads only. */
  layout?: Layout;
  /** The piece's opening line, verbatim from the printed text. */
  lead?: string;
  images?: ShowImage[];
  /**
   * Figure files to leave out of the full image spread - e.g. a grey scan
   * of the same page a colour image above already shows.
   */
  exclude?: string[];
};

export type Extra = {
  /** Path under /public. Kept for the home-page leaf and the CV. */
  thumb?: string;
  /** Real description of what is VISIBLE. Empty string = decorative. */
  alt?: string;
  /** Override the derived section. Leave unset unless the rule is wrong. */
  section?: SectionId;
  /** How the piece appears on /publications. */
  show?: Show;
};

const EXTRAS: Record<string, Extra> = {
  /* ---- The three feature spreads ---------------------------------- */
  capitol_land_shq: {
    thumb: '/images/wiley_notes.jpg',
    alt: "H.A. Wiley's field notes",
    show: {
      form: 'feature',
      order: 1,
      layout: 'portrait',
      // The grey scan of the same notebook page the colour image shows.
      exclude: ['02-wiley-field-notes-p1.png'],
      lead:
        'During the closing years of the 1870s, vast areas of public lands owned by the State of Texas remained underutilized and their value unrealized as the state exited the Reconstruction period.',
      images: [
        {
          // The colour photograph of the notebook, not the grey scan in
          // FIGURES, so its caption and credit are given here.
          src: '/images/wiley_notes.jpg',
          alt: "The first page of H. A. Wiley's field notes, handwritten in ink on a worn, stained notebook page.",
          caption: 'Page one of field notes of work done by H. A. Wiley, compass man for J.T. Munson.',
          credit: 'Courtesy of the Texas State Library and Archives Commission',
          object: 'notebook',
        },
        {
          file: '03-munson-portrait.png',
          alt: 'Studio portrait of J.T. Munson, bearded, in a dark coat and bow tie.',
          object: 'print',
        },
      ],
    },
  },
  opportunity_knocking: {
    thumb: '/images/vaughan_land_company.jpg',
    alt: 'Advertisement for the Vaughan Land Company',
    show: {
      form: 'feature',
      order: 2,
      layout: 'shelf',
      lead:
        'The settlement of the Llano Estacado during the closing decades of the 1800s and first decades of the 1900s entails the narrative of many facets of contemporary American life.',
      images: [
        { file: 'vaughan_land_company_ad_1911.jpg', object: 'clipping' },
        { file: 'texas_steer_pamphlet_1907.jpg', object: 'pamphlet' },
        { file: 'monument_lake_ranch_ad_1908.jpg', object: 'clipping' },
        { file: 'vaughan_cars_portales.jpg', object: 'print' },
      ],
    },
  },
  spring_sprung_it: {
    thumb: '/images/spring_sprung_it.jpg',
    alt: 'The headwaters of the Missouri River',
    show: {
      form: 'feature',
      order: 3,
      layout: 'panorama',
      // Chosen by the author: not the article's first sentence, which reads
      // as an abstract.
      lead:
        'North America\u2019s longest river emanates from an elevated canyon nestled in the Centennial Mountains and Centennial Valley of southwestern Montana and meanders through miles of mountains, forests, and plains to discharge ultimately into the Gulf of Mexico more than 3,700 miles downstream.',
      images: [
        { file: 'utmost_spring_closeup.jpg' },
        { file: 'brower_hole_in_mountains.jpg', object: 'print' },
      ],
    },
  },

  /* ---- In the newspaper ------------------------------------------- */
  yellow_house_canyon: {
    thumb: '/images/yellow_house_canyon/cook_image.jpg',
    alt: 'Map of Lubbock County showing Yellow House Draw, Blackwater Draw, and the site of the 1877 battle',
    show: {
      form: 'newspaper',
      order: 1,
      lead: 'Precisely locating the 1877 battle of Yellow House Canyon remains a puzzle.',
      images: [{ file: 'cook_image.jpg', object: 'clipping' }],
    },
  },
  albert_pike: {
    thumb: '/images/albert_pike/albert_pike_crop.jpg',
    alt: 'Albert Pike in Masonic regalia',
    show: {
      form: 'newspaper',
      order: 2,
      lead: 'Pre-Civil War depictions of the Llano Estacado are rare, with pre-Texas Revolution versions even more scarce.',
      images: [{ file: 'albert_pike.jpg', position: '50% 20%', object: 'clipping' }],
    },
  },
  sharps_rifle: {
    thumb: '/images/judia_buffalo_stand.jpg',
    alt: 'A buffalo hunter\u2019s stand on the South Plains',
    show: {
      form: 'newspaper',
      order: 3,
      lead:
        'Dating to 1848, the Sharps rifle and its patented breech-loading, falling block design was a go-to firearm for snipers and long-distance shooters due to its accuracy and ease of use.',
      images: [{ file: 'judia_buffalo_stand.jpg', object: 'clipping' }],
    },
  },

  /* ---- In the magazine -------------------------------------------- */
  southwest_conference: {
    thumb: '/images/southwest_conference2.jpg',
    alt: 'Southwest Conference archival memorabilia',
    show: {
      form: 'magazine',
      order: 1,
      lead:
        'Conference realignment. It is the periodic buzzword that makes the rounds of college athletics for the past three or more decades as schools and conferences aim to sweeten their television contracts.',
      images: [{ file: 'southwest_collection1.jpg' }],
    },
  },
  lipscomb_county_courthouse: {
    thumb: '/images/lipscomb_county.jpg',
    alt: 'The Lipscomb County courthouse',
    show: {
      form: 'magazine',
      order: 2,
      images: [{ file: 'lipscomb_county.jpg', position: '36% 50%' }],
    },
  },
  comfortably_lodged: {
    thumb: '/images/comfortably_lodged/comfortably_lodged2.jpg',
    alt: 'A historic Texas county jail converted to a museum',
    show: {
      form: 'magazine',
      order: 3,
      images: [{ file: 'comfortably_lodged2.jpg' }],
    },
  },
  tumbleweed_smith: {
    thumb: '/images/tumbleweed_smith.jpg',
    alt: 'Tumbleweed Smith recording audio in Texas',
    show: {
      form: 'magazine',
      order: 4,
      // The article's title art: wide, lettered in an arc, so it is shown
      // whole rather than cropped.
      images: [{
        src: '/images/tumbleweed_smith.jpg',
        alt: 'The title art of the article: Tumbleweed Smith and the Sounds of Texas, lettered in an arc beneath sound waves',
        fit: 'whole',
      }],
    },
  },

  /* ---- From the archive ------------------------------------------- */
  maps_and_newspapers: {
    // A short piece, not one of the three refereed articles, though its data
    // file is status 'record'. Placed by hand until that status is settled.
    section: 'notes',
    thumb: '/images/maps_and_newspapers/der_texas.jpg',
    alt: 'Front page of Der Texas Demokrat',
    show: {
      form: 'archive',
      order: 1,
      images: [{ file: 'der_texas.jpg', label: 'German-Texas Civil War newspaper, 1864', object: 'document' }],
    },
  },
  ja_cattle_company: {
    show: {
      form: 'archive',
      order: 2,
      images: [
        {
          file: 'ja_deed_p1.jpg',
          label: 'Warranty deed, Charles Goodnight to Cornelia Adair, 1886',
          object: 'document',
        },
      ],
    },
  },
  unusual_annotations: {
    // A professional-newsletter piece (The Southwestern Archivist): with the
    // trade publications, where the CV has always listed it.
    section: 'magazines',
    thumb: '/images/unusual_annotations/unusual_annotations2.png',
    alt: "Detail of the annotations on Stephen F. Austin's 1835 map of Texas",
    show: {
      form: 'archive',
      order: 3,
      images: [{ file: 'unusual_annotations1.png', object: 'document' }],
    },
  },
  newspapers_oil_and_railroad_land: {
    show: {
      form: 'archive',
      order: 4,
      images: [
        {
          file: 'high_bridge_pecos_canon.jpg',
          label: 'High Bridge, Pecos Ca\u00f1on, Texas, Sunset Route',
          object: 'document',
        },
      ],
    },
  },

  /* ---- In a book -------------------------------------------------- */
  tahoka_lake: {
    show: {
      form: 'book',
      order: 1,
      images: [{ file: 'tahoka_lake.jpg' }],
    },
  },
};

/* ------------------------------------------------------------------ *
 * 3. Sections, derived from status rather than declared by hand.
 * ------------------------------------------------------------------ */

export type SectionId = 'articles' | 'notes' | 'magazines' | 'columns' | 'chapters';

export const SECTIONS: { id: SectionId; title: string }[] = [
  // The three refereed articles, and nothing else: an evaluator reads this
  // heading as a count of refereed work.
  { id: 'articles', title: 'Peer-Reviewed Articles' },
  { id: 'notes', title: 'Notes and Shorter Contributions' },
  { id: 'magazines', title: 'Magazines and Trade Publications' },
  // These are columns BY him. The old heading, "Press & Newspaper Coverage",
  // reads as coverage OF him.
  { id: 'columns', title: 'Newspaper Columns' },
  { id: 'chapters', title: 'Book Chapters' },
];

/** Periodicals that are newspapers rather than magazines. */
const NEWSPAPER_TITLES = new Set(['Lubbock Avalanche-Journal']);

const sectionOf = (c: Citation): SectionId => {
  if (c.status === 'chapter') return 'chapters';
  if (c.status === 'record') return 'articles';
  // status 'feature': a department note in a scholarly journal carries a
  // volume and a page range; a magazine piece carries neither.
  if (c.journal && NEWSPAPER_TITLES.has(c.journal)) return 'columns';
  if (c.volume && c.firstPage != null) return 'notes';
  return 'magazines';
};

/**
 * The form a piece takes when its entry gives none. Deliberately NOT
 * 'feature': a spread is an editorial choice, so a new article lands in the
 * shorter pieces until you promote it.
 */
const FORM_OF_SECTION: Record<SectionId, Form> = {
  articles: 'archive',
  notes: 'archive',
  magazines: 'magazine',
  columns: 'newspaper',
  chapters: 'book',
};

/* ------------------------------------------------------------------ *
 * 4. Images, resolved against each article's own FIGURES.
 * ------------------------------------------------------------------ */

export type ResolvedImage = {
  /** Path under /public, e.g. /images/spring_sprung_it/utmost_spring_closeup.jpg */
  src: string;
  alt: string;
  /** HTML as stored in the data file (may hold entities or <em>). */
  caption?: string;
  credit?: string;
  label?: string;
  position?: string;
  object: ObjectKind;
  fit?: 'cover' | 'whole';
};

const pathFor = (dir: string, file: string) => `/images/${dir ? `${dir}/` : ''}${file}`;

const resolveImage = (slug: string, spec: ShowImage, figs?: FigureSet): ResolvedImage => {
  if (spec.src) {
    return {
      src: spec.src,
      alt: spec.alt ?? '',
      caption: spec.caption,
      credit: spec.credit,
      label: spec.label,
      position: spec.position,
      object: spec.object ?? 'plate',
      fit: spec.fit,
    };
  }
  if (!spec.file) {
    throw new Error(`An image in the SHOW block for "${slug}" names neither a file nor a src.`);
  }
  for (const entry of figs?.entries ?? []) {
    const plate = entry.plates.find((p) => p.file === spec.file);
    if (plate) {
      return {
        src: pathFor(figs!.dir, plate.file),
        alt: spec.alt ?? plate.alt ?? '',
        caption: spec.caption ?? entry.caption,
        credit: spec.credit ?? entry.credit,
        label: spec.label,
        position: spec.position,
        object: spec.object ?? 'plate',
        fit: spec.fit,
      };
    }
  }
  throw new Error(
    `The SHOW block for "${slug}" names ${spec.file}, but ${slug}.ts has no ` +
      `figure with that file. Check the spelling, or give a src with alt and caption.`
  );
};

/** The SHOW images, then every other figure plate in register order. */
const galleryOf = (slug: string, specs: ShowImage[], figs: FigureSet | undefined, exclude: string[]): ResolvedImage[] => {
  const shown = new Set(specs.map((s) => s.file).filter(Boolean));
  const rest: ShowImage[] = [];
  for (const entry of figs?.entries ?? []) {
    for (const plate of entry.plates) {
      if (shown.has(plate.file) || exclude.includes(plate.file)) continue;
      shown.add(plate.file);
      rest.push({ file: plate.file });
    }
  }
  return [...specs, ...rest].map((s) => resolveImage(slug, s, figs));
};

/** First plate of the first figure: the default image for an entry with no SHOW. */
const firstFigure = (figs?: FigureSet): ShowImage[] => {
  const plate = figs?.entries[0]?.plates[0];
  return plate ? [{ file: plate.file }] : [];
};

/* ------------------------------------------------------------------ *
 * 5. The list.
 * ------------------------------------------------------------------ */

export type Entry = {
  slug: string;
  citation: Citation;
  section: SectionId;
  thumb?: string;
  alt?: string;
  /** Sibling versions other than this page's own. */
  otherVersions: { label: string; path: string }[];
  /** How the piece appears on /publications - always present. */
  form: Form;
  order: number;
  layout?: Layout;
  lead?: string;
  images: ResolvedImage[];
  /**
   * Every image the piece has: the SHOW images first, then the rest of the
   * article's FIGURES in register order, minus anything in `exclude`.
   * Captions and credits come from the register, as for `images`.
   */
  gallery: ResolvedImage[];
  /** Length of the article's NOTES, if it has endnotes. */
  noteCount?: number;
};

const collected: Entry[] = [];

for (const [path, mod] of Object.entries(modules)) {
  const slug = slugOf(path);
  if (slug === 'index' || slug.startsWith('_')) continue;

  const citation = mod.CITATION ?? mod.default;
  if (!citation) {
    throw new Error(
      `src/data/publications/${slug}.ts exports no CITATION. Every article ` +
        `data file must \`export const CITATION: Citation = {...}\` so the ` +
        `publications index can see it.`
    );
  }

  // A manuscript or draft is a version of something, not a separate work. It
  // reaches the reader through the version links on its parent's entry.
  if (citation.status === 'manuscript' || citation.status === 'draft') continue;

  const extra = EXTRAS[slug] ?? {};
  const section = extra.section ?? sectionOf(citation);
  const show = extra.show;
  const specs = show?.images ?? firstFigure(mod.FIGURES);

  collected.push({
    slug,
    citation,
    section,
    thumb: extra.thumb,
    alt: extra.alt,
    otherVersions: (citation.versions ?? []).filter(
      (v) => v.path !== citation.canonicalPath
    ),
    form: show?.form ?? FORM_OF_SECTION[section],
    // Unlisted pieces sort after listed ones, newest first among themselves.
    order: show?.order ?? 1000 - citation.year / 10000,
    layout: show?.layout,
    lead: show?.lead,
    images: specs.map((s) => resolveImage(slug, s, mod.FIGURES)),
    gallery: galleryOf(slug, specs, mod.FIGURES, show?.exclude ?? []),
    noteCount: Array.isArray(mod.NOTES) && mod.NOTES.length ? mod.NOTES.length : undefined,
  });
}

// Catch a stale EXTRAS key rather than losing an entry quietly.
for (const key of Object.keys(EXTRAS)) {
  if (!(`./${key}.ts` in modules)) {
    throw new Error(
      `EXTRAS in src/data/publications/index.ts has an entry for "${key}", ` +
        `but there is no ${key}.ts in that folder. Rename or remove it.`
    );
  }
}

export const PUBLICATIONS: Entry[] = collected.sort(
  (a, b) =>
    b.citation.year - a.citation.year ||
    a.citation.title.localeCompare(b.citation.title)
);

export const bySection = (id: SectionId): Entry[] =>
  PUBLICATIONS.filter((e) => e.section === id);

/** Entries in one form, in their SHOW order. */
export const byForm = (form: Form): Entry[] =>
  PUBLICATIONS.filter((e) => e.form === form).sort((a, b) => a.order - b.order);

/* ------------------------------------------------------------------ *
 * 6. The source line for a card.
 *
 * NOT a citation - a card shows where a piece appeared, and the reader
 * already knows who wrote it. citation.ts's formatters all lead with the
 * author, which is why this lives here rather than there. It follows the
 * same field logic as citeChicago so the two can never disagree about
 * what a magazine looks like.
 * ------------------------------------------------------------------ */

/**
 * Where a piece appeared, in two parts: the container (a journal, magazine,
 * newspaper or book title - set in italics by the CV) and everything after
 * it. `where` is empty when the citation names no container.
 */
export const sourceParts = (c: Citation): { where: string; rest: string } => {
  const where = (c.status === 'chapter' ? c.bookTitle : c.journal) ?? '';
  if (!where) return { where: '', rest: String(c.year) };

  if (c.status === 'chapter') {
    return { where, rest: [c.publisher, String(c.year)].filter(Boolean).map((s) => `, ${s}`).join('') };
  }

  // Magazine shape: no volume, no page range, so the issue designation is
  // the whole locator.
  if (!c.volume && c.firstPage == null) {
    return { where, rest: `, ${c.dateLabel ?? c.monthYear ?? c.year}` };
  }

  const vol = c.volume ? ` ${c.volume}` : '';
  const iss = c.issue ? `, no. ${c.issue}` : '';
  const when = ` (${c.monthYear ?? c.year})`;
  const pp =
    c.firstPage != null && c.lastPage != null
      ? `: ${c.firstPage}\u2013${c.lastPage}`
      : '';
  return { where, rest: `${vol}${iss}${when}${pp}` };
};

export const sourceLine = (c: Citation): string => {
  const { where, rest } = sourceParts(c);
  return where ? where + rest : rest;
};

/* ------------------------------------------------------------------ *
 * 7. A sortable date, finer than the year.
 *
 * year * 12 + month, read from monthYear / dateLabel ("January 2026",
 * "Summer 2025", "November 29, 2024"); a day adds a fraction. A piece with
 * only a year sorts as mid-year. The same rule /publications uses for its
 * most-recent-first order.
 * ------------------------------------------------------------------ */

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const SEASONS: Record<string, number> = { winter: 1, spring: 4, summer: 7, fall: 10, autumn: 10 };

export const dateValue = (c: Citation): number => {
  const label = `${c.monthYear ?? ''} ${c.dateLabel ?? ''}`.toLowerCase();
  let m = 6;
  MONTHS.forEach((name, i) => { if (label.includes(name)) m = i + 1; });
  for (const [name, mm] of Object.entries(SEASONS)) if (label.includes(name)) m = mm;
  const d = label.match(/\b([0-3]?\d),/);
  return c.year * 12 + m + (d ? Number(d[1]) / 40 : 0);
};

/** Entries in one section, most recent first. */
export const bySectionByDate = (id: SectionId): Entry[] =>
  bySection(id).sort((a, b) => dateValue(b.citation) - dateValue(a.citation));