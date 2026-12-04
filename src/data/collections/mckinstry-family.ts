// src/data/collections/mckinstry-family.ts
//
// PROVISIONAL. I split these from the Thomas portraits on ONE piece of
// evidence: these three carry a c.1.n.n number written on the object and the
// others do not. That is a guess about custody, and custody is the one thing
// only you know. If all six came out of the same box, merge these two files -
// it is a copy and paste, and the item ids do not change.
//
// TODO, and it matters more than anything else in this file: `custody` below
// is a placeholder. Who held these before you, and how did they reach you?
// Everything else here can be reconstructed later. That cannot.

import type { Collection } from './types';

export const COLLECTION: Collection = {
  slug: 'mckinstry-family',
  title: 'McKinstry Family Photographs',
  // NOTE: this collection holds both b.n and c.n control numbers. That is
  // fine - the letters are internal bookkeeping, not a fact about custody,
  // and they are stored as `controlNumber` rather than used as keys.
  custody: 'Various sources',
  scope:
    'Photographs of the McKinstry family. James and Sarah McKinstry are the most distant family members photographed. The bulk of these photographs revolve around Sam and Loveta McKinstry and their children.',
  arrangement: 'By series, below. The control numbers are not an arrangement.',
  lines: ['McKinstry', 'Swann', 'Allison', 'Osborn'],
  places: ['New Mexico', 'Texas', 'Illinois'],
  defaults: {
    capture: 'flatbed, high resolution',
    rights: { status: 'public-domain' },
  },
  series: [
    {
      id: 'enterprises',
      title: 'Farms, gins and threshing outfits',
      scope: 'Photographs of family businesses and the crews that worked them.',
    },
    { id: 'portraits', title: 'Portraits and groups' },
    { id: 'camps', title: 'Camps and travel' },
  ],

  items: [
    /* ---------------------------------------------------------------- */
    {
      slug: 'mckinstry-sam-cattle',
      title: '[Sam McKinstry and cattle]',
      titleSource: 'supplied',
      series: '',
      format: 'copy print',
      place: 'Texas',
      date: {
        display: '[1951-1955]',
        basis: [
          'Nothing on the object dates it.',
          'Photograph appears to show Sam McKinstry later in life after he and his wife moved to the Muleshoe area.',
        ],
        confidence: 'probable',
      },
      recto: {
        file: 'mckinstry-sam-cattle.jpg',
      },
      description:
        'This photograph shows Sam McKinstry with a pail new some cattle troughs.',
      depicts: [
        {
          person: 'mckinstry-samuel-small',
          confidence: 'certain',
          basis:
            'Matches Sam McKinstry',
          region: { face: 'recto', x: 19.7, y: 8.8, w: 11.8, h: 17.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-james-family',
      title: '[James McKinstry family]',
      format: 'copy print',
      place: 'Illinois',
      date: {
        // What prints. Square brackets mark an assessment.
        display: '[1903-1906]',
        earliest: 1903,           // optional, numbers not strings
        latest: 1906,             // optional
        // One line per piece of evidence. Prints as a bulleted list under
        // the date on the record page. An empty array is honest and fine.
        basis: [
          'This photograph appears to be from just before the family moved to New Mexico. Edith, the youngest daughter of James and Sarah, appears to be 13 to 15 years old, which would date this photograph between 1903 and 1905.',
        ],
        confidence: 'probable',
      },
      titleSource: 'supplied',
      recto: { file: 'mckinstry-james-family-recto.jpg' },
      verso : { file: 'mckinstry-james-family-verso.jpg'},
      description: 'This photograph shows the entire James McKinstry family including his wife Sarah, and their ten children: Thomas, Elizabeth, William Boyd, John Henry, James Daubin, Samuel Small, Harrison Lee, Adeline, Robert Frederick, and Edith. This photograph was likely taken just before the family moved from Illinois to New Mexico around 1905 or 1906.',
      inscriptions: [
        {
          location: 'verso',   // 'recto' | 'verso' | 'mount' | 'sleeve'
          medium: 'ink',       // 'pencil' | 'ink' | 'ballpoint' | 'printed' | 'stamped' | 'other'
          // Transcribe AS WRITTEN, spelling included. \n for line breaks.
          text: 'Front Row L. to R.: Harrison Lee, Sarah (mother), Edith, James (father), Thomas.',
          hand: 'Unattributed.',   // whose hand, when you can say
        },
        {
          location: 'verso',   // 'recto' | 'verso' | 'mount' | 'sleeve'
          medium: 'ink',       // 'pencil' | 'ink' | 'ballpoint' | 'printed' | 'stamped' | 'other'
          // Transcribe AS WRITTEN, spelling included. \n for line breaks.
          text: '2nd Row: Fred, James Daubin, Samuel Small, John.',
          hand: 'Unattributed.',   // whose hand, when you can say
        },
        {
          location: 'verso',   // 'recto' | 'verso' | 'mount' | 'sleeve'
          medium: 'ink',       // 'pencil' | 'ink' | 'ballpoint' | 'printed' | 'stamped' | 'other'
          // Transcribe AS WRITTEN, spelling included. \n for line breaks.
          text: 'Back row: Adeline, William Boyd, Elizabeth.',
          hand: 'Unattributed.',   // whose hand, when you can say
        },
      ],
      depicts: [
        {
          person: 'mckinstry-robert-frederick',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, first from left.',
          region: { face: 'recto', x: 15.9, y: 23.8, w: 11.8, h: 15.5 },
        },
        {
          person: 'mckinstry-adeline',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, second from left.',
          region: { face: 'recto', x: 30.3, y: 21, w: 10.7, h: 15.2 },
        },
        {
          person: 'mckinstry-james-daubin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, third from left.',
          region: { face: 'recto', x: 40.3, y: 31.2, w: 10, h: 14.4 },
        },
        {
          person: 'mckinstry-william-boyd',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, fourth from left.',
          region: { face: 'recto', x: 48.8, y: 22.1, w: 12, h: 15.2 },
        },
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, fifth from left.',
          region: { face: 'recto', x: 64.1, y: 28.5, w: 12, h: 14.9 },
        },
        {
          person: 'cole-elizabeth-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, sixth from left.',
          region: { face: 'recto', x: 74.8, y: 24.9, w: 11.1, h: 16.3 },
        },
        {
          person: 'mckinstry-john-henry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Standing, seventh from left.',
          region: { face: 'recto', x: 85.4, y: 31.2, w: 11.6, h: 14.9 },
        },
        {
          person: 'mckinstry-harrison-lee',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Sitting, first from left.',
          region: { face: 'recto', x: 5.7, y: 48.7, w: 13.3, h: 17.1 },
        },
        {
          person: 'mckinstry-sarah-boyd',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Sitting, second from left.',
          region: { face: 'recto', x: 24.3, y: 50.9, w: 12.2, h: 18.8 },
        },
        {
          person: 'west-edith-mary-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Sitting, third from left.',
          region: { face: 'recto', x: 41.9, y: 58.6, w: 11.3, h: 18.2 },
        },
        {
          person: 'mckinstry-james',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Sitting, fourth from left.',
          region: { face: 'recto', x: 59.9, y: 51.1, w: 12.2, h: 19.1 },
        },
        {
          person: 'mckinstry-thomas',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Named on verso.',
          position: 'Sitting, fifth from left.',
          region: { face: 'recto', x: 83.4, y: 52, w: 13.6, h: 19.4 },
        },
      ],
    },
    {
      slug: 'three-men-and-horse',
      title: '[Three unidentified men and a horse]',
      titleSource: 'supplied',
      controlNumber: 'a.1.2.1',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1910-1920]',
        earliest: 1910,
        latest: 1920,
        basis: [
          'Photo is undated and there are no identifiable people. It is presumed this photograph was taken from the McKinstry side, but that may not be true.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'three-men-and-horse-recto.jpg', },
      verso: { file: 'three-men-and-horse-verso.jpg' },
      description:
        'This photograph shows three unidentified men with a horse.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'two-boys-donkey',
      title: '[Two boys on a donkey]',
      titleSource: 'supplied',
      controlNumber: 'a.1.2.2',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1910-1920]',
        earliest: 1910,
        latest: 1920,
        basis: [
          'Photo is undated and there are no identifiable people. It is presumed this photograph was taken from the McKinstry side, but that may not be true.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'two-boys-donkey-recto.jpg', },
      verso: { file: 'two-boys-donkey-recto.jpg' },
      description:
        'This photograph shows two unidentified boys on a donkey.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-cattle-branding',
      title: '[Sam McKinstry cattle branding]',
      titleSource: 'supplied',
      controlNumber: 'a.1.2.3',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1910-1920]',
        earliest: 1910,
        latest: 1920,
        basis: [
          'Photo is undated and there are no identifiable people. I believe Sam McKinstry may be the man kneeling on the cattle being branded. This cannot be confirmed.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'cattle-branding-recto.jpg', },
      verso: { file: 'cattle-branding-verso.jpg' },
      views : [
        { file: 'cattle-branding-recto-enhanced.jpg', label: 'Color enhanced version'},
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'possible',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'It is supposed the man kneeling on the cow may be Sam McKinstry.',
          region: { face: 'color-enhanced-version', x: 40.5, y: 26, w: 5.4, h: 7.8 },
        },
      ],
      description:
        'This photograph depicts five men participating in a cattle branding. None of the men are identified, but it is supposed that one of them, them man kneeling on the cow being branded, may be Sam McKinstry.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-horse',
      title: '[Sam McKinstry and horse]',
      titleSource: 'supplied',
      controlNumber: 'a.1.3.2',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1910-1920]',
        earliest: 1910,
        latest: 1920,
        basis: [
          'This photograph is undated, but shows Sam McKinstry with a horse. Sam McKinstry\'s age cannot be ascertained. This is a rough date estimation.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'mckinstry-sam-horse-recto.jpg', },
      verso: { file: 'mckinstry-sam-horse-recto.jpg' },
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'possible',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 54.3, y: 39.6, w: 16.2, h: 32.9 },
        },
      ],
      description:
        'This photograph depicts an unidentified man standing behind a horse. The verso of this image has Sam McKinstry\'s name.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      related :[
        {
          slug: 'mckinstry-sam-palomina',
          relation: 'The horses in each picture appears to be the same.'
        },
      ]
    },
    {
      slug: 'mckinstry-sam-palomina',
      title: '[Sam McKinstry\'s Palomina]',
      titleSource: 'supplied',
      controlNumber: 'a.1.3.3',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1910-1920]',
        earliest: 1910,
        latest: 1920,
        basis: [
          'This photograph is undated, but shows Sam McKinstry\'s palomina horse. This is a rough date estimation.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'mckinstry-sam-palomina-recto.jpg', },
      verso: { file: 'mckinstry-sam-palomina-verso.jpg' },
      description:
        'This photograph depicts Sam McKinstry\'s palomina horse.',
      inscriptions : [
        { location: 'verso',
          medium: 'ink',
          text: 'Sam McKinstry\'s Palomina',
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      related :[
        {
          slug: 'mckinstry-sam-horse',
          relation: 'The horses in each picture appears to be the same.'
        },
      ]
    },
    {
      slug: 'mckinstry-loveta-minnie-edith-thomas',
      title: '[Loveta Swann McKinstry, Edith Thomas, Minnie Swann McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.4.2',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1920-1925]',
        earliest: 1920,
        latest: 1925,
        basis: [
          'The date of 1913 on the verso is likely incorrect. This photograph shows Loveta and Minnie after their marriage to McKinstry brothers Sam and Jim, respectively. I date this photograph between 1920 and 1925.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-loveta-minnie-edith-thomas-recto.jpg', },
      verso: { file: 'mckinstry-loveta-minnie-edith-thomas-verso.jpg' },
      description:
        'This photograph depicts Loveta Swann McKinstry, Edith Thomas (Bowles), and Minnie McKinstry in front of a tree and house.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 20.1, y: 32.7, w: 12.9, h: 9.6 },
        },
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 49.4, y: 31.7, w: 10.9, h: 9.6 },
        },
        {
          as: 'Edith Thomas Bowles',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 37.9, y: 29.6, w: 11.8, h: 10.5 },
        },
      ]
    },
    {
      slug: 'mckinstry-minnie-and-others',
      title: '[Minnie Swann McKinstry and others]',
      titleSource: 'supplied',
      controlNumber: 'a.1.5.2',
      format: 'copy print',
      place: 'New Mexico',
      date: {
        display: '[1920-1925]',
        earliest: 1920,
        latest: 1925,
        basis: [
          'The date of this photograph is difficult to ascertain. Minnie Swann McKinstry appears to be between 30 and 35 years old, so dates of 1920 through 1925 are possible.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'mckinstry-minnie-and-others-recto.jpg', },
      verso: { file: 'mckinstry-minnie-and-others-recto.jpg' },
      description:
        'This photograph depicts Minnie Swann McKinstry with four other unidentified individuals.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      depicts: [
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 63.2, y: 20.6, w: 6.4, h: 10 },
        },
      ]
    },
    {
      slug: 'mckinstry-sam-portrait',
      title: 'Sam McKinstry',
      titleSource: 'supplied',
      controlNumber: 'a.1.7.2',
      format: 'mounted photograph',
      place: 'Illinois',
      date: {
        display: '[1898-1903]',
        earliest: 1898,
        latest: 1903,
        basis: [
          'There is no date on this photograph, but Sam McKinstry appears to be between 20 and 25 years old here.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sam-portrait-recto.jpg', },
      verso: { file: 'mckinstry-sam-portrait-verso.jpg' },
      description:
        'This is a formal oval vignette portrait of Sam McKinstry from between 1898 and 1903.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sam McKinstry',
          hand: '',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 28.1, y: 25, w: 38.4, h: 30.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-adeline-portrait',
      title: 'Adeline McKinstry',
      titleSource: 'inscribed',
      controlNumber: 'b.1.17.2',
      format: 'mounted photograph',
      studio: 'L.L. Hall',
      place: 'Piper City, Illinois',
      date: {
        display: '[1901-1905]',
        earliest: 1901,
        latest: 1905,
        basis: [
          'Adeline appears to be between the ages of 18 and 22 here. That would place this between the years of 1901 and 1905.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-adeline-portrait-recto.jpg', },
      verso: { file: 'mckinstry-adeline-portrait-verso.jpg' },
      views: [
        { file: 'mckinstry-adeline-portrait-recto-close.png', label: 'Closer view of portrait'}
      ],
      description:
        'This is a formal oval vignette portrait of Adeline McKinstry from between 1901 and 1905.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Adeline McKinstry',
          hand: 'unknown',
        },
        { location: 'verso',
          medium: 'ink',
          text: 'Sam\'s sister',
          hand: 'unknown',
        }
      ],
      depicts: [
        {
          person: 'mckinstry-adeline',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 34.6, y: 32.7, w: 29.3, h: 26 },
        },
      ]
    },
    {
      slug: 'minnie-loveta-eva-sammy',
      title: '[Minnie McKinstry, Loveta McKinstry, Eva West, Sammy McKinstry]',
      titleSource: 'inscribed',
      controlNumber: 'a.1.8.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1922',
        basis: [
          'The verso inscription suggests Loveta was pregnant in this image. This would place the image squarely in 1922 when Loveta was pregnant with Jean. The verso has a date of 1924, but this is incorrect.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'minnie-loveta-eva-sammy-recto.jpg', },
      verso: { file: 'minnie-loveta-eva-sammy-verso.jpg' },
      description:
        'This is a snapshot depicting Minnie McKinstry, Loveta McKinstry, Eva West, and Sammy McKinstry. This photograph was likely taken in Hagerman, New Mexico in 1922.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Minnie left, Loveta center (pregnant), Eva and Sammy.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 21.7, y: 25, w: 12.2, h: 10.4 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.6, y: 26.1, w: 13.3, h: 10.5 },
        },
        {
          person: 'west-eva-swann-powell',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 62.6, y: 25.2, w: 12.7, h: 12.3 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 62.1, y: 49.7, w: 15.1, h: 12.3 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-1',
      title: '[Sammy and Jean, 1922]',
      titleSource: 'inscribed',
      controlNumber: 'a.1.11.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1922',
        basis: [
          'The verso dates this photograph in 1922',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-and-jean-1-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-1-verso.jpg' },
      description:
        'This is a photograph of Sammy and Jean McKinstry in 1922 at the home of Sam and Loveta McKinstry.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy and Jean, 1922.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 44, y: 45.7, w: 6.2, h: 9.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 52, y: 49.4, w: 6, h: 7.4 },
        },
      ],
      related :[
        {
          slug: 'mckinstry-sammy-and-jean-5',
          relation: 'Photograph appears to be from same session.'
        },
      ]
    },
    {
      slug: 'mckinstry-jean-swann-austin-1',
      title: '[Jean McKinstry and Austin Swann]',
      titleSource: 'supplied',
      controlNumber: 'a.1.11.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1924',
        basis: [
          'Jean appears to be no more than two years old in this image. This would place the image in 1924.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-jean-swann-austin-1-recto.jpg', },
      verso: { file: 'mckinstry-jean-swann-austin-1-verso.jpg' },
      description:
        'This is a photograph of Veta Jean McKinstry and Austin Swann. Jean is wearing the baby dress of Austin Swann in this image.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Papa\'s dress.',
          hand: 'unknown',
        },
        { location: 'verso',
          medium: 'ink',
          text: 'Papa Swann and Jean McKinstry in Papa\'s baby dress..',
          hand: 'unknown',
        }
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 39.4, y: 30.4, w: 11.6, h: 8.7 },
        },
        {
          person: 'swann-austin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 50.1, y: 28.6, w: 13.8, h: 11.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-with-flowers',
      title: '[Sammy and Jean Mckinstry with flowers]',
      titleSource: 'supplied',
      controlNumber: 'a.1.11.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'Jean appears to be three or four years old in this image, which places it between 1925 and 1926.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-with-flowers-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-with-flowers-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry in front of flowers.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy and Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 64.3, y: 19.1, w: 6.8, h: 11 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 35.8, y: 28.1, w: 6.6, h: 10.9 },
        },
      ]
    },
    {
      slug: 'mckinstry-christmas-1',
      title: '[Christmas at the McKinstry home in Hagerman]',
      titleSource: 'supplied',
      controlNumber: 'a.1.11.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1920-1925]',
        basis: [
          'There is no way to solidly date this photograph. There is a child\'s chair in the background, which suggests the McKinstrys had at least one child by that time. I assigned this a date of 1920 through 1925.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-christmas-1-recto.jpg', },
      verso: { file: 'mckinstry-christmas-1-verso.jpg' },
      description:
        'This photograph depicts a Christmas scene at the McKinstry home in Hagerman, New Mexico during the first half of the 1920s.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Christmas in our home on the farm at Hagerman, N.M.',
          hand: 'unknown',
        },
      ],
    },
    {
      slug: 'mckinstry-third-home',
      title: '[Third home of Sam and Loveta McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.12.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1920-1922]',
        earliest: 1920,
        latest: 1922,
        basis: [
          'The verso of this photograph suggests that Jean and Mildred McKinstry were born here, but not Sammy. This would mean that the McKinstrys had this house moved sometime between February 1920 and November 1922.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-third-home-recto.jpg', },
      verso: { file: 'mckinstry-third-home-verso.jpg' },
      description:
        'This photograph depicts the third home of Sam and Loveta McKintsty being moved from Greenfield, New Mexico to Hagerman.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Our third home being moved \n from Greenfield, N.M. to our farm at \n Hagerman, N.M.\n\nThis was where we lived when \n two of our daughters were born. \n Sammy Nan was born in our second home.',
          hand: 'unknown',
        },
      ],
    },
    {
      slug: 'mckinstry-minnie-first-car',
      title: '[Minnie McKinstry and first Ford car]',
      titleSource: 'inscribed',
      controlNumber: 'a.1.12.4',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1925-1928]',
        earliest: 1925,
        latest: 1928,
        basis: [
          'This photograph shows a mid-1920s Ford car. Evidence suggests it is a model between 1925 and 1928.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-minnie-first-car-recto.jpg', },
      verso: { file: 'mckinstry-minnie-first-car-verso.jpg' },
      description:
        'This photograph depicts Minnie Swann McKinstry next to a Ford car. The photograph is undated, but it was likely taken between 1925 and 1928 based on the age of Minnie and the model of the car.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Minnie first Ford car.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42.2, y: 16.2, w: 6.5, h: 11.1 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-snow-bank',
      title: 'Sammy and Jean in a snow bank',
      titleSource: 'supplied',
      controlNumber: 'a.1.13.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Jean appears to be about two years old here. Sammy appears to be four or five. This places the photograph between 1924 and 1925',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-jean-snow-bank-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-snow-bank-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry standing in a snow bank. The location of this photograph is unidentified, but it was likely taken in Hagerman.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy and Jean in a snow bank.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 33.2, y: 25.1, w: 10.6, h: 8.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 48.7, y: 37.8, w: 10.4, h: 8.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-peggy-dirk',
      title: '[Jean and Peggy McKinstry with Dirk the dog]',
      titleSource: 'supplied',
      controlNumber: 'a.1.13.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1927-1928]',
        earliest: 1927,
        latest: 1928,
        basis: [
          'The verso supplies the dates of 1927 or 1928. Nothing disputes that.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-dirk-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-dirk-verso.jpg' },
      description:
        'This photograph depicts Jean McKinstry pushing Peggy McKinstry in a whicker stroller. Dirk the dog can be seen on the ground.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean, Peggy, and Dirk (dog).',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 46.4, y: 23.7, w: 7.1, h: 11.9 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 60.1, y: 37.5, w: 9.8, h: 13.2 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-rocking-chair',
      title: '[Jean McKinstry next to rocking chair]',
      titleSource: 'supplied',
      controlNumber: 'a.1.13.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'There is no date associated with this photograph, but Jean appears to be three or four years old in this photograph.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-rocking-chair-recto.jpg', },
      verso: { file: 'mckinstry-jean-rocking-chair-verso.jpg' },
      description:
        'This photoraph depicts Jean McKinstry standing on a porch next to a rocking chair.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 33, y: 18.2, w: 8.1, h: 12.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-2',
      title: '[Sammy and Jean McKinstry next to fireplace]',
      titleSource: 'supplied',
      controlNumber: 'a.1.13.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'There is no date associated with this photograph, but Jean appears to be a relatively new newborn here, suggesting a late 1922 or early 1923 date.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-2-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-2-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry next to a fireplace in the home of their parents, Sam and Loveta McKinstry',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 52.1, y: 53.4, w: 7.3, h: 12 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 43.4, y: 72.7, w: 7.9, h: 11.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-3',
      title: '[Sammy and Jean McKinstry next to fireplace]',
      titleSource: 'supplied',
      controlNumber: 'a.1.14.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1923]',
        basis: [
          'There is no date associated with this photograph, but Jean appears to be less than one year old at the time with was taken, which suggests a 1923 date.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-3-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-3-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry on a porch. Sammy is holding Jean.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy left & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 45.8, y: 22, w: 12, h: 9.5 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 35.1, y: 24.6, w: 11.6, h: 11.1 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-4',
      title: '[Sammy and Jean McKinstry riding tricycles]',
      titleSource: 'supplied',
      controlNumber: 'a.1.14.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1924]',
        basis: [
          'Jean appears to be less than two years old here, placing the photograph in 1924.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-4-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-4-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry riding tricycles near a tree.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy left & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 34.9, y: 43.1, w: 9.8, h: 7.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 54, y: 42.3, w: 8.9, h: 9.4 },
        },
      ]
    },
    {
      slug: 'mckinstry-christmas-loveta-sammy-jean',
      title: '[Christmas at the McKinstry home]',
      titleSource: 'supplied',
      controlNumber: 'a.1.14.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1924]',
        basis: [
          'Jean appears to be two years old here, which places this at Christmas in 1924.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-christmas-loveta-sammy-jean-recto.jpg', },
      verso: { file: 'mckinstry-christmas-loveta-sammy-jean-verso.jpg' },
      description:
        'This photograph depicts Loveta Swann McKinstry holding Jean and Sammy at Christmas in 1924 at the McKinstry home in Hagerman, New Mexico.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean left, Loveta & Sammy.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 44.2, y: 30.9, w: 4.1, h: 7.6 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 50.4, y: 30.8, w: 3.8, h: 5.8 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 38.4, y: 29.4, w: 4.9, h: 7.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-peggy-1',
      title: '[Jean and Peggy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.15.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1926-1927]',
        earliest: 1926,
        latest: 1927,
        basis: [
          'The verso says Peggy McKinstry is five months old here. This would place this photograph in late 1926 or early 1927',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-1-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-1-verso.jpg' },
      description:
        'This photograph depicts Jean and Peggy McKinstry. Peggy is in a chair with Jean on the left.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean & Peggy five mos. old.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 21.8, y: 37.2, w: 11.4, h: 9.9 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 52.7, y: 37.2, w: 14, h: 9.5 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-5',
      title: '[Sammy and Jean McKinstry in a chair]',
      titleSource: 'supplied',
      controlNumber: 'a.1.14.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1922]',
        basis: [
          'Jean appears to be only a few months old here, which places the photograph in late 1922 or early 1923.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-5-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-5-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry sitting on a chair.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.7, y: 46.9, w: 7.4, h: 10.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 57.6, y: 47.1, w: 5.4, h: 5.9 },
        },
      ],
      related :[
        {
          slug: 'mckinstry-sammy-and-jean-1',
          relation: 'Photograph appears to be from same session.'
        },
      ]
    },
    {
      slug: 'mckinstry-jean-two-years-old',
      title: 'Jean McKinstry two years old',
      titleSource: 'inscribed',
      controlNumber: 'a.1.15.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Jean is labeled as being two years old in this photograph, which places it in late 1924 or early 1925.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-two-years-old-recto.jpg', },
      verso: { file: 'mckinstry-jean-two-years-old-verso.jpg' },
      description:
        'This photoraph depicts Jean McKinstry standing next to a structure.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean McKinstry 2 years old.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42.4, y: 29.5, w: 13.4, h: 13 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-6',
      title: '[Sammy and Jean McKinstry standing next to a porch]',
      titleSource: 'supplied',
      controlNumber: 'a.1.15.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'Jean appears to be about three years old here, which places this photograph in 1925 or 1926',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-6-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-6-verso.jpg' },
      description:
        'This photograph depict Sammy and Jean McKinstry standing next to a porch at their home in Hagerman, New Mexico.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 37.3, y: 16.1, w: 8.3, h: 16.7 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 45.6, y: 30.6, w: 9.6, h: 13.3 },
        },
      ],
    },
    {
      slug: 'mckinstry-jean-peggy-2',
      title: '[Jean and Peggy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.16.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1926-1927]',
        earliest: 1926,
        latest: 1927,
        basis: [
          'The verso says Peggy McKinstry is five months old here. This would place this photograph in late 1926 or early 1927',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-2-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-2-verso.jpg' },
      description:
        'This photograph depicts Jean and Peggy McKinstry. Peggy is the baby in the box and Jean is to the right.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean & Peggy five mos. old.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 52.9, y: 19.9, w: 7.9, h: 11.4 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 35.5, y: 42.5, w: 9.1, h: 13.3 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-dress-1',
      title: '[Jean McKinstry in her mother\'s dress]',
      titleSource: 'supplied',
      controlNumber: 'a.1.16.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      studio: 'Rodden Studio',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Jean appears to be less than two years old here, which places the photograph in 1923 or 1924.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-dress-1-recto.jpg', },
      verso: { file: 'mckinstry-jean-dress-1-verso.jpg' },
      description:
        'This photograph depicts Jean McKinstry in her mother\'s dress standing in front of a car.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Mama\'s dress sure is tight \n Jean Allison.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 47.9, y: 14.9, w: 22.4, h: 17.1 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-small-tub',
      title: '[Sammy McKinstry in a small tub]',
      titleSource: 'supplied',
      controlNumber: 'a.1.16.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1920]',
        basis: [
          'Sammy is less than one year old in this photoraph, which places it firmly in 1920.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-small-tub-recto.jpg', },
      verso: { file: 'mckinstry-sammy-small-tub-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry in a small tub on the front porch of a house. The verso suggests this is Jean, but this photograph is also included in an album of Sammy\'s baby photographs.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy or Jean. \n 1923.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42.8, y: 29, w: 20.5, h: 14.8 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-peggy-tree',
      title: '[Jean and Peggy McKinstry standing next to a tree]',
      titleSource: 'supplied',
      controlNumber: 'a.1.16.4',
      format: 'snapshot',
      place: 'Not identified',
      date: {
        display: '[1935-1938]',
        earliest: 1935,
        latest: 1938,
        basis: [
          'There is no date associated with this photoraph, but Jean appears to be 13 to 15 years old here. This places the date of the photograph between 1935 and 1938.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-tree-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-tree-verso.jpg' },
      description:
        'This photograph depicts Jean and Peggy McKinstry standing next to a tree. There is no date on this photograph. There is no location.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean & Peggy at the bottom',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.5, y: 41.7, w: 9.6, h: 8.8 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 35.7, y: 51.4, w: 11.8, h: 11 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-on-ground',
      title: '[Sammy McKinstry on the ground]',
      titleSource: 'supplied',
      controlNumber: 'a.1.17.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1920',
        basis: [
          'The date is on the verso.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-on-ground-recto.jpg', },
      verso: { file: 'mckinstry-sammy-on-ground-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry on the ground as a young infant.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy McKinstry, later Sammy Allison \n 1920.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42, y: 25.1, w: 15, h: 26.1 },
        },
      ],
    },
    {
      slug: 'mckinstry-jean-peggy-3',
      title: '[Jean and Peggy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.17.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1926-1927]',
        earliest: 1926,
        latest: 1927,
        basis: [
          'The verso says Peggy McKinstry is five months old here. This would place this photograph in late 1926 or early 1927',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-3-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-3-verso.jpg' },
      description:
        'This photograph depicts Jean and Peggy McKinstry. Peggy is the baby in the highchair and Jean is to the left.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean & Peggy five mos. old.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 16.5, y: 19.3, w: 19, h: 14.2 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 47, y: 39.4, w: 14.8, h: 11.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-peggy-4',
      title: '[Jean and Peggy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.17.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1936-1938]',
        earliest: 1936,
        latest: 1938,
        basis: [
          'There is no date associated with this photograph, but Jean appears to be between 14 and 16 years old, placing this between 1936 and 1938.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-4-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-4-verso.jpg' },
      description:
        'This photograph depicts Jean and Peggy McKinstry next to the Sam and Loveta McKinstry home in Hagerman, New Mexico.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Peggy and Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 63.7, y: 35.1, w: 4.4, h: 3.7 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 72.9, y: 40.5, w: 2.8, h: 3.3 },
        },
      ]
    },
    {
      slug: 'mckinstry-peggy-sammy-jean-mildred',
      title: '[Peggy, Sammy, Jean, and Mildred McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.17.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1929',
        basis: [
          'This photograph has the date of 1929 on the verso.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-peggy-sammy-jean-mildred-recto.jpg', },
      verso: { file: 'mckinstry-peggy-sammy-jean-mildred-verso.jpg' },
      description:
        'This photograph depicts Peggy, Sammy, Jean, and Mildred McKinstry in 1929. They are stanindg in front of a road and a fence.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Peggy, Sammy, Jean + Mildred \n 1929.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 28.8, y: 28.1, w: 6.1, h: 8.6 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.2, y: 12.2, w: 6.3, h: 8.8 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 55.2, y: 18.2, w: 6.6, h: 8.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 68.3, y: 35.6, w: 4.7, h: 7.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-peggy-mildred',
      title: '[Sammy, Jean, Peggy, and Mildred McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.18.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1930]',
        basis: [
          'There is no date supplied with this photograph, but Mildred appears to be three years old, which would place this photograph in 1930..',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-jean-peggy-mildred-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-peggy-mildred-verso.jpg' },
      description:
        'This photograph depicts Sammy, Jean, Peggy, and Mildred McKinstry. They are standing in the foreground of a mountain or ridge.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy, Jean, Peggy + Mildred.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 35.5, y: 10, w: 7, h: 11.9 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42.7, y: 16.5, w: 7.5, h: 12.8 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 50.7, y: 30.6, w: 7.8, h: 11.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 59.4, y: 37.1, w: 6.3, h: 8.9 },
        },
      ]
    },
    {
      slug: 'mckinstry-swann-group',
      title: '[McKinstry-Swann group]',
      titleSource: 'supplied',
      controlNumber: 'a.1.18.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1922]',
        basis: [
          'There is no date on this photograph, but it is likely from 1922. Sammy appears to be two years old here.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-swann-group-recto.jpg', },
      verso: { file: 'mckinstry-swann-group-verso.jpg' },
      description:
        'This photograph depicts a group of McKinstry and Swann men and women. Eva Swann West and Minnie Swann McKinstry are plainly visible, as is Sammy McKinstry. The others are difficult to identify. The two men could be Sam and Jim McKinstry, but they could be brothers, as well. The other women are also unidentified.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 40.9, y: 37.8, w: 5, h: 8.7 },
        },
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 46.6, y: 20.9, w: 5, h: 8.8 },
        },
        {
          person: 'west-eva-swann-powell',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 38, y: 24.6, w: 5.2, h: 7.6 },
        },
        {
          person: 'mckinstry-james-daubin',  // an id in people.ts. Build throws if unknown.
          confidence: 'possible',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Somewhat matches likeness.',
          region: { face: 'recto', x: 74.9, y: 14.5, w: 6.6, h: 10.2 },
        },
         {
          person: 'mckinstry-william-boyd',  // an id in people.ts. Build throws if unknown.
          confidence: 'possible',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Somewhat matches likeness.',
          region: { face: 'recto', x: 22.7, y: 17.8, w: 6.5, h: 10 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west',
      title: '[Sammy McKinstry and Sara Beth West]',
      titleSource: 'supplied',
      controlNumber: 'a.1.18.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1922]',
        basis: [
          'There are no details about the date of this photo, but it is likely from 1922. Sammy appears to be between two and three years old.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-sara-beth-west-1-recto.jpg', },
      verso: { file: 'mckinstry-sammy-sara-beth-west-1-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West. The photograph depicts them standing in front of a porch.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        {
          location: 'verso',
          medium: 'ink',
          text: 'Sammy & Sara Beth West. Note: Sammy\'s name is crossed out, but this is Sammy and not Jean.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 31.7, y: 27.1, w: 12.1, h: 14.6 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 57.2, y: 22.5, w: 9.1, h: 14.5 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-peggy-1',
      title: '[Sammy, Jean, and Peggy McKinstry in front of fence and bushes]',
      titleSource: 'supplied',
      controlNumber: 'a.1.19.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1929-1930]',
        earliest: 1929,
        latest: 1930,
        basis: [
          'There is no date associated with this photograph, but Sammy appears to be between 9 and 10 years old, and Jean appears to be between 7 and 8 years old. This places the photograph around 1929 or 1930.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-jean-peggy-1-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-peggy-1-verso.jpg' },
      description:
        'This photograph depicts Sammy, Jean, and Peggy McKinstry standing in front of a fence and some bushes.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        {
          location: 'verso',
          medium: 'ink',
          text: 'Sammy, Jean, and Peggy.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 24.6, y: 13.7, w: 15.7, h: 11.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 52.3, y: 17.7, w: 12.3, h: 12.4 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 39.8, y: 32, w: 16.5, h: 12.9 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-7',
      title: '[Sammy and Jean McKinstry in a chair]',
      titleSource: 'supplied',
      controlNumber: 'a.1.19.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1922]',
        basis: [
          'Jean appears to be only a few months old here, which places the photograph in late 1922 or early 1923.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-7-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-7-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry sitting on a chair.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy Nan & Veta Jean in our home at Hagerman, N.M.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.4, y: 49.6, w: 7.8, h: 10.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 49.4, y: 53.4, w: 4.5, h: 5.2 },
        },
      ],
      related :[
        {
          slug: 'mckinstry-sammy-and-jean-1',
          relation: 'Photograph appears to be from same session.'
        },
      ]
    },
    {
      slug: 'mckinstry-jean-and-mildred-1',
      title: '[Jean and Mildred holding hands in front of a house]',
      titleSource: 'supplied',
      controlNumber: 'a.1.19.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1937-38]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'There is no date on this photograph, but Jean appears to be between 14 and 16. Mildred appears to be 10 or 11.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-and-mildred-1-recto.jpg', },
      verso: { file: 'mckinstry-jean-and-mildred-1-verso.jpg' },
      description:
        'This photograph depicts Jean and Mildred McKinstry dancing or holding hands in front of a house.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Happy Birthday Jean Mildred.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 24.5, y: 21.4, w: 12.5, h: 10.5 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 62.3, y: 31.6, w: 13.8, h: 9.6 },
        },
      ],
    },
    {
      slug: 'mckinstry-sammy-jean-stroller',
      title: '[Jean McKinstry in a stroller and Sammy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.19.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1923',
        basis: [
          'Jean appears to be several months old here, which places the photograph firmly in 1923.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-jean-stroller-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-stroller-verso.jpg' },
      description:
        'The photograph depicts Jean McKinstry in a stroller with Sammy McKinstry standing nearby.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy and Jean, 1923.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 23.6, y: 11.1, w: 9.3, h: 12.4 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 44.9, y: 21.8, w: 11.6, h: 17 },
        },
      ],
    },
    {
      slug: 'mckinstry-sam-loveta-sammy-jean-mildred',
      title: '[Sam and Loveta McKinstry family]',
      titleSource: 'supplied',
      controlNumber: 'a.1.20.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1933-1935]',
        earliest: 1933,
        latest: 1935,
        basis: [
          'Jean appears to be between the ages of 11 and 13, which places this photograph between 1933 and 1935.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sam-loveta-sammy-jean-mildred-recto.jpg', },
      verso: { file: 'mckinstry-sam-loveta-sammy-jean-mildred-verso.jpg' },
      description:
        'This photograph depicts Sam and Loveta McKinstry with their children in front of their Hagerman, New Mexico home. Sam and Loveta are standing in the back, and Sammy, Jean, and Mildred are standing in the front.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Front row \n left to right \n Sammy, Jean, Mildred \n Sam and Loveta McKinstry',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 57.1, y: 15.4, w: 7.2, h: 9.6 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42.8, y: 16.8, w: 6.5, h: 9.5 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 30.6, y: 14.6, w: 8.1, h: 10.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 47.8, y: 25.5, w: 6.8, h: 11.6 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 61.5, y: 41, w: 7, h: 9.8 },
        },
      ],
    },
    {
      slug: 'mckinstry-children-ruth',
      title: 'Loveta\'s children and Ruth at Aunt Nannie\'s',
      titleSource: 'inscribed',
      controlNumber: 'a.1.20.2',
      format: 'snapshot',
      place: 'Jacobia, Texas',
      date: {
        display: '[1931]',
        basis: [
          'Other photographs from this series give a date of 1931.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-children-ruth-recto.jpg', },
      verso: { file: 'mckinstry-children-ruth-verso.jpg' },
      description:
        'This photograph depicts the children of Sam and Loveta McKinstry, Sammy, Jean, and Mildred, and a cousin Ruth at Aunt Nannie\'s home in Jacobia, Texas. The McKinstrys are sitting on the fence, while Ruth is standing to the left.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Loveta\'s children and Ruth at Aunt Nannie\'s.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 59.5, y: 26.2, w: 10.2, h: 8.7 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 46.4, y: 32.2, w: 7.8, h: 7.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 36.2, y: 34.7, w: 8.2, h: 7.2 },
        },
        {
          as: 'Ruth',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 24.7, y: 30.5, w: 10.4, h: 8.6 },
        },
      ],
    },
    {
      slug: 'mckinstry-family-1',
      title: '[Sam and Loveta McKinstry with children and a horse]',
      titleSource: 'supplied',
      controlNumber: 'a.1.20.3',
      format: 'snapshot',
      photographer: {name: 'Austin Swann', confidence:'certain', basis:'Named on verso'},
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1929]',
        basis: [
          'A date of 1929 is written on the back. Nothing available disputes such a date.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-family-1-recto.jpg', },
      verso: { file: 'mckinstry-family-1-verso.jpg' },
      description:
        'This photograph depicts all five members of the Sam and Loveta McKinstry family. Sammy and Jean are on a horse, while Sam stands near the horse. Loveta and Mildred are in the foreground with their backs turned to the camera.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Papa took this one when we were not aware of it. \n 1929.',
          hand: 'Loveta Swann McKinstry',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 54.7, y: 42.8, w: 6.7, h: 5.6 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 67, y: 40.8, w: 7.1, h: 6 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 47.7, y: 45.8, w: 5.2, h: 4.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 43.1, y: 46.3, w: 5.2, h: 4.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 73.7, y: 43.4, w: 5.7, h: 4.2 },
        },
      ],
      related: [
        {slug: 'mckinstry-sammy-and-jean-8', relation: 'Photograph from same session.'}
      ]
    },
    {
      slug: 'mckinstry-jean-billy-baldwin',
      title: '[Jean McKinstry and Billy Baldwin]',
      titleSource: 'supplied',
      controlNumber: 'a.1.20.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1941-1942]',
        earliest: 1941,
        latest: 1942,
        basis: [
          'This photograph dates after Jean graduated from Hagerman High School in 1941 and before she married Harold Allison in 1944. A date of 1941 up through 1942 is possible. Letters between Billy Baldwin and Jean McKinstry date only from 1941.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-billy-baldwin-recto.jpg', },
      verso: { file: 'mckinstry-jean-billy-baldwin-verso.jpg' },
      description:
        'This photograph depicts Jean McKinstry and Billy Baldwin, who is identified as a boyfriend on the verso. This image likely dates to 1941, but a 1942 date is possible.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean McKinstry \n Billy Baldwin \n (a boyfriend)',
          hand: 'Veta Jean McKinstry Allison',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 32.8, y: 20.4, w: 9.4, h: 9.3 },
        },
        {
          as: 'Billy Baldwin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 38.7, y: 15.1, w: 10.8, h: 10.8 },
        },
      ],
    },
    {
      slug: 'mckinstry-minnie-and-jean',
      title: '[Minnie Swann McKinstry holding Jean McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.21.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Jean McKinstry appears to be between 1 and two years old here, which places the photograph in 1923 or 1924.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-minnie-and-jean-recto.jpg', },
      verso: { file: 'mckinstry-minnie-and-jean-verso.jpg' },
      description:
        'This photograph depicts Minnie Swann McKinstry holding her niece Jean McKinstry outside of a structure.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Minnie and one of Loveta\'s kids.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 46.2, y: 29.5, w: 7.4, h: 10.8 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 55.3, y: 30.5, w: 5.6, h: 8 },
        },
      ],
    },
    {
      slug: 'mckinstry-sammy-and-jean-8',
      title: '[Sammy and Jean McKinstry on a horse]',
      titleSource: 'supplied',
      controlNumber: 'a.1.21.2',
      format: 'snapshot',
      photographer: {name: 'Austin Swann', confidence:'certain', basis:'Named on verso'},
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1929]',
        basis: [
          'This photograph appears to be from the same session as a related photograph linked below that has the date of 1929 assigned to it.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-and-jean-8-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-8-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry on a horse around the year 1929.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy front \n Jean rear.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 49.4, y: 24, w: 4.6, h: 7.8 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 54.2, y: 26.8, w: 4.2, h: 7 },
        },
      ],
      related: [
        {slug: 'mckinstry-family-1', relation: 'Photograph from same session.'}
      ]
    },
    {
      slug: 'mckinstry-jean-peggy-5',
      title: '[Jean and Peggy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.21.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1926-1927]',
        earliest: 1926,
        latest: 1927,
        basis: [
          'The verso says Peggy McKinstry is five months old here. This would place this photograph in late 1926 or early 1927',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-peggy-5-recto.jpg', },
      verso: { file: 'mckinstry-jean-peggy-5-verso.jpg' },
      description:
        'This photograph depicts Jean and Peggy McKinstry. Peggy is on the left in the box, and Jean is on the right sitting in the chair.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean & Peggy five mos. old.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 60.4, y: 17.9, w: 9.7, h: 15.6 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.3, y: 43.9, w: 9.2, h: 14.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-loveta-jean-mildred',
      title: 'Jean, Loveta, + Mildred McKinstry, abt. 1945',
      titleSource: 'inscribed',
      controlNumber: 'a.1.21.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1945',
        basis: [
          'A date of 1945 is assigned to this photograph. Nothing disputes that date.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-loveta-jean-mildred-recto.jpg', },
      verso: { file: 'mckinstry-loveta-jean-mildred-verso.jpg' },
      description:
        'This photograph depicts Loveta Swann McKinstry (center) with her two children Jean and Mildred. The photograph is dated to 1945.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'abt. 1945 \nJean, Loveta, + \n Mildred McKinstry',
          hand: 'Veta Jean McKinstry Allison',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 39, y: 28.9, w: 15.7, h: 13.9 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 18.2, y: 28.4, w: 14.9, h: 13.9 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 61.4, y: 25.1, w: 12.4, h: 12.4 },
        },
      ],
    },
    {
      slug: 'mckinstry-mildred-1',
      title: 'Mildred up at Uncle Charley\'s in June of 1931',
      titleSource: 'inscribed',
      controlNumber: 'a.1.22.1',
      format: 'snapshot',
      place: 'Jacobia, Texas',
      date: {
        display: '1931',
        basis: [
          'A date of June 1931 is assigned to this photograph. Nothing disputes this.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-mildred-1-recto.jpg', },
      verso: { file: 'mckinstry-mildred-1-verso.jpg' },
      description:
        'This photograph depicts Mildred McKinstry at Charley and Nannie Girdner\'s home in Jacobia, Texas.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Mildred up \n at Uncle \n Charley\'s in June \n of 1931.',
        },
      ],
      depicts: [
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 53.1, y: 32.8, w: 11, h: 8.7 },
        },
      ],
    },
    {
      slug: 'mckinstry-jean-sammy-mildred-1',
      title: 'Jean, Sammy, + Mildred in June 1931 at Aunt Nannie\'s',
      titleSource: 'inscribed',
      controlNumber: 'a.1.22.2',
      format: 'snapshot',
      place: 'Jacobia, Texas',
      date: {
        display: '1931',
        basis: [
          'A date of June 1931 is assigned to this photograph. Nothing disputes this.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-jean-sammy-mildred-1-recto.jpg', },
      verso: { file: 'mckinstry-jean-sammy-mildred-1-verso.jpg' },
      description:
        'This photograph depicts Jean and Sammy McKinstry holding up their sister Mildred McKinstry in the yard of the home of Charley and Nannie Girdner.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean, Sammy, \n + Mildred \n in June \n 1931 \n at Aunt Nannie\'s.',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 49.2, y: 23.7, w: 11, h: 9.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 26.7, y: 30.3, w: 9.7, h: 8 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 36.6, y: 27.6, w: 9.9, h: 7.6 },
        },
      ],
    },
    {
      slug: 'mckinstry-jean-sammy-mildred-2',
      title: '[Sammy, Jean, Mildred McKinstry at Aunt Nannie\'s in June 1931]',
      titleSource: 'inscribed',
      controlNumber: 'a.1.22.3',
      format: 'snapshot',
      place: 'Jacobia, Texas',
      date: {
        display: '1931',
        basis: [
          'A date of 1931 is assigned to this photograph. Nothing disputes this.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-jean-sammy-mildred-2-recto.jpg', },
      verso: { file: 'mckinstry-jean-sammy-mildred-2-verso.jpg' },
      description:
        'This photograph depicts Sammy, Jean, and Mildred McKinstry standing one in front of another in the yard of C.E. and Nannie Girdner in Jacobia, Texas.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy Nan, \n Jean + Mildred \n in June up \n at Aunt \n Nannie\'s \n 1931.',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 44.9, y: 20.6, w: 9.1, h: 7.3 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 50.4, y: 27.4, w: 8.9, h: 8.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 51.2, y: 39.7, w: 10.1, h: 7.9 },
        },
      ],
    },
    {
      slug: 'mckinstry-mildred-unidentified-african-american-children',
      title: '[Mildred and two unidentified African American children]',
      titleSource: 'supplied',
      controlNumber: 'a.1.22.4',
      format: 'snapshot',
      place: 'Jacobia, Texas',
      date: {
        display: '1931',
        basis: [
          'A date of June 1931 is assigned to this photograph. Nothing disputes this.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-mildred-unidentified-african-american-children-recto.jpg', },
      verso: { file: 'mckinstry-mildred-unidentified-african-american-children-verso.jpg' },
      description:
        'This photograph depicts Mildred McKinstry sitting on the step of a vehicle between two unidentified African American children. ',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Mildred + 2 \n of our little \n negroes one \n morning at \n home in June \n of 1931.',
        },
      ],
      depicts: [
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 45.4, y: 28.4, w: 13.1, h: 11.2 },
        },
        {
          as: 'Unidentified African American boy',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 22.6, y: 23.5, w: 15.6, h: 13.5 },
        },
        {
          as: 'Unidentified African American girl',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 63.5, y: 22.7, w: 13.7, h: 12.5 },
        },
      ],
    },
    {
      slug: 'mckinstry-children-ruth-2',
      title: '[Sammy, Jean, and Mildred McKinstry and a cousin Ruth]',
      titleSource: 'supplied',
      controlNumber: 'a.1.23.1',
      format: 'snapshot',
      place: 'Jacobia, Texas',
      date: {
        display: '1931',
        basis: [
          'A date of 1931 is supplied with this photograph. Nothing disputes this.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-children-ruth-2-recto.jpg', },
      verso: { file: 'mckinstry-children-ruth-2-verso.jpg' },
      description:
        'This photograph depicts the children of Sam and Loveta McKinstry, Sammy, Jean, and Mildred, and a cousin Ruth at Aunt Nannie\'s home in Jacobia, Texas.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jean, Sammy, + \n Mildred \n and me, up \n at Uncle \n Charlie\'s in June \n 1931.',
          hand: 'Ruth',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 64.8, y: 45.8, w: 9.7, h: 7.3 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 27.6, y: 47.6, w: 9.9, h: 7.6 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 43.2, y: 51.9, w: 8.5, h: 5.6 },
        },
        {
          as: 'Ruth',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 48.4, y: 46.1, w: 8.9, h: 6.9 },
        },
      ],
    },
    {
      slug: 'mckinstry-sammy-and-jean-9',
      title: '[Sammy and Jean McKinstry on the porch]',
      titleSource: 'supplied',
      controlNumber: 'a.1.24.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1923]',
        basis: [
          'Jean McKinstry appears to be less than a year in this photograph. This makes a 1923 date certain.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-and-jean-9-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-9-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry on a porch. Sammy is helping Jean with a bottle.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy Nan \n and \n Veta Jean \n McKinstry.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 19.1, y: 31.4, w: 18.3, h: 15 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 55.3, y: 38.8, w: 20, h: 13.2 },
        },
      ],
    },
    {
      slug: 'mckinstry-hereford',
      title: 'One of Sam McKinstry\'s fullblood Herefords',
      titleSource: 'inscribed',
      controlNumber: 'a.1.24.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1920-1930]',
        basis: [
          'Assumed date of 1920 through 1930, though nothing points to such a date. This is purely an estimate.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'mckinstry-hereford-recto.jpg', },
      verso: { file: 'mckinstry-hereford-verso.jpg' },
      description:
        'This photograph depicts a fullblood Hereford steer owned by Sam McKinstry.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'One of Sam McKinstry\'s fullblood Herefords.',
          hand: 'unknown',
        },
      ],
    },
    {
      slug: 'unknown-man-and-mule',
      title: '[Unknown man and mule]',
      titleSource: 'supplied',
      controlNumber: 'a.1.24.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1920-1930]',
        basis: [
          'Assumed date of 1920 through 1930, though nothing points to such a date. This is purely an estimate.',
        ],
        confidence: 'possible',
      },
      recto: { file: 'unknown-man-and-mule-recto.jpg', },
      verso: { file: 'unknown-man-and-mule-verso.jpg' },
      description:
        'This photograph depicts an unidentified male and a mule in a pen.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'pencil',
          text: '99',
          hand: 'unknown',
        },
      ],
    },
    {
      slug: 'mckinstry-sammy-jean-stroller-2',
      title: '[Jean McKinstry in a stroller and Sammy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.25.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1923',
        basis: [
          'Jean appears to be several months old here, which places the photograph firmly in 1923.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-jean-stroller-2-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-stroller-2-verso.jpg' },
      description:
        'The photograph depicts Jean McKinstry in a stroller with Sammy McKinstry standing behind it as if pushing the stroller.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy Nan and Jean McKinstry.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 62.2, y: 22.1, w: 9.9, h: 8.3 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 34.8, y: 33.5, w: 9.9, h: 8.3 },
        },
      ],
      related :[
        {
          slug: 'mckinstry-sammy-jean-stroller-3',
          relation: 'Photograph appears to be the same session.'
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-stroller-3',
      title: '[Jean McKinstry in a stroller and Sammy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.26.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1923',
        basis: [
          'Jean appears to be several months old here, which places the photograph firmly in 1923.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-jean-stroller-3-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-stroller-3-verso.jpg' },
      description:
        'The photograph depicts Jean McKinstry in a stroller with Sammy McKinstry standing behind it as if pushing the stroller.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy and Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 33.3, y: 23, w: 11.4, h: 9.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 42.9, y: 35.5, w: 11.6, h: 9.2 },
        },
      ],
      related :[
        {
          slug: 'mckinstry-sammy-jean-stroller-2',
          relation: 'Photograph appears to be the same session.'
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-10',
      title: '[Sammy and Jean McKinstry on a porch]',
      titleSource: 'supplied',
      controlNumber: 'a.1.27.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1924]',
        basis: [
          'Jean appears to be at least one year old but less than two years old. A 1924 date is probable.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-10-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-10-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry on a porch. Sammy is holding Jean around the neck.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 35.1, y: 40.6, w: 15.4, h: 11.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 50.9, y: 38.8, w: 13.5, h: 11.9 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-peggy-mildred-2',
      title: '[Sammy, Mildred, Peggy, and Jean McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'a.1.28.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1929]',
        basis: [
          'The date of 1929 is assigned on the back.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-jean-peggy-mildred-2-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-peggy-mildred-2-verso.jpg' },
      description:
        'This photograph depicts Sammy, Mildred, Peggy, and Jean McKinstry sitting on the amidst some trees.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'A good one. \n Sammy, Mildred \n Peggy and Jean \n 1928.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 37, y: 18.4, w: 7.6, h: 13.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 65.7, y: 21.3, w: 7.2, h: 11.1 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 53.3, y: 26, w: 7.4, h: 12 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 45.5, y: 29.1, w: 7.7, h: 12.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-11',
      title: '[Sammy and Jean McKinstry on a porch]',
      titleSource: 'supplied',
      controlNumber: 'a.1.28.3',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'There is no date associated with this photograph, but Jean appears to be three or four years old in this photograph.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-11-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-11-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry on a porch. Sammy is standing behind the chair, and Jean is sitting on the chair.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40, y: 13.3, w: 10, h: 13.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 58.6, y: 31.5, w: 9, h: 15.2 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-and-jean-flowers',
      title: '[Sammy and Jean McKinstry next to flowers]',
      titleSource: 'supplied',
      controlNumber: 'a.1.28.4',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'There is no date associated with this photograph, but Jean appears to be three or four years old in this photograph.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-and-jean-flowers-recto.jpg', },
      verso: { file: 'mckinstry-sammy-and-jean-flowers-verso.jpg' },
      description:
        'This photograph depicts Sammy and Jean McKinstry next to a bed of flowers, possible zinnias.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Sammy & Jean.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 62.9, y: 21, w: 6.1, h: 8.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 36.1, y: 28.8, w: 6.7, h: 10.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jim-and-sam',
      title: '[Jim and Sam McKinstry next to a house]',
      titleSource: 'supplied',
      controlNumber: 'b.1.1.1',
      format: 'real photo postcard',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1912]',
        basis: [
          'This photograph appears to be from the weddings of Sam and Loveta McKinstry and Jim and Minnie McKinstry. It is not certain, but a strong estimate.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jim-and-sam-recto.jpg', },
      verso: { file: 'mckinstry-jim-and-sam-verso.jpg' },
      description:
        'This photograph depicts Jim and Sam McKinstry standing next to a house in formal wear and hats. It is possible that this photograph is from November 7, 1912, the date that brothers Jim and Sam McKinstry married sisters Minnie and Loveta Swann.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jim McKinstry left \n Sam McKinstry right.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-james-daubin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 39.4, y: 29.2, w: 7.6, h: 12.7 },
        },
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 49, y: 26.2, w: 8.1, h: 13.5 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-peggy-austin-swann',
      title: '[Austin Swann with granddaughters Sammy, Jean, and Peggy McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'b.1.4.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1928]',
        basis: [
          'The verso suggests a 1928 date. There is nothing that objects to it.',
        ],
        confidence: 'certain',
      },
      recto: { file: 'mckinstry-sammy-jean-peggy-austin-swann-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-peggy-austin-swann-verso.jpg' },
      description:
        'This photograph depicts Austin Swann with his granddaughters Sammy, Jean, and Peggy McKinstry. This photograph was taken in a formal setting just a few years before Austin Swann\'s death. Mildred McKinstry is not present in this photograph, which suggests she may have been too young to appear in it.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Papa Swann \n Sammy, Jean, and \n Peggy McKinstry \n 1928.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'swann-austin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 12, y: 27.5, w: 24.5, h: 20.4 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 61.7, y: 36.9, w: 19.7, h: 16.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 46.2, y: 11.5, w: 19.5, h: 16.9 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 36.6, y: 50.7, w: 18, h: 13.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jim-sam-water-well',
      title: '[Jim and Sam McKinstry standing near irrigation well with running water]',
      titleSource: 'supplied',
      controlNumber: 'b.1.7.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1925-1930]',
        basis: [
          'There is no date on this photograph, but it appears to be from the second half of the 1920s or early 1930s based on the ages of Jim and Sam McKinstry.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jim-sam-water-well-recto.jpg', },
      verso: { file: 'mckinstry-jim-sam-water-well-verso.jpg' },
      description:
        'This photograph depicts Jim and Sam McKinstry standing next to a new irrigation well on their land near Hagerman, New Mexico.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Jim and Sam McKinstry \n admiring their new fine irrigation well \n on what we call the N. 40 acre place.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-james-daubin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 40.7, y: 17.3, w: 3.9, h: 9.4 },
        },
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 24.5, y: 20.7, w: 4.8, h: 9.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-fourth-grade-class',
      title: '[Jean McKinstry fourth grade class]',
      titleSource: 'supplied',
      controlNumber: 'b.1.8.1',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1932-1933]',
        basis: [
          'This photograph is of Jean McKinstry\'s fourth grade class. Assuming she would be around 10 or 11 years old, this would place the photograph in 1932 or 1933.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-fourth-grade-class-recto.jpg', },
      verso: { file: 'mckinstry-jean-fourth-grade-class-verso.jpg' },
      description:
        'This photograph depicts Jean McKinstry\'s fourth grade class at the school in Hagerman. Jean is front and center. The verso identifies other classmates such as Mable Jo Wade, Helen Goodwin, Wiley Grizzle Jr., and Bobby Cumpsten.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Fourth grade class. Center front, Jean McKinstry \n left of Jean, Mable Jo Wade - right, Helen Goodwin. \ n Left \'x\' Wiley Grizzle (Jr.). Right \'x\' Bobby Cumpsten.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 46.1, y: 36.2, w: 4.6, h: 8 },
        },
        {
          person: 'grizzle-wiley-jr',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 23.1, y: 31.2, w: 6.2, h: 9.3 },
        },
        {
          as: 'Mable Jo Wade',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 37.3, y: 37.6, w: 4.9, h: 8.6 },
        },
        {
          as: 'Helen Goodwin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 53.5, y: 36.6, w: 5, h: 7.6 },
        },
        {
          as: 'Bobby Cumpsten',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 86.9, y: 32.3, w: 5.2, h: 9.3 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-austin-swann',
      title: '[Austin Swann with granddaughters Sammy and Jean McKinstry]',
      titleSource: 'supplied',
      controlNumber: 'b.1.8.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1927]',
        basis: [
          'The verso suggests a 1928 date, but the other portrait with Jean and Sammy with Austin Swann shows an older Austin Swann. I propose a date of 1927 for this photograph.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-jean-austin-swann-recto.jpg', },
      verso: { file: 'mckinstry-sammy-jean-austin-swann-verso.jpg' },
      description:
        'This photograph depicts Austin Swann with his granddaughters Sammy and Jean McKinstry. This photograph was taken in a formal setting just a few years before Austin Swann\'s death. ',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Austin Swann \n (Loveta\'s daddy) \n Sammy and Jean McKinstry \n with their granddaddy \n 1928.',
          hand: 'unknown',
        },
      ],
      depicts: [
        {
          person: 'swann-austin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 37.2, y: 17.5, w: 19.9, h: 17.7 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 62.2, y: 25.3, w: 19.1, h: 16.7 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 20.9, y: 39.9, w: 20.2, h: 14.5 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-portrait-1',
      title: '[Portrait of Jean McKinstry, circa 1927-1928]',
      titleSource: 'supplied',
      controlNumber: 'b.1.21.2',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1927-1928]',
        earliest: 1927,
        latest: 1928,
        basis: [
          'There is no date on this photoraph, but Jean McKinstry appears to be about 5 years old here.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-portrait-1-recto.jpg', },
      verso: { file: 'mckinstry-jean-portrait-1-verso.jpg' },
      description:
        'This is a portrait of Jean McKinstry from roughly 1927 or 1928. She is holding a bouqet of roses.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Veta Jean McKinstry',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on verso.',
          region: { face: 'recto', x: 30.4, y: 15, w: 42.8, h: 37.8 },
        },
      ]
    },
    {
      slug: 'mckinstry-sam-standing-next-to-house',
      title: '[Sam McKinstry standing next to a house]',
      titleSource: 'supplied',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1907-1912]',
        earliest: 1907,
        latest: 1912,
        basis: [
          'There is no date on this photoraph, but it appears that this was taken after the McKinstrys moved to New Mexico around 1907 or 1908. This could be a wedding photo of Sam McKinstry from 1912 when he married Loveta Swann, but that is not certain.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sam-standing-next-to-house-recto.jpg', },
      description:
        'This photograph depicts Sam McKinstry standing next to a house. This could be from around the time he married Loveta Swann in November 1912, but this is not certain. He is wearing formal attire.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identify.',
          region: { face: 'recto', x: 58.5, y: 26.7, w: 11.3, h: 10.4 },
        },
      ]
    },
    {
      slug: 'west-tollie-edith-loveta-portrait',
      title: '[John "Tollie", Edith, and Loveta West]',
      titleSource: 'supplied',
      format: 'mounted photograph',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1911]',
        basis: [
          'Loveta West, the daughter of Tollie and Edith, appears to be one year of age here. She was born in 1910.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'west-tollie-edith-loveta-portrait-recto.jpg', },
      verso: { file: 'west-tollie-edith-loveta-portrait-verso.jpg', },
      description:
        'This photograph depicts John "Tollie" West and his wife Edith McKinstry with their daughter Loveta West. This portrait was likely taken prior to 1914 when their next child was born.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Tollie, (Edith), Loveta West \n (Sam\'s sister)',
        },
      ],
      depicts: [
        {
          person: 'west-john-tolliver',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identify.',
          region: { face: 'recto', x: 44.8, y: 31.6, w: 21.8, h: 18.6 },
        },
        {
          person: 'west-edith-mary-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identify.',
          region: { face: 'recto', x: 25.9, y: 9.2, w: 23.6, h: 20.6 },
        },
        {
          person: 'hearn-loveta-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identify.',
          region: { face: 'recto', x: 68.3, y: 45.8, w: 17.1, h: 16.1 },
        },
      ]
    },
    {
      slug: 'west-loveta-portrait-1',
      title: '[Loveta West portrait, circa 1914]',
      titleSource: 'supplied',
      format: 'mounted photograph',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1914]',
        basis: [
          'Loveta West, the daughter of Tollie and Edith, appears to be four years of age here. She was born in 1910.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'west-loveta-portrait-1-recto.jpg', },
      description:
        'This photograph depicts Loveta West, the daughter of Tollie and Edith West. She appears to be about four years old here.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'recto',
          medium: 'ink',
          text: 'Loveta (West) Hearn',
        },
      ],
      depicts: [
        {
          person: 'hearn-loveta-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identify.',
          region: { face: 'recto', x: 44.1, y: 17.2, w: 17.8, h: 16.4 },
        },
      ]
    },
    {
      slug: 'west-loveta-portrait-2',
      title: '[Loveta West portrait]',
      titleSource: 'supplied',
      format: 'mounted photograph',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1930-1935]',
        earliest: 1930,
        latest: 1935,
        basis: [
          'Loveta West, the daughter of Tollie and Edith, appears to be about 20 or 25 years of age here. She was born in 1910.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'west-loveta-portrait-2-recto.jpg', },
      verso: { file: 'west-loveta-portrait-2-verso.jpg', },
      description:
        'This photograph depicts Loveta West, the daughter of Tollie and Edith West. She appears to be about 20 or 25 years old here.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Loveta West',
        },
      ],
      depicts: [
        {
          person: 'hearn-loveta-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identify.',
          region: { face: 'recto', x: 32.8, y: 20.3, w: 41.4, h: 39 },
        },
      ]
    },
    {
      slug: 'mckinstry-jim-minnie',
      title: '[Portraits of Jim and Minnie McKinstry, circa 1912]',
      titleSource: 'supplied',
      format: 'mounted photograph',
      place: 'Hagerman, New Mexico',
      controlNumber: 'c.1.27.1',
      date: {
        display: '[1912]',
        basis: [
          'This photograph was likely taken around the time that Jim and Minnie McKinstry got married in November 1912.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jim-minnie-recto.jpg', },
      description:
        'This photograph depicts Jim and Minnie McKinstry around the time of their marriage in 1912.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'recto',
          medium: 'ink',
          text: 'Sister Minnie and husband Jim McKinstry',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-james-daubin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 59.5, y: 42.5, w: 21.9, h: 18.7 },
        },
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 25.6, y: 18.7, w: 18.5, h: 18.1 },
        },
      ]
    },
    {
      slug: 'mckinstry-loveta-sammy-jean-1924',
      title: '[Loveta, Sammy, and Jean McKinstry, circa 1924]',
      titleSource: 'supplied',
      format: 'mounted photograph',
      controlNumber: 'c.1.30.1',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1924]',
        basis: [
          'The verso provides a likely date of 1924.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-loveta-sammy-jean-1924-recto.jpg', },
      verso: { file: 'mckinstry-loveta-sammy-jean-1924-verso.jpg', },
      description:
        'This formal portrait depicts Loveta Swann McKinstry with her daughters, Sammy Nan and Veta Jean, around the year 1924.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'verso',
          medium: 'ink',
          text: 'Mrs. Loveta McKinstry \n and \n daughters \n Jean and Sammy \n 1924.',
        },
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 38.7, y: 21.4, w: 23, h: 19.6 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 62, y: 12.4, w: 20.7, h: 17 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 15.3, y: 32.7, w: 21.1, h: 16.4 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-jean-1923',
      title: '[Sammy and Jean McKinstry, circa 1923]',
      titleSource: 'supplied',
      controlNumber: 'c.1.32.1',
      format: 'mounted photograph',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1923]',
        basis: [
          'Text on the photograph suggests a 1923 date.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-sammy-jean-1923-recto.jpg', },
      description:
        'This formal portrait depicts Sammy and Jean McKinstry around the year 1923.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [
        { location: 'recto',
          medium: 'ink',
          text: 'Sammy and Jean, 1923.',
        },
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 50.8, y: 11.8, w: 24.2, h: 19.3 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 25.8, y: 18.2, w: 20.9, h: 18.6 },
        },
      ]
    },
    {
      slug: 'mckinstry-jean-4H-calf',
      title: '[Jean McKinstry with 4H calf, circa 1938]',
      titleSource: 'supplied',
      controlNumber: 'f.1.12',
      format: 'snapshot',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1938]',
        basis: [
          'The verso lists that Jean was 15 here, which either places the photo in late 1937 or 1938. A 1938 is more likely.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'mckinstry-jean-4H-calf-recto.jpg', },
      verso: { file: 'mckinstry-jean-4H-calf-verso.jpg'},
      description:
        'This is a photograph of Jean McKinstry with her 4H calf that she entered into stock shows.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      related: [
        { slug: 'mckinstry-jean-4H-newspaper', relation: 'Likely from same show'}
      ],
      inscriptions: [
        { location: 'recto',
          medium: 'ink',
          text: 'Jean McKinstry, age 15 \n with 4H calf.',
        },
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Identified on photograph.',
          region: { face: 'recto', x: 31.9, y: 6.2, w: 28, h: 27.4 },
        },
      ]
    },
    {
      slug: 'deer-in-tree-1',
      title: '[Gutted deer in tree]',
      controlNumber: 'd.1.15.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920-1925]',
        basis: [
          'Most photos from this folder are from this range',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/deer-in-tree-1-recto.jpg' },
      verso: { file: 'd-folder/deer-in-tree-1-verso.jpg' },
      description: 'This photograph depicts several hunted deer hanging from a tree. It is possible this photograph is from a hunting trip of Austin Swann.',
      inscriptions: [
        
      ],
      depicts: [
        
      ],
      related: [
        { slug: 'deer-in-tree-2', relation: 'Another view of the same scene.' }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'deer-in-tree-2',
      title: '[Another view of gdutted deer in tree]',
      controlNumber: 'd.1.15.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920-1925]',
        basis: [
          'Most photos from this folder are from this range',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/deer-in-tree-2-recto.jpg' },
      verso: { file: 'd-folder/deer-in-tree-2-verso.jpg' },
      description: 'This photograph depicts several hunted deer hanging from a tree. It is possible this photograph is from a hunting trip of Austin Swann.',
      inscriptions: [
        
      ],
      depicts: [
      ],
      related: [
        { slug: 'deer-in-tree-1', relation: 'Another view of the same scene.' }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'foster-kenneth-lucille-camille-2',
      title: '[Kenneth and Lucille Foster with their daughter, Camille, next to a car]',
      controlNumber: 'd.1.10.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'This family made a trip from east Texas to Hagerman at some point between 1922 and 1923. The daughter, Camille, appears to be one or two years old. John "Tollie" West and Eva West may be the other two people on the right.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/foster-kenneth-lucille-camille-2-recto.jpg' },
      verso: { file: 'd-folder/foster-kenneth-lucille-camille-2-verso.jpg' },
      description: 'This photograph depicts Kenneth, Lucille, and Camille Foster next to a car. Lucille Swann Foster was a cousin of Loveta Swann McKinstry.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'foster-kenneth',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on photogoraph',
          region: { face: 'recto', x: 31.3, y: 13.4, w: 7.6, h: 10.9 },
        },
        {
          person: 'foster-lucille-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on photogoraph',
          region: { face: 'recto', x: 54.2, y: 18.3, w: 7.2, h: 12.3 },
        },
        {
          person: 'cowdin-camille-susan-foster',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on photogoraph',
          region: { face: 'recto', x: 43.6, y: 29, w: 6.2, h: 9 },
        },
        {
          person: 'west-john-tolliver',  // an id in people.ts. Build throws if unknown.
          confidence: 'possible',  // REQUIRED on every depiction
          basis: 'Possible identity',
          region: { face: 'recto', x: 80, y: 26.7, w: 3.7, h: 5.9 },
        },
        {
          person: 'west-eva-swann-powell',  // an id in people.ts. Build throws if unknown.
          confidence: 'possible',  // REQUIRED on every depiction
          basis: 'Possible identity',
          region: { face: 'recto', x: 88.6, y: 26, w: 4, h: 6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-pregnant-eva-west',
      title: '[Pregnant Loveta Swann and Eva Swann West next to car]',
      controlNumber: 'd.1.17.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922]',
        basis: [
          'This photograph was likely taken while Loveta was pregnant with her daughter Jean. This wouldj place the photograph firmly in 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-loveta-pregnant-eva-west-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-loveta-pregnant-eva-west-verso.jpg' },
      description: 'This photograph depicts sisters Loveta Swann McKinstry and Eva Swann West standing next to a car. Loveta appears pregnant in this image.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 49.3, y: 16.5, w: 7.7, h: 13.7 },
        },
        {
          person: 'west-eva-swann-powell',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 34.8, y: 15.5, w: 8, h: 15 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-sammy-baby',
      title: '[Loveta McKinstry with daughter Sammy as an infant]',
      controlNumber: 'd.1.16.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920]',
        basis: [
          'Sammy McKinstry appears to be several months old in this image, which would place it likely in 1920.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-loveta-sammy-baby-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-loveta-sammy-baby-verso.jpg' },
      description: 'This photograph depicts Loveta McKinstry holding her daughter Sammy as young infant.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 24.8, y: 5.1, w: 33, h: 31.6 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58.5, y: 34, w: 19.3, h: 18 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-sammy-holding-hands',
      title: '[Loveta McKinstry holding the hand of her daughter Sammy]',
      controlNumber: 'd.1.12.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be between one and two years old here.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-loveta-sammy-holding-hands-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-loveta-sammy-holding-hands-verso.jpg' },
      description: 'This photograph depicts Loveta McKinstry holding the hand of her daughter, Sammy, next to a structure.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 42.1, y: 11.9, w: 7.5, h: 10.1 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 55.4, y: 39.8, w: 5.3, h: 8.7 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-sammy-jean-at-felix-river',
      title: '[Loveta, Sammy, and Jean McKinstry at the Felix River]',
      controlNumber: 'd.1.7.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Jean McKinstry appears to be between one and two years old here. That would place this photograph between 1923 and 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-loveta-sammy-jean-at-felix-river-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-loveta-sammy-jean-at-felix-river-verso.jpg' },
      description: 'This photograph depicts Loveta McKinstry with her daughters, Sammy and Jean, on the banks of the Felix River sometime between 1923 and 1924.',
      inscriptions: [
        {location: 'verso',
          medium: 'ink',
          text:'This is so cute of mother \n isn\'t it? \n Jean doesn\'t even \n recognize me, calls me \n \'that girl\''
        }
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 56.5, y: 30.6, w: 5.9, h: 9.7 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 31.3, y: 28.5, w: 9.4, h: 16.1 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 50.1, y: 26.2, w: 6.3, h: 12.3 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-sammy-jean-mildred-hawaiian',
      title: '[Loveta, Sammy, Jean, and Mildred McKinstry in outfits with large hats]',
      controlNumber: 'd.1.20.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1930-1931]',
        earliest: 1930,
        latest: 1931,
        basis: [
          'Mildred McKinstry appears to be 3 or 4 years old here. That would place this photograph in 1930 or 1931.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-loveta-sammy-jean-mildred-hawaiian-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-loveta-sammy-jean-mildred-hawaiian-verso.jpg' },
      description: 'This photograph depicts Loveta, Sammy, Jean, and Mildred McKinstry in unusual outfits with large hats. The location or purpose of this photo is unknown. There is an unidentified girl between Sammy and Jean.',
      inscriptions: [
        {location: 'verso',
          medium: 'pencil',
          text:'The leaves are "Yankee Pine." \n Uncle Bud says we look \n like Hawaiians.'
        }
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 52.9, y: 29.9, w: 5, h: 10.4 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 41.2, y: 37.1, w: 5.8, h: 11.5 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 20.2, y: 43.4, w: 5.9, h: 10.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 54.2, y: 54.1, w: 5.7, h: 10.8 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-sammy-jean-sitting',
      title: '[Loveta, Sammy, and Jean McKinstry sitting on concrete]',
      controlNumber: 'd.1.5.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1926-1927]',
        earliest: 1926,
        latest: 1927,
        basis: [
          'Jean appears to be four or five years old here. That would place this photograph in 1926 or 1927.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-loveta-sammy-jean-sitting-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-loveta-sammy-jean-sitting-verso.jpg' },
      description: 'This photograph depicts Loveta, Sammy, and Jean McKinstry sitting on concrete next to a wire fence.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 46.1, y: 35.8, w: 6.2, h: 10.2 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 51.3, y: 44.9, w: 6.6, h: 9.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58.8, y: 46.5, w: 4.7, h: 8.4 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-minnie-sammy-native-americans',
      title: '[Sammy McKinstry in a wagon with Native Americans]',
      controlNumber: 'd.1.2.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be one or two years old here which places the photograph between 1921 and 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-minnie-sammy-native-americans-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-minnie-sammy-native-americans-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry in a wagon driven by Native Americans. Minnie Swann McKinstry is at the left.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 12.4, y: 30.9, w: 11.3, h: 12.6 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 56.7, y: 31.4, w: 13.6, h: 14 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-loveta-jean-1',
      title: '[Sam, Sammy, and Jean next to road along Felix River]',
      controlNumber: 'd.1.13.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1926-1927]',
        earliest: 1926,
        latest: 1927,
        basis: [
          'Jean appears to be four or five years old here. That would place this photograph in 1926 or 1927.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sam-loveta-jean-1-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sam-loveta-jean-1-verso.jpg' },
      description: 'This photograph depicts Sam, Sammy, and Jean McKinstry standing and sitting on a road next to the Felix River. A dog is to the left of Sam.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.5, y: 36, w: 4.1, h: 5.9 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 46.7, y: 37.9, w: 3.9, h: 5.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 49.7, y: 41.6, w: 2.4, h: 3.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-loveta-sammy-forest',
      title: '[Sam, Loveta, and Sammy McKinstry in the forest]',
      controlNumber: 'd.1.6.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Sammy appears to be 3 or 4 years old here, which places the photograph in 1923 or 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sam-loveta-sammy-forest-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sam-loveta-sammy-forest-verso.jpg' },
      description: 'This photograph depicts Sam, Loveta, and Sammy McKinstry in a New Mexico forest.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58.3, y: 16.5, w: 5.9, h: 9.7 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53, y: 22.6, w: 6.2, h: 9.1 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 37.6, y: 44.5, w: 4.9, h: 7.8 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-1',
      title: '[Sammy McKinstry standing in field near shed]',
      controlNumber: 'd.1.1.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be 1 or 2 years old here, which places the photograph in 1921 or 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-1-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-1-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing in a field in front of a shed or other structure.',
      inscriptions: [
        {location: 'verso',
          medium: 'ink',
          text: 'Have on my wool \n jersey dress.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 52.3, y: 27.7, w: 12.7, h: 12.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-alamo',
      title: '[Sammy McKinstry and an unknown boy at the Alamo]',
      controlNumber: 'd.1.3.3',
      titleSource: 'supplied',
      place: 'San Antonio, Texas',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Sammy appears to be 4 or 5 years old here, which places the photograph in 1924 or 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-alamo-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-alamo-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry and an unknown boy holding hands near the Alamo in San Antonio, Texas.',
      inscriptions: [
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 43.1, y: 44.7, w: 3.2, h: 5.2 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-and-dog',
      title: '[Sammy McKinstry playing in the dirt with a dog]',
      controlNumber: 'd.1.9.4',
      titleSource: 'supplied',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be 1 or 2 years old here, which places the photograph in 1921 or 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-and-dog-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-and-dog-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry playing on the ground in the dirt with a dog near by. Two structures are in the background.',
      inscriptions: [
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 49.5, y: 30.6, w: 12.3, h: 19.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-and-friends',
      title: '[Sammy McKinstry with group of four unknown friends]',
      controlNumber: 'd.1.18.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1936-1938]',
        earliest: 1936,
        latest: 1938,
        basis: [
          'Sammy appears to be between 16 and 18 years old in this photograph, which places it in 1936, 1937, or 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-and-friends-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-and-friends-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry with a group of four unidentified friends sitting down on a bench. The location of this photograph is unknown, but it is likely from New Mexico.',
      inscriptions: [
        {location: 'verso',
          medium: 'ink',
          text: 'Hagerman Drug Co. \n Photofinishing Service.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 59.3, y: 29.4, w: 6.1, h: 6.7 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-and-unknown-girl',
      title: '[Sammy McKinstry on the porch with unknown girl]',
      controlNumber: 'd.1.7.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Sammy appears to be 3 or 4 years old here, which places the photograph in 1923 or 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-and-unknown-girl-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-and-unknown-girl-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry sitting on the porch playing with a doll. An unidentified girl is also on the porch.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 55.3, y: 32, w: 4.5, h: 8.1 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-barrel-riding',
      title: '[Sammy McKinstry riding a barrel near several structures]',
      controlNumber: 'd.1.10.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph in 1922 or 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-barrel-riding-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-barrel-riding-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry riding a barrel near several structures.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.7, y: 8.8, w: 12.2, h: 18.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-box',
      title: '[Sammy McKinstry playing with faucet]',
      controlNumber: 'd.1.5.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be 1 or 2 years old here, which places the photograph in 1921 or 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-box-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-box-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing on a box near a box playing with a faucet.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.8, y: 22.8, w: 11.5, h: 16.7 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-camille-foster-1',
      title: '[Sammy McKinstry and Camille Foster near farm equipment]',
      controlNumber: 'd.1.3.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph in 1922 or 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-camille-foster-1-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-camille-foster-1-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry and cousin Camille Foster standing near farm equipment.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 48.6, y: 30.3, w: 13.3, h: 11.2 },
        },
        {
          person: 'cowdin-camille-susan-foster',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 27.7, y: 33.4, w: 12.9, h: 11.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-camille-foster-2',
      title: '[Sammy McKinstry and Camille Foster near farm equipment]',
      controlNumber: 'd.1.3.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph in 1922 or 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-camille-foster-2-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-camille-foster-2-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry and cousin Camille Foster standing near farm equipment.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.1, y: 18.7, w: 10.5, h: 14.9 },
        },
        {
          person: 'cowdin-camille-susan-foster',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40, y: 21.5, w: 10.4, h: 16.8 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-camille-foster-3',
      title: '[Sammy McKinstry and Camille Foster hugging]',
      controlNumber: 'd.1.9.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph in 1922 or 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-camille-foster-3-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-camille-foster-3-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry and cousin Camille Foster hugging near farm structures.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.6, y: 29.1, w: 7.6, h: 11.4 },
        },
        {
          person: 'cowdin-camille-susan-foster',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 46, y: 32.6, w: 6, h: 10.4 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-camille-foster-4',
      title: '[Sammy McKinstry and Camille Foster hugging]',
      controlNumber: 'd.1.19.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph in 1922 or 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-camille-foster-4-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-camille-foster-4-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry and cousin Camille Foster hugging near farm structures.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 51.7, y: 22.5, w: 6.4, h: 10.6 },
        },
        {
          person: 'cowdin-camille-susan-foster',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 56.4, y: 26.4, w: 6.6, h: 10.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-classmates-2',
      title: '[Hagerman school group with Sammy and Jean McKinstry]',
      controlNumber: 'd.1.18.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1932-1934]',
        earliest: 1932,
        latest: 1934,
        basis: [
          'Sammy appears to be 12 to 14 years old here, which places the photograph between 1932 and 1934.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-classmates-2-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-classmates-2-verso.jpg' },
      description: 'This photograph likely depicts a group of students from the school at Hagerman. Sammy and Jean are visible here, but I cannot be certain for sure.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 66.3, y: 43.4, w: 2.6, h: 3.7 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 37.8, y: 46.3, w: 3.4, h: 5.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-classmates',
      title: '[Sammy McKinstry with five friends]',
      controlNumber: 'd.1.10.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1932-1934]',
        earliest: 1932,
        latest: 1934,
        basis: [
          'Sammy appears to be 12 to 14 years old here, which places the photograph between 1932 and 1934.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-classmates-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-classmates-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry with a small group of friend. The others are unidentified.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 22.8, y: 12.8, w: 9.4, h: 12.3 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-doll-louise',
      title: '[Sammy McKinstry pushing stroller with doll]',
      controlNumber: 'd.1.4.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph between 1922 and 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-doll-louise-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-doll-louise-verso.jpg' },
      description: 'This photograph depicts Sammy next to a fence pushing a stroller with a doll in it. The doll\'s name was "Louise."',
      inscriptions: [
        {location: 'verso',
          medium: 'ink',
          text: 'Sammy Nan \n and \n doll Louise.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.7, y: 20, w: 8.6, h: 14.3 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-fosters-williamsons',
      title: '[Sammy McKinstry with Foster and Williamson children]',
      controlNumber: 'd.1.6.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'Sammy appears to be 5 or 6 years old here, which places the photograph between 1925 and 1926.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-fosters-williamsons-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-fosters-williamsons-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry sitting on a porch with cousin Camille Foster and other Foster and Williamson children at "Aunt Maud\'s"',
      inscriptions: [
        {location: 'verso',
          medium: 'ink',
          text: 'Maxie,  Camile \n Sammy and the \n Williamson\'s children \n at Aunt Maud\'s.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53, y: 38.3, w: 5.5, h: 8.7 },
        },
        {
          person: 'cowdin-camille-susan-foster',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 63.8, y: 30.4, w: 6.1, h: 10.7 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-holding-flower',
      title: '[Sammy McKinstry holding a flower standing next to a garden bed]',
      controlNumber: 'd.1.11.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Sammy appears to be 3 or 4 years old here, which places the photograph between 1923 and 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-holding-flower-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-holding-flower-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing next to a flower bed. She is holding a flower.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 54.8, y: 26.2, w: 12.3, h: 11.9 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-in-dress-2',
      title: '[Sammy McKinstry in a dress outside a house]',
      controlNumber: 'd.1.17.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-in-dress-2-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-in-dress-2-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry in a dress sitting outside a house.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47.8, y: 50.2, w: 8.6, h: 8.4 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'west-sara-beth-in-dress-4',
      title: '[Sara Beth West in a dress outside a house]',
      controlNumber: 'd.1.18.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sara Beth appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938. This photograph was taken at the same time as another with Sammy in a dress.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-in-dress-4-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-in-dress-4-verso.jpg' },
      description: 'This photograph depicts Sara Beth West in a dress sitting outside a house.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 29.8, y: 45.1, w: 9.6, h: 8.4 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'west-sara-beth-in-dress-5',
      title: '[Sara Beth West in a dress outside a house]',
      controlNumber: 'd.1.19.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sara Beth appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938. This photograph was taken at the same time as another with Sammy in a dress.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-in-dress-5-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-in-dress-5-verso.jpg' },
      description: 'This photograph depicts Sara Beth West in a dress sitting outside a house.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.6, y: 34.5, w: 13.9, h: 8.9 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-in-dress',
      title: '[Sammy McKinstry in a dress outside a house]',
      controlNumber: 'd.1.15.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-in-dress-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-in-dress-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry in a dress standing next to tree.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 33.2, y: 35.9, w: 19.6, h: 16.2 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-in-hat',
      title: '[Sammy McKinstry wearing a hat and oversized shoes]',
      controlNumber: 'd.1.7.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here, which places the photograph between 1922 and 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-in-hat-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-in-hat-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry around the age of 2 or 3 wearing a hat and oversized shows. It is possible that these shows might match those Austin Swann was wearing in this time period. See related picture..',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.3, y: 19.2, w: 17.9, h: 15.9 },
        },
        
      ],
      related: [
        { slug: 'mckinstry-jean-swann-austin-1',
          relation: ''
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-in-window',
      title: '[Sammy McKinstry standing in a window]',
      controlNumber: '',
      titleSource: 'supplied',
      place: 'Colorado',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-in-window.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing in a window holding a hat. This photogrpah may be from Sammy\'s time in Denver at Colorado Women\'s College.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 59.7, y: 31.4, w: 17.1, h: 12.8 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-1',
      title: '[Sammy and Jean McKinstry holding jars]',
      controlNumber: 'd.1.13.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Sammy appears to be 4 or 5 years old here, which places the photograph between 1924 and 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-1-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-1-verso.jpg' },
      description: 'This photograph depicts Sammy and Jean McKinstry each holding jars. They are standing in the grass in a field with a fence in the background.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 36.1, y: 16.4, w: 16.1, h: 14.5 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 57.9, y: 29.4, w: 14.4, h: 12.4 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-felix-bridge',
      title: '[Sammy and Jean McKinstry at the Little Felix bridge]',
      controlNumber: 'd.1.13.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Sammy appears to be 4 or 5 years old here, which places the photograph between 1924 and 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-felix-bridge-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-felix-bridge-verso.jpg' },
      description: 'This photograph depicts Sammy and Jean McKinstry off the road near the Little Felix River bridge.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47.8, y: 42.4, w: 5.9, h: 8.8 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 39.2, y: 41.4, w: 5.8, h: 10.2 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-in-chair',
      title: '[Sammy and Jean McKinstry on a porch]',
      controlNumber: 'd.1.14.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Sammy appears to be 3 or 4 years old here, which places the photograph between 1923 and 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-in-chair-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-in-chair-verso.jpg' },
      description: 'This photograph depicts Sammy and Jean McKinstry on a porch. Jean is in a rocking chair holding an item in her hands.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 34.1, y: 28.6, w: 18.9, h: 12.5 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 37.2, y: 43, w: 15.5, h: 14.2 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-living-room',
      title: '[Sammy and Jean McKinstry in the living room of their Hagerman, New Mexico home]',
      controlNumber: 'd.1.6.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Sammy appears to be 3 or 4 years old here, which places the photograph between 1923 and 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-living-room-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-living-room-verso.jpg' },
      description: 'This photograph depicts Sammy and Jean McKinstry riding a tricycle around the living room of their parents\' home in Hagerman, New Mexico.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.8, y: 46.1, w: 5.2, h: 8.3 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47, y: 34.6, w: 6.4, h: 9.3 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-mildred-1',
      title: '[Sammy, Jean, and Mildred McKinstry standing next to a structure]',
      controlNumber: 'd.1.1.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1935-1936]',
        earliest: 1935,
        latest: 1936,
        basis: [
          'Sammy appears to be 15 or 16 years old here, which places the photograph between 1935 and 1936.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-mildred-1-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-mildred-1-verso.jpg' },
      description: 'This photograph depicts Sammy, Jean, and Mildred McKinstry standing next to a structure. Jean is wearing a hat.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 64.1, y: 24.9, w: 8.7, h: 9.4 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 51.6, y: 21.6, w: 10.7, h: 10.4 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 65.2, y: 34.9, w: 9.6, h: 8.8 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-other-children-1',
      title: '[Sammy McKinstry and other children with a goat]',
      controlNumber: 'd.1.15.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Sammy appears to be 4 or 5 years old here, which places the photograph between 1924 and 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-other-children-1-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-other-children-1-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing with four other children near a white goat.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 57.1, y: 34.7, w: 4.8, h: 8.7 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-others-goat',
      title: '[Sam and Sammy McKinstry among other children with a goat]',
      controlNumber: 'd.1.6.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Sammy appears to be 4 or 5 years old here, which places the photograph between 1924 and 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-jean-others-goat-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-jean-others-goat-verso.jpg' },
      description: 'This photograph depicts Sam McKinstry and his daughter, Sammy, standing with four other children near a white goat.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58.1, y: 13.2, w: 4.9, h: 7.7 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 55.6, y: 34.1, w: 5.1, h: 8.6 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-held-by-unknown-woman',
      title: '[Sammy McKinstry as an infant being held by unknown woman]',
      controlNumber: 'd.1.7.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920]',
        basis: [
          'Sammy appears to be only a few months old here. This photograph was certainly taken in 1920.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-mckinstry-sammy-in-hat-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-mckinstry-sammy-in-hat-verso.jpg' },
      description: 'This photograph depicts an unknown woman holding an infant Sammy McKinstry on a porch.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 51, y: 24.7, w: 8.6, h: 13.3 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-next-to-bush',
      title: '[Sammy McKinstry next to a bush]',
      controlNumber: 'd.1.14.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-next-to-bush-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-next-to-bush-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing next to a large bush. She is wearing a dress.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.3, y: 46.4, w: 4.3, h: 7.4 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-next-to-car',
      title: '[Sammy McKinstry in stroller next to a car]',
      controlNumber: 'd.1.11.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920-1921]',
        earliest: 1920,
        latest: 1921,
        basis: [
          'Sammy appears to be around one year of age here, plus or minus a few months. This places the photograph in 1920 or 1921.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-next-to-car-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-next-to-car-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry in a whicker stroller or chair on wheels. She is next a car tire in this photograph.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.7, y: 21.4, w: 14.4, h: 15 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-next-to-house',
      title: '[Sammy McKinstry standing next to a house]',
      controlNumber: 'd.1.10.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be between one and two years old here, which places the photograph between 1921 and 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-next-to-house-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-next-to-house-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing next to a house. She is wearing a hat, white shoes, and white leggings.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.5, y: 25.7, w: 8.2, h: 15.1 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-no-pants',
      title: '[Sammy McKinstry with no pants]',
      controlNumber: 'd.1.8.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920-1921]',
        earliest: 1920,
        latest: 1921,
        basis: [
          'Sammy appears to be around one year of age here, plus or minus a few months. This places the photograph in 1920 or 1921.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-no-pants-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-no-pants-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry with her mother Loveta standing next to a house. Sammy has no pants on.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 52.2, y: 7.1, w: 17.8, h: 15.7 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 41.8, y: 31.8, w: 13.8, h: 12.1 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-on-blanket',
      title: '[Sammy McKinstry as an infant on a blanket]',
      controlNumber: 'd.1.16.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1920]',
        basis: [
          'Sammy appears to be only a few months old here. This photograph was certainly taken in 1920.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-on-blanket-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-on-blanket-verso.jpg' },
      description: 'This photograph depicts an infant Sammy McKinstry sitting on a blanket outside.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.3, y: 23.2, w: 13, h: 18.2 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-on-stool',
      title: '[Sammy McKinstry sitting on a stool]',
      controlNumber: 'd.1.14.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here. This places the photograph in 1922 or 1923.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-on-stool-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-on-stool-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry sitting on a stool evaluating something in her hand. There is a potted plant on a table nearby. Both the table and stool are placed on a rug that is outside.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 60, y: 13.1, w: 7.8, h: 12.2 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-on-swing',
      title: '[Sammy McKinstry on a swing]',
      controlNumber: '',
      titleSource: 'supplied',
      place: 'Colorado',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-on-swing.jpg' },
      description: 'This photograph depicts Sammy McKinstry sitting on a swing. She is wearing a dark-colored hat. This photograph appears similar in production to other photos potentially from her time at Colorado Women\'s College.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.5, y: 37.4, w: 9.2, h: 7 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-play-cooking',
      title: '[Sammy McKinstry pretending to cook]',
      controlNumber: 'd.1.4.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be between one and two years old here, which places the photograph between 1921 and 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-play-cooking-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-play-cooking-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry using miniature cooking implements to pretend to cook. She is standing on the porch of a house. An unknown man casts a shadow on the right. This man\'s shoes match those of Austin Swann.',
      inscriptions: [
        {
          location: 'verso',
          medium: 'ink',
          text: 'I\'m making \n a sure enough \n pie. That is what \n I like to do. \n Sammy Nan.'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 45.4, y: 11.7, w: 9.9, h: 17.5 },
        },
        {
          person: 'swann-austin',  // an id in people.ts. Build throws if unknown.
          confidence: 'probable',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 68.7, y: 23.9, w: 8.3, h: 12.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-sara-beth-1',
      title: '[Sammy McKinstry and Sara Beth West looking a flooded area]',
      titleSource: 'supplied',
      controlNumber: 'd.1.3.1',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1923-1925]',
        earliest: 1923,
        latest: 1925,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 3 or 4 years old here.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-1-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-1-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West looking at a flooded area. A boat is in the distance.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 42, y: 41.5, w: 6.4, h: 9.8 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 50.3, y: 43.3, w: 5.7, h: 10.1 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-2',
      title: '[Sammy McKinstry and Sara Beth West standing on a porch hugging]',
      titleSource: 'supplied',
      controlNumber: 'd.1.5.1',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 3 or 4 years old here. This places the photograph in 1923 or 1924',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-west-2-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-west-2-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West hugging on a porch.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 22.7, y: 24.8, w: 16, h: 14.6 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 38.7, y: 18, w: 15.2, h: 15 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west-3',
      title: '[Sammy McKinstry and Sara Beth West standing on a porch hugging]',
      titleSource: 'supplied',
      controlNumber: 'd.1.8.3',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 2 or 3 years old here. This places the photograph in 1922 or 1923',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-west-3-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-west-3-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West kneeling next to a porch.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 35.3, y: 18.4, w: 9.3, h: 16.3 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 53.5, y: 18.7, w: 9, h: 17.1 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west-5',
      title: '[Sammy McKinstry and Sara Beth West peering at vegetation]',
      titleSource: 'supplied',
      controlNumber: 'd.1.12.4',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 2 or 3 years old here. This places the photograph in 1922 or 1923',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-west-5-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-west-5-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West evaluting some vegetation on the ground.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 11.5, y: 32.6, w: 15.9, h: 15.2 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 47.5, y: 21.3, w: 18.3, h: 15.9 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west-6',
      title: '[Sammy McKinstry and Sara Beth West standing next to house]',
      titleSource: 'supplied',
      controlNumber: 'd.1.16.2',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 2 or 3 years old here. This places the photograph in 1922 or 1923',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-west-6-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-west-6-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West waving at the camera while standing next to a house.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 27, y: 32.8, w: 14.2, h: 12.1 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 51.3, y: 29.4, w: 13.2, h: 12.5 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west-unknown-girl',
      title: '[Sammy McKinstry and Sara Beth West sitting on a wagon]',
      titleSource: 'supplied',
      controlNumber: 'd.1.8.2',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1920]',
        basis: [
          'There are no details about the date of this photograph, but Sammy appears to be around 6 months old here, but she is certainly less than a year old. This places the photograph solidly in 1920.',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-west-unknown-girl-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-west-unknown-girl-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West opening a box of some sort. An unknown older girl is on the left.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 40.1, y: 38, w: 7.8, h: 12.5 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 52.6, y: 30.6, w: 8.8, h: 14.8 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west-with-deer',
      title: '[Sammy McKinstry and Sara Beth West standing next to a deer]',
      titleSource: 'supplied',
      controlNumber: 'd.1.17.4',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 4 or 5 years old here. This places the photograph in 1924 or 1925',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-sara-beth-west-with-deer-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-sara-beth-west-with-deer-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry and her cousin Sara Beth West standing next to a deer that is wearing a collar.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 24.9, y: 33.6, w: 7.5, h: 6.5 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 34.5, y: 32.6, w: 7.5, h: 6.7 },
        },
      ]
    },
    {
      slug: 'mckinstry-sammy-standing-outside',
      title: '[Sammy McKinstry in dress next to house]',
      titleSource: 'supplied',
      controlNumber: 'd.1.4.1',
      format: 'snapshot',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'There are no details about the date of this photo, but Sammy appears to be 17 or 18 years old here. This places the photograph in 1937 or 1938',
        ],
        confidence: 'probable',
      },
      recto: { file: 'd-folder/mckinstry-sammy-standing-outside-recto.jpg', },
      verso: { file: 'd-folder/mckinstry-sammy-standing-outside-verso.jpg' },
      description:
        'This photograph depicts Sammy McKinstry standing next to a house in a spotted dress.',
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          // Omit to inherit identificationBasis. If neither exists, the
          // build throws - a name with no grounds is the one thing this
          // schema will not store.
          basis: 'Known identity.',
          region: { face: 'recto', x: 48.8, y: 36.4, w: 10.3, h: 10 },
        },
        
      ]
    },
    {
      slug: 'mckinstry-sammy-swing',
      title: '[Sammy McKinstry swinging]',
      controlNumber: 'd.1.4.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921-1922]',
        earliest: 1921,
        latest: 1922,
        basis: [
          'Sammy appears to be between one and two years old here, which places the photograph between 1921 and 1922.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-swing-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-swing-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry swinging on a swing.',
      inscriptions: [
      
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 22.7, y: 36.1, w: 15.2, h: 14 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-unknown-woman-2',
      title: '[Sammy McKinstry hugging an unknown woman]',
      controlNumber: 'd.1.9.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be between 2 and 3 years old here, which places the photograph between 1922 and 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-unknown-woman-2-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-unknown-woman-2-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry hugging an unknown woman.',
      inscriptions: [
      
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 52.7, y: 27.4, w: 6.2, h: 10.5 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-unknown-woman',
      title: '[Sammy McKinstry standing next to an unknown woman]',
      controlNumber: 'd.1.5.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be between 2 and 3 years old here, which places the photograph between 1922 and 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-unknown-woman-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-unknown-woman-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry standing next to an unknown woman.',
      inscriptions: [
      
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.8, y: 40.1, w: 6.3, h: 11.2 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-with-doll',
      title: '[Sammy McKinstry looking at a doll on a stool]',
      controlNumber: 'd.1.11.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here. This places the photograph in 1922 or 1923.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-with-doll-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-with-doll-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry looking up a doll perched on a stool.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58, y: 30.2, w: 7, h: 12.2 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-with-other-girl',
      title: '[Sammy McKinstry looking at a doll on a stool]',
      controlNumber: 'd.1.12.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922-1923]',
        earliest: 1922,
        latest: 1923,
        basis: [
          'Sammy appears to be 2 or 3 years old here. This places the photograph in 1922 or 1923.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-with-other-girl-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-with-other-girl-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry next to a fence with another unidentified child.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53, y: 21.4, w: 7.4, h: 14.2 },
        },
    
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-with-sign',
      title: '[Sammy McKinstry while holding a sign that says "Open, Come In"]',
      controlNumber: '',
      titleSource: 'supplied',
      place: 'Colorado',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-with-sign.jpg' },
      description: 'This photograph depicts Sammy McKinstry holding a sign that says "Open, Come In." This photogrpah may be from Sammy\'s time in Denver at Colorado Women\'s College.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 67.1, y: 30.6, w: 11.6, h: 8.3 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-with-two-boys',
      title: '[Sammy McKinstry laying on ground with two boys]',
      controlNumber: 'd.1.17.3',
      titleSource: 'supplied',
      place: 'Texas',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Sammy appears to be 4 or 5 years old here. This places the photograph in 1924 or 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-with-two-boys-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-with-two-boys-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry laying in the grass next to two boys. She is wearing the same attire as she was wearing when at the Alamo (see related image).',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.2, y: 50.1, w: 3.4, h: 7.4 },
        },
    
      ],
      related: [
        {
          slug : 'mckinstry-sammy-alamo',
          relation: ''
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-with-two-friends',
      title: '[Sammy McKinstry laying on the ground with two friends]',
      controlNumber: 'd.1.1.1',
      titleSource: 'supplied',
      place: 'Colorado',
      date: {
        display: '1937',
        basis: [
          'The verso identifies a date of November 3, 1937 for the printing of this photograph.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-sammy-with-two-friends-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-sammy-with-two-friends-verso.jpg' },
      description: 'This photograph depicts Sammy McKinstry laying on the ground with two friends. This photogrpah may be from Sammy\'s time in Denver at Colorado Women\'s College. The stamp on the verso suggests it was taken or produced in Denver, Colorado.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.8, y: 20.3, w: 6.1, h: 10.8 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstrys-next-to-cabin',
      title: '[Group of McKinstrys and Swanns next to a cabin]',
      controlNumber: 'd.1.18.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1926]',
        earliest: 1924,
        latest: 1926,
        basis: [
          'Sammy McKinstry appears to be between 4 and 6 years old in this photograph. This places it in 1924, 1925, or 1926.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstrys-next-to-cabin-recto.jpg' },
      verso: { file: 'd-folder/mckinstrys-next-to-cabin-verso.jpg' },
      description: 'This photograph depicts various members of the Swann and McKinstry families standing outside a cabin.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'swann-austin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.3, y: 38.4, w: 2.3, h: 4.3 },
        },
        {
          person: 'mckinstry-james-daubin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 32.9, y: 39.2, w: 2.6, h: 4.4 },
        },
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 69, y: 39.4, w: 2.4, h: 4.5 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 57.8, y: 40.7, w: 2, h: 4 },
        },
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 49.3, y: 40.7, w: 2, h: 3.7 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.4, y: 47.4, w: 2.3, h: 4 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47.6, y: 40.8, w: 2, h: 2.8 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-three-women-man-in-boat',
      title: '[Three women and man hunting from a boat]',
      controlNumber: 'd.1.12.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1926]',
        earliest: 1924,
        latest: 1926,
        basis: [
          'This may have been taken around the time of other flood photographs that were from this time period.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mckinstry-three-women-man-in-boat-recto.jpg' },
      verso: { file: 'd-folder/mckinstry-three-women-man-in-boat-verso.jpg' },
      description: 'This photograph depicts four people in a boat. None of the individuals are identifiable, but each one appears to be holding a firearm.',
      inscriptions: [

      ],
      depicts: [
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mother-stallings',
      title: '[Mrs. Stallings, house mother]',
      controlNumber: 'd.1.2.4',
      titleSource: 'supplied',
      place: 'Colorado',
      date: {
        display: '1937',
        basis: [
          'The verso identifies a November 8, 1937 date of production.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/mother-stallings-recto.jpg' },
      verso: { file: 'd-folder/mother-stallings-verso.jpg' },
      description: 'This photograph depicts the dormitory house mother at Colorado Women\'s College. Her name is listed as Mrs. Stallings.',
      inscriptions: [
        {
          location: 'verso',
          medium: 'ink',
          text: 'This is Mother \n Stallings, the \n house mother.'
        }
      ],
      depicts: [
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'swann-austin-funeral-grave-1',
      title: 'Papa Swann\'s funeral',
      controlNumber: 'd.1.20.1',
      titleSource: 'inscribed',
      place: 'Jacobia, Texas',
      date: {
        display: '1931',
        basis: [
          'Austin Swann died in 1931, so a 1931 date is certain.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/swann-austin-funeral-grave-1-recto.jpg' },
      verso: { file: 'd-folder/swann-austin-funeral-grave-1-verso.jpg' },
      description: 'This photograph depicts the grave of Austin Swann at the cemetery in Jacobia, Texas. ',
      inscriptions: [
        {
          location: 'verso',   // 'recto' | 'verso' | 'mount' | 'sleeve'
          medium: 'ink',       // 'pencil' | 'ink' | 'ballpoint' | 'printed' | 'stamped' | 'other'
          // Transcribe AS WRITTEN, spelling included. \n for line breaks.
          text: 'Papa Swann\'s funeral.',
        },
      ],
      depicts: [
        {
          person: 'swann-austin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Identified on photogoraph',
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'unknown-nurse',
      title: '[Unknown nurse entering fence]',
      controlNumber: 'd.1.14.1',
      titleSource: 'supplied',
      place: 'Jacobia, Texas',
      date: {
        display: '[1920-1922]',
        earliest: 1920,
        latest: 1922,
        basis: [
          'This estimate is purely an estimate',
        ],
        confidence: 'possible',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/unknown-nurse-recto.jpg' },
      verso: { file: 'd-folder/unknown-nurse-verso.jpg' },
      description: 'This photograph depicts an unknown woman in the garb of a nurse about to enter through a gate. A car is in the background.',
      inscriptions: [
       
      ],
      depicts: [
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'west-sara-beth-1',
      title: '[Sara Beth West in a dress outside a house]',
      controlNumber: 'd.1.2.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sara Beth appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938. This photograph was taken at the same time as another with Sammy in a dress.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/west-sara-beth-1-recto.jpg' },
      verso: { file: 'd-folder/west-sara-beth-1-verso.jpg' },
      description: 'This photograph depicts Sara Beth West in a dress sitting outside a house.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 45.4, y: 33.6, w: 6, h: 8.4 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'west-sara-beth-2',
      title: '[Sara Beth West in a dress outside a house]',
      controlNumber: 'd.1.13.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sara Beth appears to be 17 or 18 years old here, which places the photograph between 1937 and 1938. This photograph was taken at the same time as another with Sammy in a dress.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'd-folder/west-sara-beth-2-recto.jpg' },
      verso: { file: 'd-folder/west-sara-beth-2-verso.jpg' },
      description: 'This photograph depicts Sara Beth West in a dress standing next to a tree.',
      inscriptions: [

      ],
      depicts: [
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 46.6, y: 37.1, w: 13.5, h: 14.3 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-1941-class',
      title: '[Hagerman High School class of 1941]',
      controlNumber: 'f.1.11',
      titleSource: 'supplied',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1941',
        basis: [
          'This photograph is assigned a 1941 date based on the fact that it is the 1941 graduating class of Hagerman High School.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-1941-class-recto.jpg' },
      verso: { file: 'mckinstry-jean-1941-class-verso.jpg' },
      description: 'This photograph depicts the 1941 graduating class of Hagerman High School. Jean McKinstry\'s picture is the first photograph in the top row.',
      inscriptions: [
        {
          location: 'verso',
          medium: 'pencil',
          text: 'Jean McKinstry'
        },
        {
          location: 'verso',
          medium: 'ink',
          text: 'Hagerman, N.M.'
        }
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 8.8, y: 6.1, w: 15, h: 14.6 },
        },
        
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-frank-lajdziak',
      title: '[Jean McKinstry and Frank Lajdziak dancing]',
      controlNumber: 'f.1.14',
      titleSource: 'supplied',
      place: 'Roswell, New Mexico',
      date: {
        display: '1943',
        basis: [
          'A date of 1943 is assigned on the verso. Nothing here objects to it. This website\'s creator has a postcard sent from Frank Lajdziak to Jean McKinstry in 1943, so this date is consistent with that.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-frank-lajdziak-recto.jpg' },
      verso: { file: 'mckinstry-jean-frank-lajdziak-verso.jpg' },
      description: 'This photograph depicts Jean McKisntry (left) and Frank Lajdziak (right) dancing together at some type of social event.',
      inscriptions: [
        {
          location: 'verso',
          medium: 'ink',
          text: '1943'
        },
        {
          location: 'verso',
          medium: 'ink',
          text: 'Jean McKinstry and Frank.'
        }
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 21, y: 17.2, w: 13.4, h: 15.9 },
        },
        {
          as: 'Frank Lajdziak',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 43.9, y: 15.8, w: 13.3, h: 13.3 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-mack',
      title: '[Sam McKinstry holding his grandson, Mack]',
      controlNumber: 'e.1.18',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '1945',
        basis: [
          'A 1945 date is presumed based on the age of Mack.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sam-mack-recto.jpg' },
      description: 'This photograph depicts Sam McKinstry holding his grandson, Mack. They are next to a car.',
      inscriptions: [
        
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 33.8, y: 23.7, w: 13.7, h: 12.3 },
        },
        {
          as: 'Mack Allison',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 42.8, y: 30.3, w: 11.5, h: 9.3 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-school-board-newspaper',
      title: '[Sam McKinstry re-elected to school board]',
      controlNumber: 'e.1.15',
      titleSource: 'supplied',
      place: 'Hagerman, New Mexico',
      date: {
        display: '1941',
        basis: [
          'This newspaper is from February 18, 1941',
        ],
        confidence: 'certain',
      },
      format: 'newspaper',
      recto: { file: 'mckinstry-sam-school-board-newspaper.jpg' },
      description: 'This 1941 newspaper article mentions the re-election of Sam McKinstry to the Hagerman Board of Education',
      inscriptions: [
        
      ],
      depicts: [
        
      ],
      mentions: [
        {person: 'mckinstry-samuel-small', basis: 'mentioned in text', confidence: 'certain'}
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-4H-newspaper',
      title: '[Sears Roebuck Buys Five 4-H Calves]',
      controlNumber: 'e.1.21',
      titleSource: 'supplied',
      place: 'Roswell, New Mexico',
      date: {
        display: '[1938]',
        basis: [
          'It is presumed this is from 1938.',
        ],
        confidence: 'probable',
      },
      format: 'newspaper',
      recto: { file: 'mckinstry-jean-4H-newspaper.jpg' },
      description: 'This newspaper matches a photograph of Jean supposedly taken from 1938 when she participated in 4-H around this time.',
      related: [
        { slug: 'mckinstry-jean-4H-calf', relation: 'Likely from same show'}
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 57.2, y: 32.1, w: 6.6, h: 7.9 },
        },
      ],
      mentions: [
        {person: 'allison-veta-jean-mckinstry', basis: 'mentioned in text', confidence: 'certain'}
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-junior-valentine-1',
      title: '[Valentine\'s Day card from Jean McKinstry to Wiley Grizzle, Jr.]',
      controlNumber: 'h.1.1',
      titleSource: 'supplied',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1930-1935]',
        basis: [
          'This date is assumed',
        ],
        confidence: 'probable',
      },
      format: 'letter',
      recto: { file: 'mckinstry-jean-junior-valentine-1-recto.jpg' },
      verso: { file: 'mckinstry-jean-junior-valentine-1-verso.jpg'},
      description: 'An undated Valentine\'s Day card from Jean McKinstry to Wiley Grizzle, Jr.',
      related: [

      ],
      inscriptions: [ 
      ],
      depicts: [
        
      ],
      mentions: [
        {person: 'allison-veta-jean-mckinstry', basis: 'mentioned in text', confidence: 'certain'},
        {person: 'grizzle-wiley-jr', basis: 'mentioned in text', confidence: 'certain'}
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-junior-valentine-2',
      title: '[Valentine\'s Day card from Jean McKinstry to Wiley Grizzle, Jr.]',
      controlNumber: 'h.1.16.2',
      titleSource: 'supplied',
      place: 'Hagerman, New Mexico',
      date: {
        display: '[1930-1935]',
        basis: [
          'This date is assumed',
        ],
        confidence: 'probable',
      },
      format: 'letter',
      recto: { file: 'mckinstry-jean-junior-valentine-2-recto.jpg' },
      verso: { file: 'mckinstry-jean-junior-valentine-2-verso.jpg'},
      description: 'An undated Valentine\'s Day card from Jean McKinstry to Wiley Grizzle, Jr.',
      related: [
        
      ],
      inscriptions: [ 
      ],
      depicts: [
        
      ],
      mentions: [
        {person: 'allison-veta-jean-mckinstry', basis: 'mentioned in text', confidence: 'certain'},
        {person: 'grizzle-wiley-jr', basis: 'mentioned in text', confidence: 'certain'}
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-car-on-bridge',
      title: '[Car on bridge]',
      controlNumber: 'I.1.2.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Assuming the children in this photograph are Sammy and Jean McKinstry, Jean appears to be one or two years old, which places this in 1923 or 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-car-on-bridge-recto.jpg' },
      verso: { file: 'mckinstry-car-on-bridge-verso.jpg'},
      description: 'This photograph depicts a car on the bridge with a woman standing outside the car with a child and a woman sitting in the car with a child. It is presumed the children depicted here are Sammy and Jean McKinstry. The other women can not be positively identified.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'probable',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47.3, y: 51.5, w: 4.4, h: 3.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'probable',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 73.7, y: 44.9, w: 3.4, h: 2.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-dress-tree',
      title: '[Jean McKinstry wearing a dress in front of a tree]',
      controlNumber: 'I.1.2.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1936-1938]',
        earliest: 1936,
        latest: 1938,
        basis: [
          'Jean appears to be 14 to 16 years old here.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-dress-tree-recto.jpg' },
      verso: { file: 'mckinstry-jean-dress-tree-verso.jpg'},
      description: 'This photograph depicts Jean McKinstry wearing a dress standing in front of a tree.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.7, y: 17.3, w: 11.3, h: 12.7 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-doll-car',
      title: '[Jean McKinstry with a doll by a car]',
      controlNumber: 'I.1.3.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1924-1925]',
        earliest: 1924,
        latest: 1925,
        basis: [
          'Jean appears to be 2 or 3 years old here, which places the photograph in 1924 or 1925.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-doll-car-recto.jpg' },
      verso: { file: 'mckinstry-jean-doll-car-verso.jpg'},
      description: 'This photograph depicts Jean McKinstry as a child kneeling with a doll near a car.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 43.4, y: 30.2, w: 19.3, h: 16.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-sara-beth-west-dresses',
      title: '[Sammy McKinstry and Sara Beth West in dresses standing near a tree]',
      controlNumber: 'I.1.3.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1936-1938]',
        earliest: 1936,
        latest: 1938,
        basis: [
          'Sammy appears to be 16 to 18 here, which places this photograph from 1936 to 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-sara-beth-west-dresses-recto.jpg' },
      verso: { file: 'mckinstry-sammy-sara-beth-west-dresses-verso.jpg'},
      description: 'This photograph depicts Sammy McKinstry and her cousin Sara Beth West standing near a tree with both wearing dresses.',
      related: [
      ],
      inscriptions: [ 
        {
          location: 'verso',
          medium: 'pencil',
          text: 'Sammy\nSara Beth'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.6, y: 24.3, w: 8.9, h: 9 },
        },
        {
          person: 'wakeman-sara-beth-west',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 37.6, y: 24.3, w: 12.2, h: 9.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-mildred-peggy-sitting',
      title: '[Sammy, Jean, Mildred, and Peggy McKinstry sitting near a bush]',
      controlNumber: 'I.1.3.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1932-1934]',
        earliest: 1932,
        latest: 1934,
        basis: [
          'Mildred appears to be 5 to 7 years old here, which places this photograph between 1932 and 1934.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-jean-mildred-peggy-sitting-recto.jpg' },
      verso: { file: 'mckinstry-sammy-jean-mildred-peggy-sitting-verso.jpg'},
      description: 'This photograph depicts Sammy, Jean, Mildred, and Peggy McKinstry sitting on the ground near a bush in front of a structure.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.7, y: 23.1, w: 9.9, h: 15.3 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 64.6, y: 23.3, w: 9.8, h: 16.7 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 28.4, y: 30.6, w: 7.1, h: 13.3 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 39.8, y: 29.9, w: 9.1, h: 14.7 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-cork-andrews',
      title: '[Sammy McKinstry with high school friends Cork Andrews and Dub Hardin]',
      controlNumber: 'I.1.4.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937]',
        earliest: 1937,
        latest: 1937,
        basis: [
          'This picture matches a photograph of Sammy\'s senior year classmates. This would have been taken in 1937.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-cork-andrews-recto.jpg' },
      verso: { file: 'mckinstry-sammy-cork-andrews-verso.jpg'},
      description: 'This photograph depicts Sammy McKinstry with friends Cork Andrews and Dub Hardin. They are in a forested area.',
      related: [
      ],
      inscriptions: [ 
        {
          location: 'verso',
          medium: 'ink',
          text: 'Dub Hardin\nSammy\n+\nCork Andrews'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 49.5, y: 43.1, w: 12, h: 9.8 },
        },
        {
          as: 'Cork Andrews',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 28.9, y: 39.6, w: 13.2, h: 10.8 },
        },
        {
          as: 'Dub Hardin',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 39.3, y: 39.6, w: 11.5, h: 8.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-in-costumes',
      title: '[Sammy and Jean McKinstry in costumes]',
      controlNumber: 'I.1.4.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1926-1928]',
        earliest: 1926,
        latest: 1928,
        basis: [
          'Jean appears to be between 4 and 6 years old here, which places it between 1926 and 1928.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-jean-in-costumes-recto.jpg' },
      verso: { file: 'mckinstry-sammy-jean-in-costumes-verso.jpg'},
      description: 'This photograph depicts Sammy and Jean McKinstry wearing costumes.',
      related: [
      ],
      inscriptions: [ 
        {
          location: 'verso',
          medium: 'ink',
          text: 'My master creation\n Jean Allison'
        }
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 54.2, y: 26, w: 14, h: 12.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 26.5, y: 32, w: 13.8, h: 13.1 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-sammy-near-porch',
      title: '[Sam McKinstry holding Sammy near a porch]',
      controlNumber: 'I.1.4.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1921]',
        earliest: 1921,
        latest: 1921,
        basis: [
          'Sammy appears to be one year old here.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sam-sammy-near-porch-recto.jpg' },
      verso: { file: 'mckinstry-sam-sammy-near-porch-verso.jpg'},
      description: 'This photograph depicts Sam McKinstry holding his daughter, Sammy, near the porch of a house.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 24.1, y: 21.7, w: 10.9, h: 9.5 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 32.1, y: 14, w: 10, h: 8.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-sammy-jean-in-field',
      title: '[Loveta McKinstry with her two daughters, Sammy and Jean, in a field]',
      controlNumber: 'I.1.4.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923-1924]',
        earliest: 1923,
        latest: 1924,
        basis: [
          'Jean appears to be between one and two years old here, which places this photo in 1923 or 1924.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-loveta-sammy-jean-in-field-recto.jpg' },
      verso: { file: 'mckinstry-loveta-sammy-jean-in-field-verso.jpg'},
      description: 'This photograph depicts Loveta McKinstry kneeling in a field with her two daughers, Sammy and Jean. A structure and a windmill are in the background.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.4, y: 40.6, w: 6.2, h: 5.5 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58.5, y: 42.1, w: 7.2, h: 5.7 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 48.8, y: 40.9, w: 6.2, h: 5.2 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-dress-lamb',
      title: '[Jean McKinstry wearing a dress and hat with a lamb]',
      controlNumber: 'I.1.5.1',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1936-1938]',
        earliest: 1936,
        latest: 1938,
        basis: [
          'Jean appears to be 14 to 16 years old here.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-dress-lamb-recto.jpg' },
      verso: { file: 'mckinstry-jean-dress-lamb-verso.jpg'},
      description: 'This photograph depicts Jean McKinstry wearing a dress and a hat. There are two lambs visible on the ground.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 36.3, y: 17.6, w: 12.9, h: 12.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-sammy-with-steer',
      title: '[Sam McKinstry with Sammy in a field with a steer]',
      controlNumber: 'I.1.5.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1922]',
        earliest: 1922,
        latest: 1922,
        basis: [
          'Sammy appears to be about two years old here.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sam-sammy-with-steer-recto.jpg' },
      verso: { file: 'mckinstry-sam-sammy-with-steer-verso.jpg'},
      description: 'This photograph depicts Sam McKinstry with his daughter, Sammy, in a field with a steer behind a fence. They appear to be feeding the steer.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 44.8, y: 29.1, w: 3.6, h: 7.1 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 50, y: 47.7, w: 3.9, h: 6.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-dress-bicycle',
      title: '[Jean McKinstry wearing a polka dot dress pushing a bicycle]',
      controlNumber: 'I.1.5.3',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1936-1938]',
        earliest: 1936,
        latest: 1938,
        basis: [
          'Jean appears to be 14 to 16 years old here.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-dress-bicycle-recto.jpg' },
      verso: { file: 'mckinstry-jean-dress-bicycle-verso.jpg'},
      description: 'This photograph depicts Jean McKinstry wearing a polka dot dress while pushing a bicycle.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 45.8, y: 18.1, w: 11.5, h: 11.5 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-jean-sammy-porch',
      title: '[Loveta, Sammy, and Jean McKinstry on the porch]',
      controlNumber: 'I.1.5.4',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1923]',
        earliest: 1923,
        latest: 1923,
        basis: [
          'Jean appears to be less than six months old here, but more than 2 months old. This places the photograph in 1923.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-loveta-jean-sammy-porch-recto.jpg' },
      verso: { file: 'mckinstry-loveta-jean-sammy-porch-verso.jpg'},
      description: 'This photograph depicts Loveta McKinstry holding her daughter Jean while sitting on the porch. Sammy is visible to the right.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 48.7, y: 32.6, w: 9.2, h: 9 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 67, y: 44.5, w: 9.9, h: 9 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.2, y: 34.9, w: 10.5, h: 9.3 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-dress-fence',
      title: '[Sammy McKinstry standing next to a tree and fence]',
      controlNumber: 'I.1.6.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1937-1938]',
        earliest: 1937,
        latest: 1938,
        basis: [
          'Sammy appears to be 17 or 18 here, which places this photograph in 1937 or 1938.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-dress-fence-recto.jpg' },
      verso: { file: 'mckinstry-sammy-dress-fence-verso.jpg'},
      description: 'This is a photograph of Sammy McKinstry standing next to an evergreen tree and a fence.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 40.2, y: 10.8, w: 13.3, h: 13.4 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-mildred-lena-hendrix-1',
      title: '[Sammy, Jean, and Mildred McKinstry and Lena Hendrix sitting on the fence]',
      controlNumber: 'I.1.6.4',
      titleSource: 'supplied',
      place: 'Jacobia, Texas',
      date: {
        display: '[1931-1932]',
        earliest: 1931,
        latest: 1932,
        basis: [
          'Mildred appears to be 3 or 4 years old here, which places this photograph in 1931 or 1932.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-jean-mildred-lena-hendrix-1-recto.jpg' },
      verso: { file: 'mckinstry-sammy-jean-mildred-lena-hendrix-1-verso.jpg'},
      description: 'This photograph depicts Sammy, Jean, and Mildred McKinstry sitting on the fence. Lena Hendrix is the girl on the left.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 60.8, y: 27.9, w: 8.6, h: 7.6 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47, y: 31.9, w: 9.3, h: 7.9 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 38.4, y: 35.2, w: 7.5, h: 6.5 },
        },
        {
          as: 'Lena Hendrix',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 28.3, y: 30.9, w: 7.8, h: 6.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-mildred-lena-hendrix-2',
      title: '[Loveta, Minnie, Sammy, Jean, Peggy, and Mildred McKinstry and Lena Hendrix]',
      controlNumber: 'I.1.8.2',
      titleSource: 'supplied',
      place: 'Jacobia, Texas',
      date: {
        display: '[1931-1932]',
        earliest: 1931,
        latest: 1932,
        basis: [
          'Mildred appears to be 3 or 4 years old here, which places this photograph in 1931 or 1932.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-jean-mildred-lena-hendrix-2-recto.jpg' },
      verso: { file: 'mckinstry-sammy-jean-mildred-lena-hendrix-2-verso.jpg'},
      description: 'This photograph depicts Loveta, Minnie, Sammy, Jean, Peggy, and Mildred McKinstry and Lena Hendrix.',
      related: [
      ],
      inscriptions: [ 
        {
          location: 'verso',
          medium: 'ink',
          text: 'The strange girl is Lena\nHendrix - Lawrence Hendrix\'s girl'      
        }
      ],
      depicts: [
        {
          person: 'mckinstry-minnie-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 46.9, y: 38.1, w: 5.6, h: 10.4 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 37.1, y: 39.2, w: 5, h: 11.8 },
        },
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 24.5, y: 57.7, w: 4, h: 9.2 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 26.7, y: 63.2, w: 5.6, h: 10.6 },
        },
        {
          person: 'smith-peggy-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 43.9, y: 63.8, w: 4.9, h: 10.6 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 36.2, y: 67.4, w: 6.2, h: 10.4 },
        },
        {
          as: 'Lena Hendrix',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 10.7, y: 52.1, w: 5.6, h: 12.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sammy-jean-goat-buggy',
      title: '[Sammy and Jean McKinstry in a goat-pulled buggy]',
      controlNumber: 'I.1.7.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1925-1926]',
        earliest: 1925,
        latest: 1926,
        basis: [
          'Jean appears to be 3 to 4 years old here, which places this photograph in 1925 or 1926.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sammy-jean-goat-buggy-recto.jpg' },
      verso: { file: 'mckinstry-sammy-jean-goat-buggy-verso.jpg'},
      description: 'This photograph depicts Sammy and Jean McKinstry in a goat-pulled buggy likely near the home of their parents.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-sammy-nan-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 35.8, y: 34, w: 5.2, h: 8.5 },
        },
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 31.5, y: 39.8, w: 4.3, h: 6.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-sam-loveta-by-car',
      title: '[Sam and Loveta McKinstry posing next to a car]',
      controlNumber: 'I.1.18.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1935-1940]',
        earliest: 1935,
        latest: 1940,
        basis: [
          'There is no date on this photograph, but a 1935 to 1940 date seems appropriate.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-sam-loveta-by-car-recto.jpg' },
      verso: { file: 'mckinstry-sam-loveta-by-car-verso.jpg'},
      description: 'This photograph depicts Sam and Loveta McKinstry posing next to a car.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-samuel-small',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 58.1, y: 12.7, w: 13.8, h: 13.3 },
        },
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 39.4, y: 18.4, w: 13.4, h: 13.6 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-roswell-air-base',
      title: '[Jean McKinstry, circa 1942]',
      controlNumber: 'I.1.20.2',
      titleSource: 'supplied',
      place: 'New Mexico',
      date: {
        display: '[1942]',
        earliest: 1942,
        latest: 1942,
        basis: [
          'Text on the verso applies a 1942 date. Nothing objects to that.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-roswell-air-base-recto.jpg' },
      verso: { file: 'mckinstry-jean-roswell-air-base-verso.jpg'},
      description: 'This photograph depicts Jean McKinstry around the age of 20. The verso notes that she was employed at the Roswell Air Base at this time.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 34.2, y: 29, w: 14.8, h: 13.9 },
        },
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'cumpsten-bob-loveta-1979',
      title: '[Loveta and Bob Cumpsten wedding, 1979]',
      controlNumber: 'J.1.18.3',
      titleSource: 'supplied',
      place: 'Muleshoe, Texas',
      date: {
        display: '1979',
        earliest: 1979,
        latest: 1979,
        basis: [
          'Bob and Loveta got married in 1979.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'cumpsten-bob-loveta-1979-recto.jpg' },
      verso: { file: 'cumpsten-bob-loveta-1979-verso.jpg'},
      description: 'This photograph depicts Loveta Cumpsten and Bob Cumpsten at their wedding in 1979.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 53.6, y: 23.8, w: 11.5, h: 10.9 },
        },
        {
          as: 'Bob Cumpsten',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 41.7, y: 13.8, w: 12.7, h: 11.9 },
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'cumpsten-loveta-wedding-portrait',
      title: '[Loveta and Bob Cumpsten wedding, 1979]',
      controlNumber: 'J.1.27.2',
      titleSource: 'supplied',
      place: 'Muleshoe, Texas',
      date: {
        display: '1979',
        earliest: 1979,
        latest: 1979,
        basis: [
          'Bob and Loveta got married in 1979.',
        ],
        confidence: 'certain',
      },
      format: 'snapshot',
      recto: { file: 'cumpsten-loveta-wedding-portrait-recto.jpg' },
      verso: { file: 'cumpsten-loveta-wedding-portrait-verso.jpg'},
      description: 'This photograph depicts Loveta Cumpsten at her wedding to Bob Cumpsten in 1979.',
      related: [
      ],
      inscriptions: [ 
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 28.8, y: 20.5, w: 29.4, h: 24.2 },
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-jean-baseball-roswell',
      title: '[Jean McKinstry playing baseball at the Roswell Air Base]',
      controlNumber: 'J.1.15.1',
      titleSource: 'supplied',
      place: 'Roswell, New Mexico',
      date: {
        display: '[1942-1943]',
        earliest: 1942,
        latest: 1943,
        basis: [
          'The verso says Jean was 20 years old in this photo. That would place this photoraph in 1942 or 1943',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-jean-baseball-roswell-recto.jpg' },
      verso: { file: 'mckinstry-jean-baseball-roswell-verso.jpg'},
      description: 'This photograph depicts Jean McKinstry playing baseball in Roswell.',
      related: [
      ],
      inscriptions: [
        {
          location: 'verso',
          medium: 'ink', 
          text: 'Jean McKinstry\nAge 20\nat Roswell\nAir Base'
        }
      ],
      depicts: [
        {
          person: 'allison-veta-jean-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 42.8, y: 46.3, w: 9.8, h: 7.1 },
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-loveta-piano-teacher-portrait',
      title: '[Portrait of Loveta McKinstry, undated]',
      controlNumber: 'J.1.29.1',
      titleSource: 'supplied',
      place: 'Muleshoe, Texas',
      date: {
        display: '[1950-1960]',
        earliest: 1950,
        latest: 1960,
        basis: [
          'There is no date on this photograph, but a 1950 to 1960 date is likely.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'mckinstry-loveta-piano-teacher-portrait-recto.jpg' },
      verso: { file: 'mckinstry-loveta-piano-teacher-portrait-verso.jpg'},
      description: 'This photograph depicts Loveta McKinstry.',
      related: [
      ],
      inscriptions: [
      ],
      depicts: [
        {
          person: 'mckinstry-loveta-swann',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 26.4, y: 16.5, w: 54.2, h: 44.7 },
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'osborn-kenneth-mildred-portrait',
      title: '[Portrait of Kenneth and Mildred Osborn, undated]',
      controlNumber: 'J.1.19.3',
      titleSource: 'supplied',
      place: 'unknown location',
      date: {
        display: '[1990-1994]',
        earliest: 1990,
        latest: 1994,
        basis: [
          'There is no date on this photograph, but a 1990 to 1994 date is likely.',
        ],
        confidence: 'probable',
      },
      format: 'snapshot',
      recto: { file: 'osborn-kenneth-mildred-portrait-recto.jpg' },
      verso: { file: 'osborn-kenneth-mildred-portrait-verso.jpg'},
      description: 'This photograph depicts Kenneth and Mildred Osborn.',
      related: [
      ],
      inscriptions: [
      ],
      depicts: [
        {
          person: 'osborn-kenneth',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 47.4, y: 13.4, w: 23.3, h: 21 },
        },
        {
          person: 'osborn-mildred-adeline-mckinstry',  // an id in people.ts. Build throws if unknown.
          confidence: 'certain',  // REQUIRED on every depiction
          basis: 'Known identity',
          region: { face: 'recto', x: 25.6, y: 12.7, w: 24.2, h: 21.7 },
        }
      ],
      rights: {
        status: 'public-domain',
        note: 'Photographer unidentified; unpublished.',
      },
    },
    {
      slug: 'mckinstry-album',
      title: '[Album of McKinstry photographs]',
      titleSource: 'supplied',
      format: 'bound photograph album',
      dimensions: '20 x 30 cm',
      // TODO: Midway where? County and state, as specific as the volume allows.
      place: 'Hagerman, New Mexico',
      date: {
        // TODO: the dates of the first and last entries, e.g. '1884-1889'.
        display: '[1920-1940]',
        earliest: 1920,
        latest: 1940,
        basis: [
          // TODO: e.g. 'First entry dated March 12, 1884; last dated ...'
          'Dates of the entries.',
        ],
        confidence: 'certain',
      },
      // The cover: what the item is represented BY in lists and on the table.
      recto: { file: 'mckinstry-album/page-000.jpg' },
      // Paste the pages list printed by:
      //   node --env-file=.env scripts/journal-pages.mjs swann-family/midway-grange-journal --slug midway-grange-journal
      // then label the covers and the first page the volume itself numbers.
      pages: [
        { file: 'mckinstry-album/page-000.jpg', label: 'Front cover' },
        { file: 'mckinstry-album/page-001.jpg', label: 'Page 1' },
        { file: 'mckinstry-album/page-002.jpg', label: 'Page 2' },
        { file: 'mckinstry-album/page-003.jpg', label: 'Page 3' },
        { file: 'mckinstry-album/page-004.jpg', label: 'Page 4' },
        { file: 'mckinstry-album/page-005.jpg', label: 'Page 5' },
        { file: 'mckinstry-album/page-006.jpg', label: 'Page 6' },
        { file: 'mckinstry-album/page-007.jpg', label: 'Page 7' },
        { file: 'mckinstry-album/page-008.jpg', label: 'Page 8' },
        { file: 'mckinstry-album/page-009.jpg', label: 'Page 9' },
        { file: 'mckinstry-album/page-010.jpg', label: 'Page 10' },
        { file: 'mckinstry-album/page-011.jpg', label: 'Page 11' },
        { file: 'mckinstry-album/page-012.jpg', label: 'Page 12' },
        { file: 'mckinstry-album/page-013.jpg', label: 'Page 13' },
        { file: 'mckinstry-album/page-014.jpg', label: 'Page 14' },
        { file: 'mckinstry-album/page-015.jpg', label: 'Page 15' },
        { file: 'mckinstry-album/page-016.jpg', label: 'Page 16' },
        { file: 'mckinstry-album/page-017.jpg', label: 'Page 17' },
        { file: 'mckinstry-album/page-018.jpg', label: 'Page 18' },
        { file: 'mckinstry-album/page-019.jpg', label: 'Page 19' },
        { file: 'mckinstry-album/page-020.jpg', label: 'Page 20' },
        { file: 'mckinstry-album/page-021.jpg', label: 'Page 21' },
        { file: 'mckinstry-album/page-022.jpg', label: 'Page 22' },
        { file: 'mckinstry-album/page-023.jpg', label: 'Page 23' },
        { file: 'mckinstry-album/page-024.jpg', label: 'Page 24' },
        { file: 'mckinstry-album/page-025.jpg', label: 'Page 25' },
        { file: 'mckinstry-album/page-026.jpg', label: 'Page 26' },
        { file: 'mckinstry-album/page-027.jpg', label: 'Page 27' },
        { file: 'mckinstry-album/page-028.jpg', label: 'Page 28' },
        { file: 'mckinstry-album/page-029.jpg', label: 'Page 29' },
        { file: 'mckinstry-album/page-030.jpg', label: 'Page 30' },
        { file: 'mckinstry-album/page-031.jpg', label: 'Page 31' },
        { file: 'mckinstry-album/page-032.jpg', label: 'Page 32' },
        { file: 'mckinstry-album/page-033.jpg', label: 'Page 33' },
        { file: 'mckinstry-album/page-034.jpg', label: 'Page 34' },
        { file: 'mckinstry-album/page-035.jpg', label: 'Page 35' },
        { file: 'mckinstry-album/page-036.jpg', label: 'Page 36' },
        { file: 'mckinstry-album/page-037.jpg', label: 'Page 37' },
        { file: 'mckinstry-album/page-038.jpg', label: 'Page 38' },
        { file: 'mckinstry-album/page-039.jpg', label: 'Page 39' },
        { file: 'mckinstry-album/page-040.jpg', label: 'Page 40' },
        { file: 'mckinstry-album/page-041.jpg', label: 'Page 41' },
        { file: 'mckinstry-album/page-042.jpg', label: 'Page 42' },
        { file: 'mckinstry-album/page-043.jpg', label: 'Page 43' },
        { file: 'mckinstry-album/page-044.jpg', label: 'Page 44' },
        { file: 'mckinstry-album/page-045.jpg', label: 'Page 45' },
        { file: 'mckinstry-album/page-046.jpg', label: 'Page 46' },
        { file: 'mckinstry-album/mounted-recto.jpg' }, // p1 - give it a label, e.g. label: 'Front cover'
        { file: 'mckinstry-album/mounted-verso.jpg' },
      ],
      prints: [
          { 
            region: { face: 'p2', x: 18.1, y: 7.7, w: 32.3, h: 36.5 }, 
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Unknown nurse and a newborn Sammy McKinstry in the McKinstry household]' 
          },
          { 
            region: { face: 'p2', x: 58.3, y: 7.8, w: 33.7, h: 35.8 }, 
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Whicker basket with a baby on top in the McKinstry household]' 
          },
          { 
            region: { face: 'p2', x: 16.6, y: 54.3, w: 32.8, h: 35.8 }, 
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Close up of whicker basket with a baby on top in the McKinstry household]' 
          },
          { 
            region: { face: 'p2', x: 58.2, y: 53.5, w: 32.9, h: 37.5 }, 
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry being held by her her aunt, Eva]' 
          },
          { 
            region: { face: 'p3', x: 8.6, y: 6.8, w: 32.3, h: 37.8 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in whicker basket with her mother, Loveta, peering in]' 
          },
          { 
            region: { face: 'p3', x: 49.4, y: 5.5, w: 25.3, h: 52.3 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry being held by her mother, Loveta]' 
          },
          { 
            region: { face: 'p3', x: 7.2, y: 54.3, w: 32.3, h: 36.8 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry being held by her her aunt, Eva, while sitting in a whicker chair]' 
          },
          { 
            region: { face: 'p3', x: 46.5, y: 57.9, w: 33.2, h: 36.4 },
            date: { display: '[1922]', basis: ['Sammy appears to be about two years of age in this image.'], confidence: 'probable' }, 
            title: '[Sammy McKinstry looking in a mirror outside with her aunts Minnie and Eva nearby]' 
          },
          { 
            region: { face: 'p4', x: 18.5, y: 7.2, w: 22.9, h: 48.5 },
            date: { display: '[1921]', basis: ['Sammy appears to be about one year of age in this image.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting in a whicker chair reaching in the air]' 
          },
          { 
            region: { face: 'p4', x: 49.5, y: 12.1, w: 29.5, h: 36 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a whicker basket]' 
          },
          { 
            region: { face: 'p4', x: 26.2, y: 57.9, w: 29.1, h: 35.5 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a whicker basket]' 
          },
          { 
            region: { face: 'p5', x: 9.3, y: 9.3, w: 30.7, h: 33.3 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry being held by her her aunt, Eva, while sitting in a whicker chair]' 
          },
          { 
            region: { face: 'p5', x: 55.2, y: 14.9, w: 23.7, h: 49 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry being held by her mother, Loveta]' 
          },
          { 
            region: { face: 'p5', x: 20.9, y: 50.9, w: 29.8, h: 35.3 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a whicker basket]' 
          },
          { 
            region: { face: 'p6', x: 21.9, y: 8.8, w: 31.5, h: 34.4 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry perched in a whicker chair]' 
          },
          { 
            region: { face: 'p6', x: 62, y: 15.5, w: 32.7, h: 37.8 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sam McKinstry holding his daughter, Sammy, while standing outside a house]' 
          },
          { 
            region: { face: 'p6', x: 62.8, y: 60, w: 29.7, h: 34.9 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Sammy McKinstry perched in a whicker chair]' 
          },
          { 
            region: { face: 'p7', x: 32.2, y: 26.3, w: 35.8, h: 45.9 },
            date: { display: '[1920]', basis: ['This appears to be from around the same period Sammy was born'], confidence: 'certain' }, 
            title: '[Sammy McKinstry perched in a whicker chair sucking her thumb]',
            description: 'Caption says: "Good old thumb"'
          },
          { 
            region: { face: 'p8', x: 15.7, y: 5.7, w: 39.4, h: 49.6 },
            date: { display: '[1920]', basis: ['This appears to be from the day Sammy was born or around the same period.'], confidence: 'certain' }, 
            title: '[Loveta McKinstry sitting on the porch of a home holding her daughter, Sammy]',
            description: 'Caption says: "See my hair cut!"'
          },
          { 
            region: { face: 'p8', x: 60.6, y: 4.7, w: 28.8, h: 52.6 },
            date: { display: '[1920]', basis: ['This appears to be from around the same period Sammy was born.'], confidence: 'certain' }, 
            title: '[Sam McKinstry holding his daughter, Sammy, near a structure and a windmill]',
            description: 'Caption says: "Don\'t we..."'
          },
          { 
            region: { face: 'p8', x: 16.4, y: 51.6, w: 36, h: 44.4 },
            date: { display: '[1920]', basis: ['This appears to be from around the same period Sammy was born'], confidence: 'certain' }, 
            title: '[Loveta McKinstry guiding Sara Beth West as she holds an infant Sammy]',
            description: 'Caption says: "Don\'t drop me"'
          },
          { 
            region: { face: 'p9', x: 7.1, y: 9.4, w: 29.1, h: 34.6 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Minnie McKinstry holding Sammy with Sara Beth West standing to the right]',
            description: 'No caption'
          },
          { 
            region: { face: 'p9', x: 42.3, y: 7.8, w: 32.7, h: 38.3 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Unknown woman holding Sammy]',
            description: 'No caption'
          },
          { 
            region: { face: 'p9', x: 6.6, y: 52.5, w: 32.7, h: 38.8 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Unknown nurse tending to Sammy after her birth]',
            description: 'No caption'
          },
          { 
            region: { face: 'p9', x: 46.6, y: 47, w: 24.2, h: 47.7 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Edith McKinstry West holding Sammy and her daughter, Sara Beth]',
            description: 'No caption'
          },
          { 
            region: { face: 'p10', x: 13.6, y: 8.1, w: 26.6, h: 57.8 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Unknown woman holding Sammy on a porch]',
            description: 'Caption: "The camera was broke"'
          },
          { 
            region: { face: 'p10', x: 37.3, y: 14, w: 33.1, h: 41.2 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Loveta McKinstry holding Sammy on the porch of a home]',
            description: 'Caption: "Mother things I\'m cute"'
          },
          { 
            region: { face: 'p10', x: 69.5, y: 6.6, w: 27.3, h: 53.5 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sam McKinstry holding Sammy near the corner of a structure and a windmill]',
            description: 'Caption: "Just out of bed"'
          },
          { 
            region: { face: 'p10', x: 38.1, y: 51.9, w: 34, h: 43.6 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Unknown man holding Sammy while riding a mule]',
            description: ''
          },
          { 
           region: { face: 'p11', x: 40.7, y: 7.4, w: 31.6, h: 37.7 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Loveta McKinstry holding Sammy with Sara Beth West standing left]',
            description: ''
          },
          { 
            region: { face: 'p11', x: 6.3, y: 53.3, w: 33.1, h: 37.5 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Unknown woman holding Sammy near a porch]',
            description: ''
          },
          { 
            region: { face: 'p11', x: 42.4, y: 49.9, w: 33.7, h: 40.5 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Minnie Swann McKinstry holding Sammy with Sara Beth on the right brushing Sammy\'s hair]',
            description: ''
          },
          { 
            region: { face: 'p12', x: 16.7, y: 7.3, w: 32.3, h: 38.6 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry laying on a blanket outside in the grass]',
            description: 'Caption: "See my pants?"'
          },
          { 
            region: { face: 'p12', x: 61.1, y: 5.7, w: 33.5, h: 37.5 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry on the front of a wagon]',
            description: ''
          },
          { 
            region: { face: 'p12', x: 16.1, y: 45.6, w: 23.8, h: 48.9 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a washing basin on the porch]',
            description: ''
          },
          { 
            region: { face: 'p12', x: 44.4, y: 41.7, w: 24, h: 49.7 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a whicker highchair]',
            description: ''
          },
          { 
            region: { face: 'p12', x: 72.2, y: 43.3, w: 23.5, h: 52 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a bouncing seat suspended from the ceiling]',
            description: 'Caption: "Fatty Build"'
          },
          { 
            region: { face: 'p13', x: 29.5, y: 11.1, w: 31.4, h: 38.4 },
            date: { display: '[1920]', basis: ['Date likely matches others around this one'], confidence: 'certain' }, 
            title: '[Sam McKinstry on the back of a mule]',
            description: ''
          },
          { 
            region: { face: 'p13', x: 61.4, y: 26.7, w: 24.7, h: 51.8 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Minnie Swann McKinstry holding Sammy McKinstry in front of a bush]',
            description: ''
          },
          { 
            region: { face: 'p14', x: 16.7, y: 7, w: 23.2, h: 48.5 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a washing basin on the porch]',
            description: ''
          },
          { 
            region: { face: 'p14', x: 43.9, y: 23.7, w: 22.3, h: 47.5 },
            date: { display: '[1920]', basis: ['Sammy is less than a year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry in a bouncing seat suspended from the ceiling]',
            description: ''
          },
          { 
            region: { face: 'p14', x: 71.9, y: 44, w: 22, h: 47.7 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting on a chair outside near a tree or bush]',
            description: ''
          },
          { 
            region: { face: 'p15', x: 27.1, y: 28, w: 31.2, h: 44.5 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry being pulled in a wagon by an unknown girl]',
            description: 'Caption: "Get up, Abbie"'
          },
          { 
            region: { face: 'p16', x: 15.5, y: 5.8, w: 33.9, h: 44.4 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry standing near a whicker wagon]',
            description: 'Caption: "Good-bye'
          },
          { 
            region: { face: 'p16', x: 67.4, y: 13.2, w: 25.8, h: 58.3 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting in the grass near a wood fence]',
            description: 'Caption: Sun-bonnet Sue'
          },
          { 
            region: { face: 'p17', x: 4.8, y: 6.5, w: 23.7, h: 53.5 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be between one and two years old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry with an unknown girl in the grass near a house]',
            description: 'Caption: Farmers'
          },
          { 
            region: { face: 'p17', x: 51.4, y: 5, w: 33.6, h: 42.1 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry standing near a car with three other children]',
            description: 'Caption: Playmates'
          },
          { 
            region: { face: 'p17', x: 28.4, y: 37.9, w: 23.8, h: 56.6 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be between one and two years old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry with an unknown girl in the grass near a house]',
            description: 'Caption: Farmer girls'
          },
          { 
            region: { face: 'p17', x: 57, y: 41.8, w: 25.3, h: 54.2 },
            date: { display: '[1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be about one year old here'], confidence: 'certain' }, 
            title: '[Sam McKinstry holding Sammy near a cow and a mule]',
            description: 'Caption: Watching the cow'
          },
          { 
            region: { face: 'p18', x: 12.7, y: 4.3, w: 24.8, h: 55.3 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting in the sun]',
            description: 'Caption: Taking a sun-bath'
          },
          { 
            region: { face: 'p18', x: 38.3, y: 3.4, w: 26, h: 57 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry standing on the porch facing away from the camera]',
            description: 'Caption: A rear view'
          },
          { 
            region: { face: 'p18', x: 11.8, y: 54.2, w: 35, h: 42.7 },
            date: { display: '[1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be about one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry standing behind a fence peering to the other side]',
            description: 'Caption: Watching the cow'
          },
          { 
            region: { face: 'p18', x: 51.1, y: 54.7, w: 35.9, h: 42.4 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry standing near a car with three other children]',
            description: 'Caption: Watching the cow'
          },
          { 
            region: { face: 'p19', x: 23.9, y: 26, w: 40.7, h: 50.7 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Edith McKinstry West holding Sammy near a bush]',
            description: 'Caption: My Auntie Edith loves me'
          },
          { 
            region: { face: 'p20', x: 14.1, y: 5.8, w: 23.8, h: 53.4 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting on the porch]',
            description: 'Caption: All dressed up'
          },
          { 
            region: { face: 'p20', x: 41.1, y: 4, w: 24.6, h: 51.5 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry with her Aunt Eva sitting on exterior stairs]',
            description: ''
          },
          { 
            region: { face: 'p20', x: 70.2, y: 4, w: 24.7, h: 53.9 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting in a high chair]',
            description: 'Caption: I\'m tired'
          },
          { 
            region: { face: 'p20', x: 17.4, y: 56, w: 31.4, h: 39.9 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry peering from the other side of a fence]',
            description: 'Caption: Peek, Mother'
          },
          { 
            region: { face: 'p20', x: 53.4, y: 56.4, w: 33.5, h: 40.4 },
            date: { display: '[1920-1921]', earliest: 1920, latest: 1921, basis: ['Sammy appears to be approaching one year old here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting on the porch with Austin Swann churning butter]',
            description: 'Caption: Helping granddaddy churn'
          },
          { 
            region: { face: 'p21', x: 39.6, y: 48.2, w: 47.8, h: 49.8 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Eva, Minnie, Loveta, and Sammy waiting for a train at the Hagerman train station]',
            description: 'Caption: Waiting for the train'
          },
          { 
            region: { face: 'p22', x: 35.9, y: 11, w: 30.5, h: 78 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry feeding a puppy]',
            description: ''
          },
          { 
            region: { face: 'p22', x: 66, y: 10.7, w: 29.9, h: 78.2 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Sam and Sammy McKinstry tending to a puppy]',
            description: ''
          },
          { 
            region: { face: 'p24', x: 16.9, y: 4, w: 36, h: 43.3 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting on the ground with a puppy]',
            description: ''
          },
          { 
            region: { face: 'p24', x: 57, y: 5, w: 33.8, h: 39.9 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry petting a small puppy]',
            description: ''
          },
          { 
            region: { face: 'p24', x: 16.3, y: 49.4, w: 36.4, h: 42.5 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry sitting on the ground]',
            description: ''
          },
          { 
            region: { face: 'p24', x: 57.2, y: 48.9, w: 35.6, h: 42.8 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Sammy McKinstry petting a dog]',
            description: ''
          },
          { 
            region: { face: 'p25', x: 19.6, y: 21, w: 55.5, h: 61.4 },
            date: { display: '[1931]', earliest: 1931, latest: 1931, basis: ['Austin Swann died in 1931'], confidence: 'certain' }, 
            title: '[Papa\'s grave]',
            description: ''
          },
          { 
            region: { face: 'p26', x: 56.9, y: 6.7, w: 16.4, h: 47.5 },
            date: { display: '[1928-1930]', earliest: 1928, latest: 1930, basis: ['Purely an estimate'], confidence: 'certain' }, 
            title: 'Jimmie at school',
            description: ''
          },
          { 
            region: { face: 'p26', x: 71.5, y: 42.8, w: 23.4, h: 54.1 },
            date: { display: '[1928-1929]', earliest: 1928, latest: 1929, basis: ['Peggy appears to be 2 or 3 here'], confidence: 'certain' }, 
            title: '[Peggy standing in front of a car and windmill]',
            description: 'Caption: Peggy'
          },
          { 
            region: { face: 'p27', x: 34.7, y: 18.8, w: 13.7, h: 64.3 },
            date: { display: '[1920-1922]', earliest: 1920, latest: 1922, basis: ['The McKinstrys took care of Eva Major for a period during these years'], confidence: 'probable' }, 
            title: '[Eva Major]',
            description: 'Caption: Evea'
          },
          { 
            region: { face: 'p28', x: 14.4, y: 7.9, w: 35.2, h: 45.6 },
            date: { display: '[1921-1922]', earliest: 1921, latest: 1922, basis: ['Sammy appears to be one or two here'], confidence: 'certain' }, 
            title: '[Eva sitting on ground playing with a puppy]',
            description: 'Caption: Playing house'
          },
          { 
            region: { face: 'p28', x: 36.1, y: 53.1, w: 32.2, h: 41.2 },
            date: { display: '[1924-1925]', earliest: 1924, latest: 1925, basis: ['Jean appears to be 3 or 4 here'], confidence: 'probable' }, 
            title: '[Sam, Sammy, and Jean McKinstry leaning against a wall with a puppy]',
            description: 'Caption: Easter'
          },
          { 
            region: { face: 'p29', x: 7.6, y: 10, w: 32.8, h: 35.9 },
            date: { display: '[1924-1925]', earliest: 1924, latest: 1925, basis: ['Jean appears to be 3 or 4 here'], confidence: 'probable' }, 
            title: '[Sammy and Jean McKinstry sitting next to a fireplace and a Christmas tree]',
            description: 'Caption: Christmas'
          },
          { 
            region: { face: 'p29', x: 44.9, y: 8.5, w: 34.9, h: 39.6 },
            date: { display: '[1924-1925]', earliest: 1924, latest: 1925, basis: ['Jean appears to be 3 or 4 here'], confidence: 'probable' }, 
            title: '[Christmas scene at the McKinstry home]',
            description: 'Caption: Christmas'
          },
          { 
            region: { face: 'p29', x: 8.5, y: 52.9, w: 34.1, h: 36.9 },
            date: { display: '[1924-1925]', earliest: 1924, latest: 1925, basis: ['Jean appears to be 3 or 4 here'], confidence: 'probable' }, 
            title: '[Sammy and Jean McKinstry sitting next to a fireplace and a Christmas tree]',
            description: 'Caption: Christmas'
          },
          { 
            region: { face: 'p30', x: 21, y: 4.8, w: 32, h: 39.2 },
            date: { display: '[1926-1927]', earliest: 1926, latest: 1927, basis: ['Sammy appears to be 8 or 9 here'], confidence: 'probable' }, 
            title: '[Jim McKinstry driving a mule-driven farm implement with Sammy on the back]',
            description: 'Caption: Taking a ride'
          },
          { 
            region: { face: 'p30', x: 63.7, y: 6.4, w: 30.3, h: 38.7 },
            date: { display: '[1928-1929]', earliest: 1928, latest: 1929, basis: ['Jean appears to be 6 or 7 here'], confidence: 'probable' }, 
            title: '[Sammy and Jean McKinstry riding a horse]',
            description: 'Caption: Riding Nellie'
          },
          { 
            region: { face: 'p30', x: 61.7, y: 49.3, w: 32.5, h: 41.9 },
            date: { display: '[1929-1930]', earliest: 1929, latest: 1930, basis: ['Jean appears to be 7 or 8 here'], confidence: 'probable' }, 
            title: '[Sammy, Jean, and Mildred McKinstry feeding sheep]',
            description: 'Caption: Feeding sheep'
          },
          { 
            region: { face: 'p31', x: 8.3, y: 14.4, w: 32.8, h: 44.8 },
            date: { display: '[1929-1930]', earliest: 1929, latest: 1930, basis: ['Jean appears to be 7 or 8 here'], confidence: 'probable' }, 
            title: '[Sammy, Jean, Peggy, and Mildred McKinstry at the caprock]',
            description: 'Caption: At the caprock'
          },
          { 
            region: { face: 'p31', x: 48.7, y: 49.5, w: 34.3, h: 40.8 },
            date: { display: '[1928-1929]', earliest: 1928, latest: 1929, basis: ['Jean appears to be 6 or 7 here'], confidence: 'probable' }, 
            title: '[Sammy, Jean, Peggy, and Mildred McKinstry posing for a portait on the ground]',
            description: 'Caption: On display'
          },
          { 
            region: { face: 'p32', x: 14.7, y: 12.1, w: 37.1, h: 41.4 },
            date: { display: '[1933-1934]', earliest: 1933, latest: 1934, basis: ['Sammy appears to be 13 or 14 here'], confidence: 'probable' }, 
            title: '[Sammy McKinstry in an ornate dress and wig]',
            description: ''
          },
          { 
            region: { face: 'p32', x: 67.3, y: 24, w: 26.4, h: 57.1 },
            date: { display: '[1933-1934]', earliest: 1933, latest: 1934, basis: ['Sammy appears to be 13 or 14 here'], confidence: 'probable' },  
            title: '[Sammy McKinstry in an ornate dress and wig]',
            description: ''
          },
          { 
            region: { face: 'p33', x: 7.8, y: 7.4, w: 25.4, h: 49.6 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Sammy appears to be 16 or 17 here'], confidence: 'probable' },  
            title: '[Sammy McKinstry standing next to a house]',
            description: ''
          },
          { 
            region: { face: 'p33', x: 57.3, y: 4.8, w: 24.5, h: 52.2 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Purely an estimate'], confidence: 'probable' },  
            title: '[Unidentified classmates of Sammy McKinstry]',
            description: ''
          },
          { 
            region: { face: 'p35', x: 9.3, y: 13.4, w: 27.8, h: 66.1 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Purely an estimate'], confidence: 'probable' },  
            title: '[Unidentified classmates of Sammy McKinstry]',
            description: ''
          },
          { 
            region: { face: 'p36', x: 18.7, y: 19.5, w: 17.2, h: 34.7 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Sammy appears to be 16 or 17 here'], confidence: 'probable' },  
            title: '[Sammy McKinstyr standing next to a tree or bush]',
            description: ''
          },
          { 
            region: { face: 'p36', x: 46.2, y: 27, w: 14.1, h: 20.3 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Sammy appears to be 16 or 17 here'], confidence: 'probable' },  
            title: '[Portrait of Jean McKinstry]',
            description: ''
          },
          { 
            region: { face: 'p36', x: 71.2, y: 21.2, w: 16.5, h: 33.6 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Sammy appears to be 16 or 17 here'], confidence: 'probable' },  
            title: '[Informal photograph of Sammy, Mildred, and Peggy McKinstry]',
            description: ''
          },
          { 
            region: { face: 'p37', x: 7.8, y: 20.7, w: 17.7, h: 30.9 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Sammy appears to be 16 or 17 here'], confidence: 'probable' },  
            title: '[Photograph of Sammy, Jean, and Mildred McKinstry barrel riding]',
            description: ''
          },
          { 
            region: { face: 'p38', x: 70.8, y: 26.3, w: 25.1, h: 52.1 },
            date: { display: '[1936-1937]', earliest: 1936, latest: 1937, basis: ['Sammy appears to be 16 or 17 here'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry and Sara Beth West]',
            description: ''
          },
          { 
            region: { face: 'p39', x: 14.4, y: 15.8, w: 28.3, h: 66.2 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Hagerman High School teachers and administrators]',
            description: ''
          },
          { 
            region: { face: 'p40', x: 31.2, y: 28.1, w: 43.8, h: 44.9 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry and her classmates at Hagerman High School]',
            description: ''
          },
          { 
            region: { face: 'p41', x: 6.2, y: 19.4, w: 26.6, h: 53.6 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry in a dress round the time of her graduation in 1937]',
            description: ''
          },
          { 
            region: { face: 'p42', x: 61.6, y: 22.4, w: 27.2, h: 56 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry in a dress round the time of her graduation in 1937]',
            description: ''
          },
          { 
            region: { face: 'p43', x: 13.6, y: 19.6, w: 26.1, h: 51.2 },
            date: { display: '[1924-1925]', earliest: 1924, latest: 1925, basis: ['Sammy appears to be 4 or 5 in this image'], confidence: 'probable' },  
            title: '[Photograph of Sammy and Jean McKinstry near a pine tree]',
            description: ''
          },
          { 
            region: { face: 'p43', x: 64.1, y: 23.4, w: 29.3, h: 56.8 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry with other girls in swimmng attire]',
            description: ''
          },
          { 
            region: { face: 'p44', x: 19.3, y: 29.4, w: 32.9, h: 40.8 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry with other girls in in dresses]',
            description: ''
          },
          { 
            region: { face: 'p44', x: 63.7, y: 22.3, w: 26.7, h: 54.3 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry with other girls sitting on the back of a car]',
            description: ''
          },
          { 
            region: { face: 'p45', x: 47.3, y: 10.2, w: 36.1, h: 40.3 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy and Jean McKinstry standing near a bridge]',
            description: ''
          },
          { 
            region: { face: 'p45', x: 9.5, y: 44.5, w: 35.4, h: 39.4 },
            date: { display: '[1937]', earliest: 1937, latest: 1937, basis: ['Dated around the time of Sammy\'s graduation in 1937'], confidence: 'probable' },  
            title: '[Photograph of Sammy McKinstry standing near a bridge]',
            description: ''
          },
          { 
            region: { face: 'p46', x: 32.2, y: 22.1, w: 38.2, h: 50.4 },
            date: { display: '[1925-1930]', earliest: 1925, latest: 1930, basis: ['Purely an estimate'], confidence: 'probable' },  
            title: '[Undated photograph of an unknown woman standing outside a church]',
            description: ''
          },
          { 
            region: { face: 'p48', x: 12.1, y: 12.8, w: 74.4, h: 68.2 },
            date: { display: '[1929-1930]', earliest: 1929, latest: 1930, basis: ['Sammy would have been in 4th grade in 1929 and 1930'], confidence: 'probable' },  
            title: '[4th grade class of Sammy McKinstry]',
            description: 'Caption: 4th grade'
          },
      ],
      depicts: [
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p2', x: 30.1, y: 25.9, w: 2.3, h: 3.9 } 
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p2', x: 70.3, y: 13.4, w: 2.9, h: 4 } 
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p2', x: 24.6, y: 68.4, w: 3.5, h: 6 } 
        },
        { 
          person: 'west-eva-swann-powell', confidence: 'certain',
          region: { face: 'p2', x: 72.1, y: 67.1, w: 3.1, h: 6.1 } 
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p2', x: 74.3, y: 71.2, w: 2.2, h: 3.5 } 
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p3', x: 19.2, y: 12.7, w: 3.4, h: 7.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p3', x: 18.4, y: 20.4, w: 2.9, h: 4.3 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p3', x: 61.4, y: 19.5, w: 3.3, h: 6.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p3', x: 63.6, y: 21.6, w: 3, h: 4.8 },
        },
        { 
          person: 'west-eva-swann-powell', confidence: 'certain',
          region: { face: 'p3', x: 23.8, y: 67.5, w: 3.2, h: 5.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p3', x: 24.2, y: 70.3, w: 2.5, h: 4.5 },
        },
        { 
          person: 'mckinstry-minnie-swann', confidence: 'certain',
          region: { face: 'p3', x: 67.9, y: 73.7, w: 2.7, h: 5.7 },
        },
        { 
          person: 'west-eva-swann-powell', confidence: 'certain',
          region: { face: 'p3', x: 60.9, y: 62.6, w: 1.9, h: 3.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p3', x: 59.1, y: 73.3, w: 2, h: 4.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p4', x: 27.8, y: 20, w: 4.5, h: 7.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p4', x: 56.7, y: 24.9, w: 3.9, h: 6.1 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p4', x: 38, y: 68.5, w: 2.5, h: 3.4 },
        },
        { 
          person: 'west-eva-swann-powell', confidence: 'certain',
          region: { face: 'p5', x: 24.4, y: 21.6, w: 2.9, h: 4.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p5', x: 25, y: 24.1, w: 2.8, h: 4.4 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p5', x: 66.1, y: 27.1, w: 3, h: 6.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p5', x: 64.6, y: 29.3, w: 2.6, h: 4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p5', x: 28.3, y: 64.6, w: 3.2, h: 5.5 },
        },
         { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p6', x: 34.4, y: 22.8, w: 3, h: 5.2 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p6', x: 74.4, y: 21.4, w: 3.2, h: 6.1 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p6', x: 76.6, y: 24.8, w: 2.3, h: 3.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p6', x: 73.6, y: 72.5, w: 3, h: 5.1 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p7', x: 46.1, y: 44.6, w: 2.9, h: 5.3 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p8', x: 34.5, y: 20.4, w: 3, h: 5.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p8', x: 36.9, y: 22.2, w: 1.9, h: 4.1 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p8', x: 68.4, y: 23.1, w: 2.8, h: 5.9 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p8', x: 72.1, y: 23.9, w: 2, h: 4.5 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p8', x: 33.3, y: 61.9, w: 3.4, h: 6.1 },
        },
        { 
          person: 'wakeman-sara-beth-west', confidence: 'certain',
          region: { face: 'p8', x: 30.1, y: 66.8, w: 2.3, h: 4.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p8', x: 31.9, y: 69.3, w: 2.2, h: 3.5 },
        },
        { 
          person: 'mckinstry-minnie-swann', confidence: 'certain',
          region: { face: 'p9', x: 17.1, y: 14.4, w: 1.8, h: 4.5 },
        },
        { 
          person: 'wakeman-sara-beth-west', confidence: 'certain',
          region: { face: 'p9', x: 22.2, y: 26.7, w: 1.6, h: 3.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p9', x: 19.2, y: 17, w: 1.6, h: 2.9 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p9', x: 58.8, y: 22.2, w: 2.2, h: 4.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p9', x: 19.3, y: 71.2, w: 2.4, h: 3.6 },
        },
        { 
          person: 'west-edith-mary-mckinstry', confidence: 'certain',
          region: { face: 'p9', x: 53.9, y: 62.3, w: 2.3, h: 5 },
        },
        { 
          person: 'wakeman-sara-beth-west', confidence: 'certain',
          region: { face: 'p9', x: 56.8, y: 62.6, w: 2, h: 3.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p9', x: 55.4, y: 63.7, w: 1.7, h: 3.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p10', x: 24.8, y: 29.6, w: 2.7, h: 5.4 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p10', x: 53.1, y: 26, w: 2.6, h: 5.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p10', x: 56.6, y: 28.6, w: 2.5, h: 3.7 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p10', x: 78, y: 18.5, w: 3.2, h: 5.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p10', x: 81.3, y: 21.3, w: 2.7, h: 4.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p10', x: 53, y: 63.7, w: 2.1, h: 3.9 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p11', x: 57.9, y: 15.6, w: 3.4, h: 5.5 },
        },
        { 
          person: 'wakeman-sara-beth-west', confidence: 'certain',
          region: { face: 'p11', x: 53.2, y: 18.9, w: 2.5, h: 3.9 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p11', x: 57.4, y: 20.5, w: 2, h: 3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p11', x: 22.4, y: 63.5, w: 3.2, h: 5.9 },
        },
        { 
          person: 'mckinstry-minnie-swann', confidence: 'certain',
          region: { face: 'p11', x: 55.3, y: 60.1, w: 3.3, h: 5.7 },
        },
        { 
          person: 'wakeman-sara-beth-west', confidence: 'certain',
          region: { face: 'p11', x: 59, y: 62, w: 2.6, h: 4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p11', x: 56.8, y: 64.6, w: 2.3, h: 3.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p12', x: 36.4, y: 19.1, w: 5.1, h: 6.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p12', x: 77.6, y: 11, w: 2.7, h: 3.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p12', x: 23.7, y: 59, w: 4.8, h: 8.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p12', x: 54, y: 54.6, w: 4.6, h: 7.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p12', x: 80.8, y: 56.4, w: 5, h: 7.8 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p13', x: 41.3, y: 17.5, w: 3, h: 5 },
        },
        { 
          person: 'mckinstry-minnie-swann', confidence: 'certain',
          region: { face: 'p13', x: 72.7, y: 38.6, w: 3.7, h: 7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p13', x: 69.9, y: 41.5, w: 2.5, h: 5.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p14', x: 25, y: 20.2, w: 6.1, h: 11.1 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p14', x: 52.9, y: 34.4, w: 4.6, h: 8.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p14', x: 80.3, y: 56.8, w: 4.1, h: 8.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p15', x: 38.3, y: 44.3, w: 2, h: 4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p16', x: 31.1, y: 11.2, w: 3.9, h: 6.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p16', x: 75.7, y: 26.8, w: 6.2, h: 10.9 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p17', x: 14.6, y: 21.3, w: 3.5, h: 6.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p17', x: 71.4, y: 20.9, w: 2.9, h: 4.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p17', x: 38.9, y: 56.9, w: 4, h: 7.4 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p17', x: 66.1, y: 57, w: 2.8, h: 5.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p17', x: 68.3, y: 57, w: 2.5, h: 4.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p18', x: 19, y: 18.1, w: 5.5, h: 10.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p18', x: 47, y: 18.8, w: 4.2, h: 7.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p18', x: 29.5, y: 65.2, w: 4.2, h: 6.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p18', x: 72.1, y: 71.6, w: 2.4, h: 4 },
        },
        { 
          person: 'west-edith-mary-mckinstry', confidence: 'certain',
          region: { face: 'p19', x: 42.2, y: 38.2, w: 3, h: 6.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p19', x: 41.2, y: 40.8, w: 2.3, h: 4.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p20', x: 24.4, y: 20.1, w: 4.2, h: 7.2 },
        },
        { 
          person: 'west-eva-swann-powell', confidence: 'certain',
          region: { face: 'p20', x: 54.4, y: 19.6, w: 3.5, h: 7.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p20', x: 49.9, y: 19.4, w: 3.5, h: 6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p20', x: 78.2, y: 18.6, w: 3.2, h: 7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p20', x: 33.2, y: 61.7, w: 3.8, h: 6.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p20', x: 65.9, y: 64.3, w: 2.8, h: 5.2 },
        },
        { 
          person: 'swann-austin', confidence: 'certain',
          region: { face: 'p20', x: 70.2, y: 58.7, w: 2.9, h: 5 },
        },
        { 
          person: 'west-eva-swann-powell', confidence: 'certain',
          region: { face: 'p21', x: 70.3, y: 65.5, w: 0.9, h: 1.7 },
        },
        { 
          person: 'mckinstry-minnie-swann', confidence: 'certain',
          region: { face: 'p21', x: 69, y: 64.4, w: 0.9, h: 1.8 },
        },
        { 
          person: 'mckinstry-loveta-swann', confidence: 'certain',
          region: { face: 'p21', x: 66.6, y: 64.7, w: 0.9, h: 1.9 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p21', x: 69, y: 69.9, w: 0.7, h: 1.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p22', x: 42.7, y: 30.3, w: 5.9, h: 10.6 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p22', x: 82.3, y: 39.2, w: 6.2, h: 9.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p22', x: 76.1, y: 41.7, w: 4.1, h: 7.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p24', x: 30.5, y: 14.7, w: 4, h: 7.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p24', x: 71.8, y: 16.1, w: 3.2, h: 6.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p24', x: 30.3, y: 63, w: 4.2, h: 7.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p24', x: 74.3, y: 60.7, w: 3.3, h: 5.4 },
        },
        { 
          person: 'smith-peggy-mckinstry', confidence: 'certain',
          region: { face: 'p26', x: 80.4, y: 54.1, w: 4, h: 6.9 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p28', x: 26.3, y: 14.9, w: 4.5, h: 7 },
        },
        { 
          person: 'mckinstry-samuel-small', confidence: 'certain',
          region: { face: 'p28', x: 52.5, y: 57.7, w: 2.6, h: 4.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p28', x: 56.2, y: 65.5, w: 1.8, h: 3.9 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p28', x: 46.1, y: 68.1, w: 1.9, h: 4.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p29', x: 21.6, y: 25.3, w: 1.7, h: 3.3 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p29', x: 18.9, y: 25.8, w: 2.1, h: 3.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p29', x: 23.7, y: 66.6, w: 1.6, h: 3.3 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p29', x: 20.7, y: 66.9, w: 1.9, h: 3.3 },
        },
        { 
          person: 'mckinstry-james-daubin', confidence: 'certain',
          region: { face: 'p30', x: 28, y: 14.4, w: 1.5, h: 2.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p30', x: 27.1, y: 19.2, w: 0.8, h: 1.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p30', x: 77.9, y: 16.1, w: 1.5, h: 2.9 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p30', x: 79.4, y: 16.9, w: 1.3, h: 2.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p30', x: 73, y: 55.3, w: 2.4, h: 4.1 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p30', x: 72.5, y: 57.9, w: 2.4, h: 4.7 },
        },
        { 
          person: 'osborn-mildred-adeline-mckinstry', confidence: 'certain',
          region: { face: 'p30', x: 79.9, y: 65.4, w: 1.3, h: 2.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 17.3, y: 19.8, w: 1.9, h: 3.2 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 26.5, y: 19.4, w: 2.5, h: 4.6 },
        },
        { 
          person: 'osborn-mildred-adeline-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 24.1, y: 31.2, w: 2.8, h: 5.3 },
        },
        { 
          person: 'smith-peggy-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 31.8, y: 21.2, w: 2.7, h: 5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 60.6, y: 57.2, w: 2.4, h: 4.8 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 69.7, y: 58.2, w: 2.2, h: 4.5 },
        },
        { 
          person: 'osborn-mildred-adeline-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 63.3, y: 61.4, w: 2.4, h: 4.3 },
        },
        { 
          person: 'smith-peggy-mckinstry', confidence: 'certain',
          region: { face: 'p31', x: 65.7, y: 60.1, w: 2.2, h: 4.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p32', x: 32.3, y: 19.2, w: 3.3, h: 5 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p32', x: 40.7, y: 30.4, w: 2.5, h: 5.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p32', x: 78.2, y: 40.2, w: 3.5, h: 6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p33', x: 18.2, y: 28.7, w: 1.5, h: 2.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p36', x: 27, y: 31.3, w: 3.4, h: 6.5 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p36', x: 49.9, y: 29.3, w: 6.8, h: 13.2 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p36', x: 77.9, y: 28.7, w: 2.2, h: 4 },
        },
        { 
          person: 'osborn-mildred-adeline-mckinstry', confidence: 'certain',
          region: { face: 'p36', x: 75.8, y: 32.5, w: 2.2, h: 4.3 },
        },
        { 
          person: 'smith-peggy-mckinstry', confidence: 'certain',
          region: { face: 'p36', x: 79.5, y: 33.6, w: 2.1, h: 3.6 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p37', x: 14.4, y: 32.6, w: 1.5, h: 2.5 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p37', x: 16.2, y: 32.1, w: 1.3, h: 2.3 },
        },
        { 
          person: 'osborn-mildred-adeline-mckinstry', confidence: 'certain',
          region: { face: 'p37', x: 17, y: 34.4, w: 1.2, h: 2.4 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p38', x: 87.3, y: 43.2, w: 3.9, h: 7.5 },
        },
        { 
          person: 'wakeman-sara-beth-west', confidence: 'certain',
          region: { face: 'p38', x: 83.2, y: 42.8, w: 3.8, h: 6.7 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p40', x: 58.2, y: 52.7, w: 2.2, h: 4.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p41', x: 17.2, y: 26.7, w: 4.9, h: 7.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p42', x: 72, y: 30.7, w: 4.2, h: 6.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p43', x: 24.7, y: 39.6, w: 1.6, h: 3 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p43', x: 21.8, y: 42, w: 1.3, h: 2.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p43', x: 78, y: 43.4, w: 2, h: 4.1 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p44', x: 70.8, y: 42.9, w: 2.7, h: 4.8 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p45', x: 67.7, y: 24.9, w: 1.3, h: 2.3 },
        },
        { 
          person: 'allison-veta-jean-mckinstry', confidence: 'certain',
          region: { face: 'p45', x: 65.6, y: 24.6, w: 1.4, h: 2.5 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p45', x: 24.1, y: 60.1, w: 1.5, h: 2.3 },
        },
        { 
          person: 'allison-sammy-nan-mckinstry', confidence: 'certain',
          region: { face: 'p48', x: 46.8, y: 40.7, w: 4.2, h: 6.8 },
        },

      ],

      description:
        'This is a photograph album that came from the collection of Veta Jean McKinstry Allison. It contains photographs of Sammy Nan McKinstry Allison as a child, with some photographs showing other family members. The album chiefly shows Sammy and her childhood.',
      // Where the names below come from, said once for all of them.
      identificationBasis: 'Identified from photographs',
      mentions: [
      ],
      // TODO: how the volume reached you, if different from the collection's.
      provenance: 'This photograph album was in the collection of Jean Allison before it was passed on to her grandson.',
    },
  ],
};
