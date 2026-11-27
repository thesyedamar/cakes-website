// Helper to generate smooth closed 8-node cubic Bezier organic blob SVG paths (600x600 viewBox)
// All paths share the exact same command count so GSAP interpolates `d` attributes smoothly.
function makeBlobPath(radii, cx = 300, cy = 300) {
  const n = radii.length;
  const pts = radii.map((r, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, a];
  });
  const handle = (4 / 3) * Math.tan(Math.PI / (2 * n));
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % n];
    const r0 = radii[i];
    const r1 = radii[(i + 1) % n];
    const d0 = r0 * handle;
    const d1 = r1 * handle;
    const c1x = p0[0] - Math.sin(p0[2]) * d0;
    const c1y = p0[1] + Math.cos(p0[2]) * d0;
    const c2x = p1[0] + Math.sin(p1[2]) * d1;
    const c2y = p1[1] - Math.cos(p1[2]) * d1;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

export const BLOB_DROP_PATH = makeBlobPath([24, 24, 24, 24, 24, 24, 24, 24]);

export const flavours = [
  {
    id: 'strawberry',
    name: 'Strawberry',
    swahiliName: 'Stroberi ya Limuru',
    tagline: 'Sun-ripened Limuru berries & whipped mascarpone',
    description:
      'Tender vanilla bean sponge layered with highland strawberry compote, whipped mascarpone cream, and hand-picked Limuru berries.',
    price: 4200,
    c1: '#c21f3a',
    c2: '#e23a56',
    tint: '#fde6e8',
    tint2: '#f7b9c1',
    onAccent: '#ffffff',
    image: '/images/cake-strawberry.webp',
    image640: '/images/cake-strawberry-640.webp',
    blob1: makeBlobPath([238, 206, 248, 212, 240, 198, 252, 214]),
    blob2: makeBlobPath([254, 224, 216, 252, 222, 244, 214, 248]),
    ingredients: {
      crust: 'Buttermilk vanilla bean genoise brushed with warm rosewater syrup',
      cream: 'Cultured highland mascarpone whipped with white chocolate ganache',
      fruit: 'Whole sweet strawberries harvested at dawn in Limuru',
      origin: 'Limuru berry smallholders & Kiambu dairy farms',
    },
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    swahiliName: 'Kiwi na Pistachio',
    tagline: 'Bright kiwi ribbons & roasted pistachio crumb',
    description:
      'Light almond-pistachio sponge filled with tart kiwi curd, chantilly cream, and crisp crushed green pistachios.',
    price: 4500,
    c1: '#6b8f1e',
    c2: '#8fb62f',
    tint: '#eef5dc',
    tint2: '#d9eaa9',
    onAccent: '#1b0f0b',
    image: '/images/cake-kiwi.webp',
    image640: '/images/cake-kiwi-640.webp',
    blob1: makeBlobPath([224, 250, 208, 244, 218, 254, 204, 238]),
    blob2: makeBlobPath([244, 216, 252, 222, 248, 214, 250, 226]),
    ingredients: {
      crust: 'Toasted pistachio & almond meal sponge with cold-pressed macadamia oil',
      cream: 'Silky lime-scented chantilly and cool cream cheese frosting',
      fruit: 'Freshly sliced emerald kiwi rosettes glazed in citrus syrup',
      origin: 'Tigoni orchards & Rift Valley macadamia growers',
    },
  },
  {
    id: 'lemon',
    name: 'Lemon',
    swahiliName: 'Limau ya Dhahabu',
    tagline: 'Slow-cooked Kenyan lemon curd & torched meringue',
    description:
      'Zesty golden lemon sponge soaked in citrus drizzle, layered with velvet lemon curd and lightly toasted Swiss meringue.',
    price: 3900,
    c1: '#c98d0a',
    c2: '#e8ab1f',
    tint: '#fdf3d8',
    tint2: '#f9dc8f',
    onAccent: '#1b0f0b',
    image: '/images/cake-lemon.webp',
    image640: '/images/cake-lemon-640.webp',
    blob1: makeBlobPath([248, 214, 232, 252, 206, 242, 226, 248]),
    blob2: makeBlobPath([220, 252, 244, 210, 250, 228, 238, 214]),
    ingredients: {
      crust: 'Brown-butter citrus sponge studded with freshly grated lemon zest',
      cream: 'Caramelized honey Swiss meringue & delicate elderflower cream',
      fruit: 'Bright yellow lemons simmered into glossy house curd & candied wheels',
      origin: 'Machakos citrus groves & Mount Kenya wildflower honey',
    },
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    swahiliName: 'Chokoleti Nyeusi',
    tagline: '70% East African dark ganache & AA espresso',
    description:
      'Rich cocoa-espresso sponge cloaked in a mirror-smooth 70% dark chocolate ganache, piped buttercream, and roasted cacao nibs.',
    price: 4600,
    c1: '#4a2618',
    c2: '#6b3a26',
    tint: '#f3e7df',
    tint2: '#dcc0ad',
    onAccent: '#ffffff',
    image: '/images/cake-chocolate.webp',
    image640: '/images/cake-chocolate-640.webp',
    blob1: makeBlobPath([214, 244, 248, 208, 236, 250, 216, 234]),
    blob2: makeBlobPath([246, 222, 216, 250, 232, 212, 248, 238]),
    ingredients: {
      crust: 'Fudgy Dutch-process cocoa sponge steeped with Kenyan AA espresso',
      cream: 'Whipped dark chocolate fudge buttercream with sea salt',
      fruit: 'Roasted Ugandan cacao nibs & dark chocolate curls',
      origin: 'Bundibugyo single-origin cacao & Nyeri highland coffee',
    },
  },
  {
    id: 'mango',
    name: 'Mango',
    swahiliName: 'Embe la Ngowe',
    tagline: 'Coastal Ngowe mango mousse & passionfruit seeds',
    description:
      'Airy coconut-vanilla sponge filled with velvety Ngowe mango mousse, tangy passionfruit glaze, and toasted coconut ribbons.',
    price: 4300,
    c1: '#d9760f',
    c2: '#f2941f',
    tint: '#fdeedb',
    tint2: '#f9c98a',
    onAccent: '#1b0f0b',
    image: '/images/cake-mango.webp',
    image640: '/images/cake-mango-640.webp',
    blob1: makeBlobPath([250, 220, 214, 246, 242, 204, 238, 222]),
    blob2: makeBlobPath([218, 246, 240, 220, 216, 254, 224, 244]),
    ingredients: {
      crust: 'Tender coconut-milk sponge toasted with fresh coastal desiccated coconut',
      cream: 'Silky Ngowe mango mousse folded with whipped cream',
      fruit: 'Sweet Malindi Ngowe mango ribbons & aromatic purple passionfruit',
      origin: 'Kilifi coastal mango farms & Thika passionfruit orchards',
    },
  },
  {
    id: 'berry',
    name: 'Berry',
    swahiliName: 'Beri za Nyanda za Juu',
    tagline: 'Highland blackberries, blueberries & hibiscus swirl',
    description:
      'Velvet sponge marbled with tart hibiscus-blackberry compote, violet berry buttercream rosettes, and fresh highland berries.',
    price: 4700,
    c1: '#5a1f66',
    c2: '#7c2e8a',
    tint: '#efe4f3',
    tint2: '#d5b5e0',
    onAccent: '#ffffff',
    image: '/images/cake-berry.webp',
    image640: '/images/cake-berry-640.webp',
    blob1: makeBlobPath([232, 250, 222, 212, 252, 230, 206, 244]),
    blob2: makeBlobPath([244, 208, 246, 236, 214, 244, 248, 218]),
    ingredients: {
      crust: 'Almond-yogurt sponge infused with dried crimson hibiscus petals',
      cream: 'Violet blackberry Swiss buttercream & cool mascarpone swirl',
      fruit: 'Plump highland blackberries, blueberries & crushed berry coulis',
      origin: 'Nanyuki & Mount Kenya berry slopes',
    },
  },
];

