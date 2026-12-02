/*
 * Todo o texto do site (en-US). Componentes não têm string solta.
 * FICTÍCIO: preço, reembolso, e-mail de contato, pedido de demonstração e textos legais (09: tudo "em aberto" com o
 * cliente). Revisar antes de publicar.
 */
import { CHECKLIST_PAGE, PACK_PRICE, PACK_SIZE, PAGES, PRICE_PER_TITLE, titles, usd } from './catalog';

export const BRAND = 'BookByteBay';
export const DOMAIN = 'bookbytebay.com';
// FICTÍCIO: e-mail de atendimento (o 06 mostra hello@bookbytebay.com).
export const CONTACT = 'hello@bookbytebay.com';
// FICTÍCIO: 14 dias, sem perguntas (09, item 5).
export const REFUND_DAYS = 14;
export const DEMO_EMAIL = 'sam.lee@example.com';
export const FORMATS = 'PDF + EPUB';
export const COUNT = titles.length;

const ONE = usd(PRICE_PER_TITLE);
const FIVE = usd(PACK_PRICE);

export const nav = {
  brand: BRAND,
  home: `${BRAND}, home`,
  skip: 'Skip to content',
  catalog: 'Catalog',
  fivePack: 'Five-pack',
  faq: 'FAQ',
  library: 'My library',
  cart: (n: number) => `Cart (${n})`,
  cartA11y: (n: number) => `Cart, ${n} ${n === 1 ? 'guide' : 'guides'}`,
  menu: 'Menu',
  close: 'Close',
  notes: {
    catalog: `${COUNT} guides in 4 bays`,
    fivePack: `Any five for ${FIVE}`,
    faq: 'Plain answers',
    library: 'Your downloads',
  },
};

export const bay = {
  eject: 'Eject',
  inCart: 'In your cart',
  ready: 'Ready',
  ledOn: 'in your cart',
  ledOff: 'not in your cart',
  a11y: (title: string, label: string, inCart: boolean) =>
    `${label}: ${title}${inCart ? ', in your cart' : ''}. Open summary`,
};

/** Resumo que abre quando uma baia ejeta (home, catálogo). */
export const summary = {
  pages: `${PAGES} pages`,
  add: 'Add to cart',
  remove: 'Remove from cart',
  more: 'See the chapters',
  close: 'Close summary',
  added: 'Slotted into your cart.',
  removed: 'Removed from your cart.',
};

export const fivePackBar = {
  title: (n: number) => `Your five-pack · ${Math.min(n, PACK_SIZE)} of ${PACK_SIZE} filled`,
  pick: 'Pick one',
  slotA11y: (i: number, title?: string) => (title ? `Slot ${i}: ${title}` : `Slot ${i}: empty`),
};

