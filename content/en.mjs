// =====================================================================
//  SITE TEXT — ENGLISH
//  Edit the text inside quotes. Keep field names unchanged.
//  Rebuild after editing:  node build.mjs
// =====================================================================

export default {
  code: 'en',
  label: 'EN',
  langName: 'English',
  locale: 'en_US',

  tagline: 'Manufacturing, export, import and distribution in Turkmenistan',
  address: 'Ashgabat, Turkmenistan',

  nav: {
    home: 'Home',
    about: 'About us',
    yarn: 'Yarn',
    export: 'Cotton export',
    import: 'Chemicals',
    food: 'Food & FMCG',
    contacts: 'Contacts',
  },

  ui: {
    menu: 'Menu',
    close: 'Close',
    requestPrice: 'Send a request',
    learnMore: 'Learn more',
    specs: 'Specifications',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    openMap: 'Open on map',
    phone: 'Phone',
    email: 'E-mail',
    address: 'Address',
    skip: 'Skip to content',
    rights: 'All rights reserved.',
    photoPlaceholder: 'Photo coming soon',
    breadcrumbHome: 'Home',
    directions: 'Business lines',
    company: 'Company',
    legal: 'Individual entrepreneur Mammedov Begench · patent series A No. 0057643',
    downloadPdf: 'Download PDF',
  },

  docs: {
    title: 'Certificates & documents',
    lead: 'Laboratory test reports and product specifications. Official batch certificates are provided upon request.',
    requestLink: 'Request batch documents',
    yarnLab: {
      file: 'altyn-pamyk-yarn-lab-report-en.pdf',
      tag: 'Yarn · Laboratory',
      title: 'ALTYN PAMYK (Ne 21) yarn laboratory report',
      meta: 'Dated 30.10.2026 · Open-end (OE) spinning, 100% cotton',
    },
    cottonHvi: {
      file: 'umman-trade-cotton-hvi-en.pdf',
      tag: 'Cotton export · HVI',
      title: 'Cotton export range & HVI laboratory',
      meta: 'Exported cotton products and in-house HVI fibre testing',
    },
  },

  cta: {
    title: '', // заголовок блока; пусто — не показывается
    text: 'Tell us which products and volumes you need — we will prepare an offer with price and delivery terms.',
  },

  form: {
    title: 'Request',
    text: 'Fill in the form and we will get back to you within one business day.',
    name: 'Your name',
    company: 'Company',
    phone: 'Phone',
    email: 'E-mail',
    product: 'Product',
    productAny: 'Other / not sure yet',
    options: {
      yarn: 'ALTYN PAMYK yarn (OE, Ne 16 / Ne 21)',
      lint: 'Cotton linter',
      fiber: 'Cotton fibre',
      ulyuk: 'Cotton ulyuk',
      licker: 'Licker-in Waste (standard No. 7)',
      flat: 'Card Flat Strips (standard No. 11)',
      caustic: 'Caustic soda',
      ufc: 'Urea-formaldehyde concentrate (UFC)',
      food: 'Food products / FMCG',
    },
    volume: 'Volume',
    message: 'Comment',
    messagePh: 'Yarn count, quality, packaging, delivery terms…',
    submit: 'Send request',
    note: 'Your request goes straight to our inbox. We will contact you by phone or e-mail.',
    sending: 'Sending…',
    success: 'Thank you! Your request has been sent. We will contact you within one business day.',
    failed: 'The request could not be sent. Please try again or message us on WhatsApp.',
    notActivated: 'The form is not activated yet. Site owner: open the FormSubmit e-mail at sales@ummantrade.com (check Spam) and click “Activate Form”.',
    or: 'or',
    viaWhatsapp: 'Send via WhatsApp',
    subject: 'Website request',
    required: 'Please enter your name and phone number.',
  },

  directions: {
    yarn: { name: 'Yarn manufacturing', short: 'Open-end cotton yarn Ne 16 and Ne 21 under the ALTYN PAMYK brand.' },
    export: { name: 'Cotton export', short: 'Cotton linter, fibre and ulyuk from Turkmenistan for international buyers.' },
    import: { name: 'Chemical imports', short: 'Caustic soda and UFC in bulk for industrial companies.' },
    food: { name: 'Food & FMCG', short: 'Distribution of Vedrenne, Giffard and Kimbo; wholesale sugar, rice and flour.' },
  },

  home: {
    title: 'Yarn manufacturing, cotton export, imports and distribution',
    metaTitle: 'UMMAN TRADE — yarn, cotton export, imports, Turkmenistan', // заголовок для поисковиков (вкладка браузера)
    description: 'UMMAN TRADE — ALTYN PAMYK cotton yarn manufacturing, export of cotton linter and fibre, chemical imports and food distribution in Turkmenistan.',
    heroEyebrow: 'Turkmenistan',
    heroTitle: 'Manufacturing, export, import and wholesale trade',
    heroText: 'We manufacture cotton yarn, export cotton products, import chemicals for industry and develop food and FMCG distribution.',
    heroPrimary: 'Send a request',
    heroSecondary: 'Business lines',
    stats: [
      { value: '5,000 tonnes', label: 'yarn production capacity' },
      { value: '12,000 tonnes', label: 'of cotton linter exported in 2024–2025' },
      { value: 'HVI', label: 'in-house cotton testing laboratory' },
      { value: '4', label: 'business lines' },
    ],
    directionsTitle: 'Our business lines',
    directionsText: 'We combine hands-on experience, international partnerships and close attention to product quality.',
    whyTitle: 'Why partners work with us',
    why: [
      { icon: 'factory', title: 'Own manufacturing', text: 'The ALTYN PAMYK yarn mill, commissioned in 2026.' },
      { icon: 'lab', title: 'Quality laboratories', text: 'An in-house lab at the yarn mill and an HVI-equipped lab for cotton fibre testing.' },
      { icon: 'boxes', title: 'Wholesale supply', text: 'Proven bulk supply: 12,000 tonnes of cotton linter in 2024–2025.' },
      { icon: 'globe', title: 'International network', text: 'Established relationships with buyers, suppliers and manufacturers abroad.' },
      { icon: 'check', title: 'Licensed', text: 'Petrochemical products are supplied in Turkmenistan under our licence.' },
      { icon: 'handshake', title: 'Reliability', text: 'Our work is built on meeting commitments and long-term cooperation.' },
    ],
    yarnEyebrow: 'ALTYN PAMYK brand',
    yarnTitle: 'Our own yarn mill',
    yarnText: 'Open-end (OE) cotton yarn, counts Ne 16 and Ne 21. Production was set up together with Chinese engineers using modern equipment.',
    yarnLink: 'About yarn production',
  },

  about: {
    title: 'About us',
    metaTitle: 'About UMMAN TRADE — Turkmenistan', // заголовок для поисковиков (вкладка браузера)
    description: 'UMMAN TRADE is the trade mark of entrepreneur Mammedov Begench: yarn manufacturing, cotton export, chemical imports and food distribution in Turkmenistan.',
    lead: 'UMMAN TRADE is the trade mark under which entrepreneur Mammedov Begench develops manufacturing and trading businesses in Turkmenistan.',
    paragraphs: [
      'Our activities cover the manufacture and sale of cotton yarn, export of cotton products, import of chemical products, and distribution and wholesale of food and fast-moving consumer goods (FMCG).',
      'We combine hands-on experience, international partnerships and close attention to product quality.',
      'Our work is built on responsibly meeting our commitments and on long-term cooperation with customers and suppliers.',
    ],
    valuesTitle: 'Our principles',
    values: [
      { title: 'Quality', text: 'Own laboratories and product quality control.' },
      { title: 'Responsibility', text: 'We deliver on volumes, quality and deadlines.' },
      { title: 'Partnership', text: 'We build long-term relationships with customers and suppliers.' },
      { title: 'Growth', text: 'We expand our production and product portfolio.' },
    ],
    requisitesTitle: 'Company details',
    requisites: [
      ['Trade mark', 'UMMAN TRADE'],
      ['Entrepreneur', 'Mammedov Begench'],
      ['Legal basis of activity', 'patent series A No. 0057643'],
    ],
  },

  yarn: {
    title: 'ALTYN PAMYK yarn manufacturing',
    metaTitle: 'ALTYN PAMYK OE cotton yarn Ne 16, Ne 21 — UMMAN TRADE', // заголовок для поисковиков (вкладка браузера)
    description: 'ALTYN PAMYK cotton yarn: open-end (OE) spinning, Ne 16 and Ne 21, 5,000 tonnes capacity. Exclusive sales by UMMAN TRADE.',
    lead: 'Our manufacturing business is represented by cotton yarn under the ALTYN PAMYK brand.',
    paragraphs: [
      'The mill was commissioned in 2026. Its production capacity is 5,000 tonnes of yarn.',
      'The mill produces open-end (OE) cotton yarn in counts Ne 16 and Ne 21. Production was set up in cooperation with Chinese engineers using modern technology and equipment.',
      'The mill’s products are sold exclusively under the UMMAN TRADE trade mark.',
    ],
    stats: [
      { value: '2026', label: 'commissioned' },
      { value: '5,000 tonnes', label: 'production capacity' },
      { value: 'Ne 16 · 21', label: 'yarn counts' },
    ],
    specs: [
      ['Brand', 'ALTYN PAMYK'],
      ['Yarn type', 'cotton'],
      ['Spinning method', 'open-end (OE)'],
      ['Counts', 'Ne 16, Ne 21'],
      ['Production capacity', '5,000 tonnes'],
      ['Technology & equipment', 'modern'],
    ],
    features: [
      'Modern technology and equipment',
      'Production set up with Chinese engineers',
      'In-house quality control laboratory',
      'Exclusive sales through UMMAN TRADE',
    ],
    labTitle: 'Quality control',
    labText: 'Our in-house laboratory controls the quality of the yarn we produce.',
    testsTitle: 'Laboratory test results',
    testsNote: 'Mill laboratory reports dated 30 Oct 2026: C21S yarn (Ne 21), open-end spinning, 100% cotton. Individual lots may vary.',
    tests: [
      ['Linear density', '27.8 tex (Ne 21)'],
      ['Breaking force', '363.2 cN'],
      ['Tenacity', '13.1 cN/tex'],
      ['Breaking force CV', '5.8%'],
      ['Elongation at break', '5.7%'],
      ['Mass unevenness, CVm', '11.78%'],
      ['Thin places (−50%)', '2 per 1,000 m'],
      ['Thick places (+50%)', '6 per 1,000 m'],
      ['Neps (+200%)', '19 per 1,000 m'],
      ['Twist', '781 t/m, Z'],
    ],
    galleryTitle: 'The mill',
    gallery: ['Raw material preparation', 'Bale opener', 'Bale opening line', 'ALTYN PAMYK yarn', 'Open-end spinning machines', 'Spinning hall'],
  },

  export: {
    title: 'Cotton export',
    metaTitle: 'Cotton export from Turkmenistan: fibre, linter — UMMAN TRADE', // заголовок для поисковиков (вкладка браузера)
    description: 'Export of cotton fibre, ulyuk, linter, licker-in waste and card flat strips from Turkmenistan. 12,000 tonnes of linter in 2024–2025. HVI laboratory.',
    lead: 'Since 2024 our team has been exporting cotton products from Turkmenistan.',
    itemsTitle: 'What we export',
    items: [
      { key: 'fiber', illu: 'boll', name: 'Cotton fibre', text: 'The main raw material for spinning mills and the textile industry.' },
      { key: 'ulyuk', illu: 'boll', name: 'Cotton ulyuk', text: 'Lower-grade raw cotton from partially opened bolls.' },
      { key: 'lint', illu: 'bale', name: 'Cotton linter', text: 'Short fibres from cotton seeds — raw material for the cellulose, cotton wool and chemical industries.' },
      { key: 'licker', illu: 'bale', name: 'Licker-in Waste', text: 'Standard No. 7. Waste from under the licker-in of the carding machine: short fibre with trash. Raw material for cotton wool, nonwovens and fibre recycling.' },
      { key: 'flat', illu: 'bale', name: 'Card Flat Strips', text: 'Standard No. 11. Fibrous waste stripped from the flats of the carding machine. Raw material for waste-spun yarn, cotton wool and nonwovens.' },
    ],
    stats: [
      { value: '2024', label: 'export operations began' },
      { value: '12,000 tonnes', label: 'of cotton linter exported in 2024–2025' },
    ],
    paragraphs: [
      'In 2024–2025 we exported 12,000 tonnes of cotton linter. Our hands-on experience and established trade relationships allow us to organise bulk shipments for international buyers.',
    ],
    labTitle: 'HVI laboratory',
    labText: 'Our own laboratory, equipped with an HVI system, tests cotton fibre and determines its quality characteristics.',
    photoLabel: 'Cotton linter',
  },

  import: {
    title: 'Chemical imports',
    metaTitle: 'Caustic soda and UFC wholesale in Turkmenistan — UMMAN TRADE', // заголовок для поисковиков (вкладка браузера)
    description: 'Bulk imports of caustic soda and urea-formaldehyde concentrate (UFC) into Turkmenistan for industrial companies.',
    lead: 'We import chemical products into Turkmenistan in bulk for industrial companies.',
    itemsTitle: 'Products',
    items: [
      { key: 'caustic', name: 'Caustic soda', text: 'Sodium hydroxide — used in the chemical, textile, oil refining and other industries.' },
      { key: 'ufc', name: 'Urea-formaldehyde concentrate (UFC)', text: 'Used in the production of urea and urea-formaldehyde resins.' },
    ],
    licenseTitle: 'Licence',
    licenseText: 'Petrochemical products are supplied within Turkmenistan under our existing licence.',
  },

  food: {
    title: 'Food & FMCG',
    metaTitle: 'Food and FMCG wholesale in Turkmenistan — UMMAN TRADE', // заголовок для поисковиков (вкладка браузера)
    description: 'Distribution and wholesale of food, beverages and FMCG in Turkmenistan: Vedrenne, Giffard, Kimbo; sugar, rice, flour.',
    lead: 'Under the UMMAN TRADE trade mark we develop distribution and wholesale of food, beverages and everyday consumer goods.',
    brandsTitle: 'Brands in our portfolio',
    brandsText: 'Our portfolio includes the French brands Vedrenne and Giffard and the Italian coffee brand Kimbo.',
    brands: [
      { name: 'Vedrenne', origin: 'France' },
      { name: 'Giffard', origin: 'France' },
      { name: 'Kimbo', origin: 'Italy · coffee' },
    ],
    staplesTitle: 'Staple foods',
    staplesText: 'A separate line of business is the supply and wholesale of staple foods.',
    staples: [
      { name: 'Sugar', origin: 'Iraq, Azerbaijan' },
      { name: 'Rice', origin: 'Iraq, Azerbaijan' },
      { name: 'Flour', origin: 'Russia, Kazakhstan' },
    ],
    closing: 'We focus on product quality, reliable supply and long-term relationships with our trading partners.',
  },

  contacts: {
    title: 'Contacts',
    metaTitle: 'Contact UMMAN TRADE — Ashgabat, Turkmenistan', // заголовок для поисковиков (вкладка браузера)
    description: 'Contact UMMAN TRADE: phone, WhatsApp, e-mail. Requests for yarn, cotton products, chemicals and food products.',
    lead: 'Get in touch in the way that suits you, or send a request — we will answer your questions and prepare a commercial offer.',
  },

  notFound: {
    title: 'Page not found',
    text: 'It may have been moved or deleted.',
    back: 'Back to home',
  },
};