export const story = {
  eyebrow: 'Our story',
  headline: 'Baked at dawn in Kilimani, wrapped like a gift.',
  lead:
    'In Swahili, Zawadi means gift. Since 2014, our small Nairobi pastry kitchen has treated every torte as a keepsake worth sharing around a table.',
  image: '/images/bakery-story-kitchen.webp',
  image640: '/images/bakery-story-kitchen-640.webp',
  points: [
    {
      title: 'Baked the same morning',
      body: 'Ovens switch on at 4:30am so every sponge, curd, and ganache leaves our bench hours before your celebration.',
    },
    {
      title: 'Fruit from Kenyan farms',
      body: 'Ngowe mangoes from Kilifi, strawberries from Limuru, and wildflower honey from Mount Kenya — picked in season.',
    },
    {
      title: 'Made from scratch',
      body: 'Zero boxed mixes or artificial stabilizers. Real cultured butter, farm eggs, and slow-simmered fruit compotes.',
    },
  ],
  stats: [
    { value: 2014, suffix: '', label: 'baking since', prefix: '' },
    { value: 6, suffix: '', label: 'signature flavours', prefix: '' },
    { value: 24, suffix: 'h', label: 'notice for custom orders', prefix: '' },
  ],
};

export const menuTabs = ['All', 'Birthday', 'Wedding', 'Custom'];