export const home = {
  hero: {
    titleA: 'Slot it in.',
    titleB: 'Get it.',
    body: `Short, friendly guides that explain one tech topic at a time. ${PAGES} pages each, in plain English.`,
    cta: 'Choose a guide',
    price: `${ONE} each. Any five for ${FIVE}.`,
    note: `Read on your phone, tablet or computer. Card checkout. ${REFUND_DAYS}-day refund.`,
    cartridge: { slug: 'the-cloud-in-plain-english', foot: `${PAGES} pages. One topic.` },
  },
  board: {
    titleA: 'Twelve guides.',
    titleB: 'Four bays on the board.',
    body: `Each guide covers one everyday topic. Pick the one that is bugging you today, or fill five bays for ${FIVE}.`,
    legend: 'LED on = in your cart · Eject = read the summary',
    swipe: 'Swipe each bay row →',
  },
  inside: {
    eyebrow: 'What is inside',
    title: 'One cartridge, six chapters.',
    slug: 'spot-the-scam',
    body: `Every guide follows the same plan: ${PAGES} pages, six short chapters and a one-page checklist at the end. This is the pinout of Spot the Scam.`,
    specs: [`PDF + EPUB · Large type · ${PAGES} pages`, `Checklist on p. ${CHECKLIST_PAGE}`],
    page: (n: number) => `p. ${n}`,
  },
  sample: {
    eyebrow: 'Free sample · Spot the Scam · Pages 10–11',
    title: 'Read a few pages before you buy.',
    body: 'The sample is six real pages from Spot the Scam. No email needed: it opens right in your browser.',
    cta: 'Open the free sample',
    slug: 'spot-the-scam',
    meta: 'PDF, 6 pages',
    pageA: {
      kicker: 'Chapter 2',
      heading: 'Texts and calls that rush you',
      body: [
        'Scammers want you to act before you think. A message says your card is blocked, a parcel is stuck, or someone you love needs money today.',
        'The rush is the clue. Put the phone down. Then call the company with the number printed on your card or on its official website, never the number in the message.',
      ],
      page: 'p. 10',
    },
    pageB: {
      kicker: 'Try this',
      intro: 'Before you reply to any message that asks for money or a code, ask yourself three things:',
      questions: ['Who is really asking?', 'Why the hurry?', 'How would I check this without their link?'],
      outro: 'If you cannot answer all three, do nothing yet. Waiting an hour never hurt a real bank.',
      bubble: 'Your parcel is on hold. Pay $1.99 now',
      page: 'p. 11',
    },
    a11y: 'Two sample pages from Spot the Scam, pages 10 and 11',
  },
  forWho: {
    eyebrow: 'Who it is for',
    yes: 'For you if you would rather understand your phone than call someone every time, and you like to learn at your own pace.',
    no: 'Not for you if you already fix the family Wi-Fi, or you want video courses. These are short books you read.',
    yesA11y: 'For you',
    noA11y: 'Not for you',
  },
  price: {
    eyebrow: 'Price',
    titleA: 'One guide,',
    titleB: 'or any five.',
    body: 'Pay once by card. Download PDF and EPUB and keep them. No account, no subscription.',
    one: { label: 'One guide', price: ONE, sub: 'PDF + EPUB, yours to keep' },
    five: { label: 'Five-pack', price: FIVE, sub: 'Any five guides, you pick' },
    cta: 'Fill your five-pack',
    alt: 'Or buy one guide',
    refund: {
      eyebrow: `${REFUND_DAYS}-day refund`,
      body: `If a guide does not help, email us within ${REFUND_DAYS} days of buying and we refund you in full. You keep nothing you do not want.`,
      from: 'Day 1',
      to: `Day ${REFUND_DAYS}`,
    },
  },
  faq: {
    title: 'Plain answers',
    body: [`Still unsure? Write to `, CONTACT, ' and a person replies within one working day.'],
    all: 'All questions',
  },
};

export const faqs = [
  {
    q: 'Do I need to know anything first?',
    a: 'No. Each guide starts from zero and explains every word the first time it shows up.',
  },
  {
    q: 'Which devices can I read on?',
    a: 'Any phone, tablet or computer. The PDF opens everywhere; the EPUB is for e-readers and book apps like Apple Books or Google Play Books. Both use large type.',
  },
  {
    q: 'How do I get my guides?',
    a: 'Right after you pay, the thank-you page opens your library, and we email you the same link. No account and no password.',
  },
  {
    q: 'What if a guide does not help?',
    a: `Email us within ${REFUND_DAYS} days of buying and we refund that guide in full. No questions.`,
  },
  {
    q: 'Is my card safe?',
    a: 'You type your card on the secure payment page of 2thx, our payment provider. Card details never reach BookByteBay; we only see that the payment went through.',
  },
  {
    q: 'Can I really pick any five?',
    a: `Yes. Any five of the ${COUNT} guides, from any bay. Every five guides in your cart cost ${FIVE} together.`,
  },
];