export const menu = [
  {
    id: 'menu-strawberry-torte',
    name: 'Limuru Strawberry Torte',
    category: 'Birthday',
    flavourId: 'strawberry',
    servings: '10–12 slices',
    weight: '1.5 kg',
    price: 4200,
    description: 'Whipped mascarpone rosettes over vanilla sponge and fresh Limuru strawberries.',
    image: '/images/cake-strawberry.webp',
    image640: '/images/cake-strawberry-640.webp',
    isRoundCutout: true,
  },
  {
    id: 'menu-birthday-drip',
    name: 'Salted Caramel & Berry Party',
    category: 'Birthday',
    flavourId: 'strawberry',
    servings: '14–16 slices',
    weight: '2 kg',
    price: 5400,
    description: 'Tall two-layer vanilla bean celebration cake with golden caramel drip and garden berries.',
    image: '/images/cake-birthday-celebration.webp',
    image640: '/images/cake-birthday-celebration-640.webp',
    isRoundCutout: false,
  },
  {
    id: 'menu-mango-torte',
    name: 'Ngowe Mango Passion Torte',
    category: 'Birthday',
    flavourId: 'mango',
    servings: '10–12 slices',
    weight: '1.5 kg',
    price: 4300,
    description: 'Silky coastal mango mousse, fresh passionfruit seeds, and toasted coconut ribbons.',
    image: '/images/cake-mango.webp',
    image640: '/images/cake-mango-640.webp',
    isRoundCutout: true,
  },
  {
    id: 'menu-garden-wedding',
    name: 'Karen Garden Three-Tier',
    category: 'Wedding',
    flavourId: 'lemon',
    servings: '65–80 guests',
    weight: '6.5 kg',
    price: 26500,
    description: 'Naked Swiss meringue buttercream finished with white garden roses, eucalyptus, and berries.',
    image: '/images/cake-tiered-wedding.webp',
    image640: '/images/cake-tiered-wedding-640.webp',
    isRoundCutout: false,
  },
  {
    id: 'menu-elderflower-wedding',
    name: 'Chamomile Two-Tier Blossom',
    category: 'Wedding',
    flavourId: 'lemon',
    servings: '35–45 guests',
    weight: '4 kg',
    price: 16800,
    description: 'Lemon curd and elderflower sponge dressed in pastel buttercream swirls and chamomile.',
    image: '/images/occasion-baby-shower.webp',
    image640: '/images/occasion-baby-shower-640.webp',
    isRoundCutout: false,
  },
  {
    id: 'menu-chocolate-espresso',
    name: 'Nyeri Espresso Ganache Torte',
    category: 'Custom',
    flavourId: 'chocolate',
    servings: '10–12 slices',
    weight: '1.5 kg',
    price: 4600,
    description: 'Single-origin dark chocolate mirror glaze, cocoa buttercream rose, and roasted nibs.',
    image: '/images/cake-chocolate.webp',
    image640: '/images/cake-chocolate-640.webp',
    isRoundCutout: true,
  },
  {
    id: 'menu-kiwi-pistachio',
    name: 'Tigoni Kiwi Pistachio Torte',
    category: 'Custom',
    flavourId: 'kiwi',
    servings: '10–12 slices',
    weight: '1.5 kg',
    price: 4500,
    description: 'Vibrant kiwi spirals over crushed pistachio sponge and light citrus chantilly.',
    image: '/images/cake-kiwi.webp',
    image640: '/images/cake-kiwi-640.webp',
    isRoundCutout: true,
  },
  {
    id: 'menu-berry-hibiscus',
    name: 'Highland Berry Hibiscus Torte',
    category: 'Custom',
    flavourId: 'berry',
    servings: '10–12 slices',
    weight: '1.5 kg',
    price: 4700,
    description: 'Swirled blackberry-hibiscus compote crowned with fresh berries and violet rosettes.',
    image: '/images/cake-berry.webp',
    image640: '/images/cake-berry-640.webp',
    isRoundCutout: true,
  },
  {
    id: 'menu-spiced-fig',
    name: 'Festive Fig & Cacao Torte',
    category: 'Custom',
    flavourId: 'chocolate',
    servings: '12–14 slices',
    weight: '1.8 kg',
    price: 5200,
    description: 'Warm spiced dark chocolate, roasted figs, pistachios, and subtle edible gold leaf.',
    image: '/images/occasion-eid-christmas.webp',
    image640: '/images/occasion-eid-christmas-640.webp',
    isRoundCutout: false,
  },
];

export const occasions = [
  {
    id: 'occ-birthdays',
    title: 'Birthdays',
    swahili: 'Siku ya Kuzaliwa',
    caption: 'Candles, tall berry layers & custom hand-lettered plaques',
    tab: 'Birthday',
    image: '/images/cake-birthday-celebration.webp',
    image640: '/images/cake-birthday-celebration-640.webp',
  },
  {
    id: 'occ-weddings',
    title: 'Weddings',
    swahili: 'Harusi',
    caption: 'Two & three-tier garden cakes delivered and styled on site',
    tab: 'Wedding',
    image: '/images/cake-tiered-wedding.webp',
    image640: '/images/cake-tiered-wedding-640.webp',
  },
  {
    id: 'occ-anniversaries',
    title: 'Anniversaries',
    swahili: 'Kumbukumbu',
    caption: 'Intimate 6-inch chocolate & berry tortes for quiet evenings',
    tab: 'Custom',
    image: '/images/occasion-anniversary.webp',
    image640: '/images/occasion-anniversary-640.webp',
  },
  {
    id: 'occ-baby-showers',
    title: 'Baby showers',
    swahili: 'Baraka ya Mtoto',
    caption: 'Soft pastel florals, chamomile blooms & zesty lemon curd',
    tab: 'Wedding',
    image: '/images/occasion-baby-shower.webp',
    image640: '/images/occasion-baby-shower-640.webp',
  },
  {
    id: 'occ-kids',
    title: "Kids' parties",
    swahili: 'Sherehe za Watoto',
    caption: 'Low-sugar tropical mango stars & colourful fruit toppings',
    tab: 'Birthday',
    image: '/images/occasion-kids-party.webp',
    image640: '/images/occasion-kids-party-640.webp',
  },
  {
    id: 'occ-corporate',
    title: 'Corporate',
    swahili: 'Matukio ya Ofisi',
    caption: 'Tasting platters, launches & bespoke branded dessert tables',
    tab: 'Custom',
    image: '/images/occasion-corporate.webp',
    image640: '/images/occasion-corporate-640.webp',
  },
  {
    id: 'occ-eid-christmas',
    title: 'Eid & Christmas',
    swahili: 'Sikukuu',
    caption: 'Spiced fig, dark cacao & pistachio tortes for family tables',
    tab: 'Custom',
    image: '/images/occasion-eid-christmas.webp',
    image640: '/images/occasion-eid-christmas-640.webp',
  },
];