// FICTÍCIO: perguntas extras da página /faq.
export const moreFaqs = [
  { q: 'Is this a subscription?', a: 'No. You pay once and keep the files. Nothing renews.' },
  {
    q: 'Can I buy a guide for someone else?',
    a: 'Yes. Buy it with your email, then forward the files or print the PDF for them. The guides are written to be handed over.',
  },
  {
    q: 'iPhone or Android?',
    a: 'Both. When the steps differ, the page shows them side by side, so the same guide works for the whole family.',
  },
  {
    q: 'What if my phone changes after an update?',
    a: 'When a change matters, we update the guide and the new file appears in your library at no cost.',
  },
];

export const faqPage = {
  eyebrow: 'FAQ',
  title: 'Plain answers',
  body: home.faq.body,
};

export const stickyBar = {
  label: `Any five, ${FIVE}`,
  count: (n: number) => `${Math.min(n, PACK_SIZE)} of ${PACK_SIZE} bays filled`,
  cta: 'Checkout',
  choose: 'Choose a guide',
};

export const catalogPage = {
  eyebrow: 'Catalog',
  title: 'Twelve guides. Four bays.',
  body: `Filter by area, eject a bay to read its summary, and slot what you need into your cart. ${ONE} each, any five for ${FIVE}.`,
  filterLabel: 'Filter by area',
  all: 'All',
  showing: (n: number) => `Showing ${n} of ${COUNT}`,
  empty: 'No guides in this bay yet.',
  emptyCta: 'Show all guides',
};

export const titlePage = {
  back: 'Catalog',
  pages: `${PAGES} pages · six chapters · checklist on p. ${CHECKLIST_PAGE}`,
  add: (p: string) => `Add to cart · ${p}`,
  inCart: 'In your cart',
  remove: 'Remove',
  pack: 'Make it part of a five-pack',
  sample: 'Open the free sample',
  sampleMeta: 'PDF, 6 pages',
  contents: 'What is inside',
  checklist: 'One-page checklist',
  readTitle: (n: number) => `A page from chapter ${n}`,
  chapter: (n: number) => `Chapter ${n}`,
  formats: {
    title: 'What you get',
    rows: [
      ['Formats', 'PDF + EPUB'],
      ['Length', `${PAGES} pages, large type`],
      ['Reads on', 'Phone, tablet, computer, e-reader'],
      ['Delivery', 'Right after checkout, by link and email'],
      ['Refund', `${REFUND_DAYS} days, no questions`],
    ] as [string, string][],
  },
  more: (area: string) => `More from ${area}`,
};

export const fivePackPage = {
  eyebrow: 'Five-pack',
  title: `Any five guides for ${FIVE}.`,
  body: `Slot in the five you need from any bay. Five guides cost ${FIVE} together instead of ${usd(PRICE_PER_TITLE * PACK_SIZE)}.`,
  status: {
    empty: 'Pick five guides to fill the pack.',
    some: (left: number) => `Pick ${left} more to fill the pack.`,
    full: 'Five-pack complete.',
    over: (extra: number) =>
      `Your pack is full. ${extra === 1 ? 'The extra guide is' : `The ${extra} extra guides are`} ${ONE} each, or fill another five for ${FIVE}.`,
  },
  slotIn: 'Slot in',
  slotted: 'Slotted',
  toggleA11y: (title: string, on: boolean) => (on ? `Remove ${title} from your pack` : `Add ${title} to your pack`),
  cta: 'Checkout',
  incomplete: 'Fill all five to check out at the pack price, or',
  cartLink: 'buy what you picked',
};

export const cartPage = {
  eyebrow: 'Cart',
  title: 'Your cart',
  empty: 'Your cart is empty.',
  emptyBody: 'Pick a guide from the board, or fill a five-pack.',
  emptyCta: 'Choose a guide',
  remove: (title: string) => `Remove ${title}`,
  removeLabel: 'Remove',
  pack: (n: number) => (n === 1 ? 'Five-pack' : `Five-pack × ${n}`),
  singles: (n: number) => (n === 1 ? 'One guide' : `${n} single guides`),
  total: 'Total',
  nudge: (left: number, now: string) =>
    `Add ${left} more ${left === 1 ? 'guide' : 'guides'} and pay ${FIVE} for all five (now ${now}).`,
  nudgeCta: 'Fill your five-pack',
  checkout: 'Checkout',
  keep: 'Keep browsing',
  foot: `One-time payment. ${REFUND_DAYS}-day refund.`,
};