export const sizes = [
  {
    id: 'size-6',
    size: '6"',
    title: 'Petite 6-inch Torte',
    servings: '6 – 8 servings',
    weight: '1 kg',
    price: 3200,
    note: 'Ideal for intimate dinners, thank-you gifts, and anniversaries.',
    image: '/images/cake-lemon.webp',
    image640: '/images/cake-lemon-640.webp',
  },
  {
    id: 'size-8',
    size: '8"',
    title: 'Classic 8-inch Torte',
    servings: '12 – 15 servings',
    weight: '1.5 kg',
    price: 4200,
    note: 'Our signature Nairobi table size for birthdays and Sunday lunches.',
    image: '/images/cake-strawberry.webp',
    image640: '/images/cake-strawberry-640.webp',
  },
  {
    id: 'size-10',
    size: '10"',
    title: 'Generous 10-inch Torte',
    servings: '20 – 25 servings',
    weight: '2.5 kg',
    price: 6800,
    note: 'Made for family gatherings, office milestones, and garden teas.',
    image: '/images/cake-mango.webp',
    image640: '/images/cake-mango-640.webp',
  },
  {
    id: 'size-2tier',
    size: '2-tier',
    title: 'Two-Tier Celebration',
    servings: '35 – 45 servings',
    weight: '4 kg',
    price: 15500,
    note: 'Choose two complementary flavours with fresh seasonal florals.',
    image: '/images/occasion-baby-shower.webp',
    image640: '/images/occasion-baby-shower-640.webp',
  },
  {
    id: 'size-3tier',
    size: '3-tier',
    title: 'Three-Tier Centrepiece',
    servings: '70 – 90 servings',
    weight: '6.5 kg',
    price: 26500,
    note: 'Full wedding consultation, tasting box, and Nairobi venue setup.',
    image: '/images/cake-tiered-wedding.webp',
    image640: '/images/cake-tiered-wedding-640.webp',
  },
];

export const galleryItems = [
  {
    id: 'gal-1',
    type: 'cutout',
    flavourId: 'strawberry',
    label: 'Stroberi ya Limuru',
    image: '/images/cake-strawberry.webp',
    image640: '/images/cake-strawberry-640.webp',
    tint: '#fde6e8',
    accent: '#c21f3a',
  },
  {
    id: 'gal-2',
    type: 'event',
    label: 'Karen Garden Wedding',
    image: '/images/cake-tiered-wedding.webp',
    image640: '/images/cake-tiered-wedding-640.webp',
  },
  {
    id: 'gal-3',
    type: 'cutout',
    flavourId: 'mango',
    label: 'Embe la Ngowe',
    image: '/images/cake-mango.webp',
    image640: '/images/cake-mango-640.webp',
    tint: '#fdeedb',
    accent: '#d9760f',
  },
  {
    id: 'gal-4',
    type: 'event',
    label: 'Morning Pastry Bench',
    image: '/images/bakery-story-kitchen.webp',
    image640: '/images/bakery-story-kitchen-640.webp',
  },
  {
    id: 'gal-5',
    type: 'cutout',
    flavourId: 'kiwi',
    label: 'Kiwi na Pistachio',
    image: '/images/cake-kiwi.webp',
    image640: '/images/cake-kiwi-640.webp',
    tint: '#eef5dc',
    accent: '#6b8f1e',
  },
  {
    id: 'gal-6',
    type: 'event',
    label: 'Kilimani Birthday Table',
    image: '/images/cake-birthday-celebration.webp',
    image640: '/images/cake-birthday-celebration-640.webp',
  },
  {
    id: 'gal-7',
    type: 'cutout',
    flavourId: 'chocolate',
    label: 'Chokoleti Nyeusi',
    image: '/images/cake-chocolate.webp',
    image640: '/images/cake-chocolate-640.webp',
    tint: '#f3e7df',
    accent: '#4a2618',
  },
  {
    id: 'gal-8',
    type: 'event',
    label: 'Festive Fig & Cacao',
    image: '/images/occasion-eid-christmas.webp',
    image640: '/images/occasion-eid-christmas-640.webp',
  },
  {
    id: 'gal-9',
    type: 'cutout',
    flavourId: 'lemon',
    label: 'Limau ya Dhahabu',
    image: '/images/cake-lemon.webp',
    image640: '/images/cake-lemon-640.webp',
    tint: '#fdf3d8',
    accent: '#c98d0a',
  },
  {
    id: 'gal-10',
    type: 'event',
    label: 'Studio Tasting Table',
    image: '/images/occasion-corporate.webp',
    image640: '/images/occasion-corporate-640.webp',
  },
  {
    id: 'gal-11',
    type: 'cutout',
    flavourId: 'berry',
    label: 'Beri za Nyanda za Juu',
    image: '/images/cake-berry.webp',
    image640: '/images/cake-berry-640.webp',
    tint: '#efe4f3',
    accent: '#5a1f66',
  },
  {
    id: 'gal-12',
    type: 'event',
    label: 'Candlelit Anniversary',
    image: '/images/occasion-anniversary.webp',
    image640: '/images/occasion-anniversary-640.webp',
  },
];

export const offer = {
  eyebrow: 'Cake of the month',
  title: 'Double Limuru Strawberry Reserve',
  subtitle: '8-inch torte + complimentary handwritten gift card & berry macaron box',
  description:
    'This month’s harvest from Limuru arrived extra sweet. Order our signature 8-inch Strawberry Mascarpone Torte and receive a warm beeswax birthday candle, linen ribbon gift wrap, and four pistachio macarons at 15% off.',
  promoCode: 'ZAWADI15',
  originalPrice: 4900,
  price: 4165,
  flavourId: 'strawberry',
  image: '/images/cake-strawberry.webp',
  image640: '/images/cake-strawberry-640.webp',
};

export const delivery = {
  eyebrow: 'Delivery & pickup',
  headline: 'Chilled van delivery across Nairobi or warm pickup in Kilimani.',
  note: 'Every cake travels in a temperature-controlled pastry box. Same-day pickup available before 11:00am.',
  zones: [
    { zone: 'Kilimani, Kileleshwa & Lavington', window: '45 – 60 mins', fee: 350 },
    { zone: 'Westlands, Parklands & CBD', window: '60 – 75 mins', fee: 450 },
    { zone: 'Karen, Lang’ata & South C', window: '60 – 90 mins', fee: 650 },
    { zone: 'Runda, Gigiri & Muthaiga', window: '60 – 90 mins', fee: 700 },
    { zone: 'Kitisuru, Ruaka & Ridgeways', window: '75 – 100 mins', fee: 850 },
    { zone: 'Pickup at Kilimani Bakery', window: 'Ready at your slot', fee: 0 },
  ],
  pickup: {
    name: 'Zawadi Cakes — Kilimani Kitchen',
    address: 'No. 14 Argwings Kodhek Grove, Kilimani, Nairobi',
    hours: [
      { days: 'Monday – Saturday', time: '7:30am – 6:30pm' },
      { days: 'Sunday & Public Holidays', time: '9:00am – 4:00pm' },
    ],
    phone: '+254 712 480 920',
    email: 'habari@zawadicakes.co.ke',
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=Kilimani,Nairobi,Kenya&output=embed',
};

export const footerData = {
  handle: '@zawadicakes.ke',
  tagline: 'Handmade tortes & celebration cakes baked daily in Nairobi.',
  instagram: [
    { image: '/images/bakery-story-kitchen-640.webp', alt: 'Morning glazing at our Kilimani kitchen' },
    { image: '/images/cake-strawberry-640.webp', alt: 'Limuru strawberry mascarpone torte' },
    { image: '/images/cake-tiered-wedding-640.webp', alt: 'Three-tier garden wedding cake' },
    { image: '/images/cake-mango-640.webp', alt: 'Coastal Ngowe mango passionfruit torte' },
    { image: '/images/occasion-anniversary-640.webp', alt: 'Intimate chocolate torte for two' },
    { image: '/images/cake-berry-640.webp', alt: 'Highland blackberry hibiscus torte' },
  ],
  links: [
    { label: 'Our story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Occasions', href: '#occasions' },
    { label: 'Ingredients', href: '#ingredients' },
    { label: 'Sizes & tiers', href: '#sizes' },
    { label: 'Delivery', href: '#delivery' },
  ],
};

export function formatKSh(amount) {
  if (amount === 0) return 'Free';
  return `KSh ${Number(amount).toLocaleString('en-KE')}`;
}