export const checkout = {
  back: 'Back to cart',
  packLabel: 'Five-pack',
  label: (packs: number, singles: number) => {
    const parts = [];
    if (packs) parts.push(packs === 1 ? 'Five-pack' : `${packs} five-packs`);
    if (singles) parts.push(singles === 1 ? 'one guide' : `${singles} guides`);
    const s = parts.join(' + ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  },
  total: 'Total',
  foot: `One-time payment. ${REFUND_DAYS}-day refund.`,
  showOrder: (total: string) => `Show order · ${total}`,
  title: 'Pay with card',
  body: 'You type your card on the secure page of 2thx, our payment provider. Your guides and receipt go to the email you use there.',
  pay: (total: string) => `Pay ${total}`,
  retry: (total: string) => `Try again, pay ${total}`,
  processing: 'Opening secure checkout…',
  secure: 'Secure checkout by 2thx · Card details never reach BookByteBay',
  network: 'We could not reach the payment network. Your card was not charged. Check your connection and try again.',
  declined: 'Your card was declined. No money was taken. Try another card, or ask your bank why.',
  terms: ['By paying you agree to the ', 'terms', ' and the ', `${REFUND_DAYS}-day refund`, '.'],
  empty: {
    title: 'Nothing to pay for yet.',
    body: 'Your cart is empty. Pick a guide or fill a five-pack first.',
    cta: 'Choose a guide',
  },
};

export const thanks = {
  eyebrow: (ref: string, total?: string) => (total ? `Order ${ref} · Paid ${total}` : `Order ${ref} · Paid`),
  title: 'Your guides are in the bay.',
  body: 'We also emailed the download links to the address you paid with. If nothing arrives in five minutes, check spam, or open My library with the same email.',
  cta: 'Open my library',
  back: 'Back to the board',
  baysA11y: 'Guides in this order',
  none: {
    eyebrow: 'Order',
    title: 'No order found.',
    body: 'This page opens after a payment. If you already paid, your guides are in your library: use the email you paid with.',
    cta: 'Back to the board',
  },
};

export const access = {
  eyebrow: 'My library',
  cartridge: { label: 'My bay', title: 'Your library' },
  signIn: {
    title: 'Back to your guides',
    body: 'Type the email you used to pay. We send a link that opens your library. No password to remember.',
    label: 'Email you used to pay',
    placeholder: 'you@example.com',
    hint: 'Check spam if the link does not arrive.',
    errorEmpty: 'Type the email you used to pay.',
    errorAt: 'Add the part after the @, like example.com.',
    errorFormat: 'That does not look like an email. Check for a typo.',
    submit: 'Email me a link',
    sending: 'Sending…',
    note: 'The link works for 24 hours',
  },
  sent: {
    title: 'Check your email',
    body: (email: string) =>
      `If ${email} bought a guide here, a link to your library is on its way. It works for 24 hours.`,
    demo: 'Open the demo library',
    other: 'Use another email',
  },
  expired: {
    title: 'This link has expired',
    body: 'Library links work for 24 hours. Type your email again and we will send a fresh one.',
  },
};

export const library = {
  eyebrow: (email: string, n: number) => [email, `${n} ${n === 1 ? 'guide' : 'guides'}`].filter(Boolean).join(' · '),
  title: 'Your library',
  body: 'Tap a bay to download. PDF opens on any device; EPUB is for e-readers and book apps.',
  ready: 'PDF · EPUB',
  preparingBay: 'Preparing…',
  preparing: (done: number, total: number) => `Preparing ${done} of ${total} files`,
  preparingBody: 'About a minute. This page updates by itself.',
  pdf: 'PDF',
  epub: 'EPUB',
  download: (fmt: string, title: string) => `Download ${title} as ${fmt}`,
  starting: 'Starting…',
  done: 'Downloaded',
  failed: 'Try again',
  failNote: 'The file did not download. Check your connection and try again; your link still works.',
  close: 'Close',
  add: 'Add more guides',
  signOut: 'Sign out',
  empty: {
    title: 'Your library is empty.',
    body: 'Guides you buy with this email show up here, ready to download.',
    cta: 'Back to the board',
  },
};

export const notFound = {
  eyebrow: 'Bay 404',
  title: 'This bay is empty.',
  body: 'The page you wanted is not here. It may have moved, or the link has a typo.',
  cta: 'Back to the board',
  alt: 'Open my library',
};

export const footer = {
  tagline: 'Tech for beginners, one small book at a time.',
  legal: `© 2026 ${BRAND}. Card payments processed by 2thx.`,
  guides: 'Guides',
  help: 'Help',
  links: [
    { label: 'FAQ', href: '/faq' },
    { label: `${REFUND_DAYS}-day refund`, href: '/refund' },
    { label: 'My library', href: '/access' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Contact', href: `mailto:${CONTACT}` },
  ],
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 11, 2026';

// FICTÍCIO: textos legais-modelo; revisão jurídica pendente antes de publicar.
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `Each guide is a digital mini-ebook of ${PAGES} pages, sold for ${ONE} (USD), or any five for ${FIVE}. You receive a PDF and an EPUB through your online library.`,
      },
      {
        h: 'Your license',
        p: 'You may read, print and keep the files for personal use on any of your devices, and print a copy for a family member. Please do not resell or share the files publicly.',
      },
      {
        h: 'Payment',
        p: 'Payments are processed by 2thx in US dollars, by card only, as a single one-time payment. We never receive or store your card number.',
      },
      {
        h: 'Plain guidance, not professional support',
        p: 'The guides explain everyday technology in general terms. For a problem with a specific account, device or bank, contact that company directly.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Only the email you pay with and the guides you bought, to deliver the files, send your receipt and open your library. Card details stay with our payment provider, 2thx.',
      },
      {
        h: 'What stays on your device',
        p: 'Your cart is saved in your browser for up to 30 days so it is still there when you come back. It never leaves your device until you check out.',
      },
      {
        h: 'Cookies and analytics',
        p: 'No advertising cookies. If we measure visits, we use a tool without third-party cookies and only count pages and clicks, never who you are.',
      },
      { h: 'Your choices', p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund',
    title: `${REFUND_DAYS}-day refund, no questions`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of buying, from the email you paid with, and tell us which guide did not help.`,
      },
      {
        h: 'Single guides and five-packs',
        p: `A single guide is refunded at ${ONE}. In a five-pack, each guide counts as ${usd(PACK_PRICE / PACK_SIZE, true)}, so you can return one and keep the other four.`,
      },
      {
        h: 'What happens next',
        p: 'We refund the same card. Banks usually show it within 5 to 10 business days.',
      },
    ],
  },
};

/** Texto alternativo das fotos (src/assets/photos, créditos em CREDITS.md). */
export const photoAlt = {
  sample: 'Someone curled up in an armchair, reading a book on an e-reader',
  forWho: 'Older hands typing on a laptop keyboard',
  faq: 'Two hands typing on a white keyboard next to a wireless mouse on a bright desk',
  areas: {
    'getting-started': 'Hands holding a smartphone and tapping an app on the home screen',
    safety: 'Two brass padlocks locked onto a blue metal fence',
    cloud: 'An open family photo album full of old black-and-white prints',
    'money-online': 'Bank and credit cards tucked into a leather wallet',
  } as Record<string, string>,
};
