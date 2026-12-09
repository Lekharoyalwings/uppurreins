// UP Purreins & Purreins Frequency - Central Data Store
// Curated pure-living catalog: Heirloom Quilts & Throws and Coconut Milk 3D Soaps

const BRAND_CONFIG = {
  brandName: "UP Purreins",
  companyName: "Purreins Frequency",
  tagline: "Purreins Frequency, waves of raw & real resources.",
  description: "Handcrafted heirloom quilts and throws with wild silk cotton, and 120g coconut milk 3D soaps with sun-dried whole farm leaves.",
  currency: "INR",
  currencySymbol: "INR ",
  phone: "+91 72042 71822",
  whatsappNumber: "917204271822",
  email: "look@uppurreins.com",
  wholesaleEmail: "look@uppurreins.com",
  dachEmail: "dach@uppurreins.com",
  address: "347/A Royalwings Nilayam, Kallapara, Sadak road, Kizhakkambalam, Oorakadu, Kunnathunad, Ernakulam 683562",
  hours: "Every Day: 07:00 – 17:00",
  bankDetails: {
    accountName: "Purreins Frequency",
    accountNumber: "Contact for Account No",
    bankName: "Direct Bank Transfer",
    ifscCode: "Contact for IFSC",
    branch: "Ernakulam",
    accountType: "Current Account",
    paymentLink: "" // Add direct payment link URL here
  },
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    pinterest: "https://pinterest.com"
  }
};

const CATEGORIES = [
  { id: "all", name: "All Offerings", name_de: "Alle Angebote", icon: "sparkles" },
  { id: "quilts", name: "Artisanal Quilt Rolls", name_de: "Handgefertigte Steppdecken", icon: "scissors" },
  { id: "soaps", name: "Coconut Soaps", name_de: "Kokosseifen", icon: "droplets" }
];

// Master 6 Pastel Colorways Palette & Signature Nature Prints
const PASTEL_COLORWAYS = [
  { id: "lavender", name: "Pastel Lavender", name_de: "Pastell-Lavendel", motif: "Dreamy Clouds", motif_de: "Traumwolken", hex: "#D8CCE4", image: "assets/images/lookbook-lavender-clouds.jpg" },
  { id: "bluegrey", name: "Pastel Misty Blue-Grey", name_de: "Pastell-Nebelblau-Grau", motif: "Crescent Moons", motif_de: "Mondsicheln", hex: "#C6D2DC", image: "assets/images/lookbook-bluegrey-moons.jpg" },
  { id: "pink",     name: "Pastel Blush Pink", name_de: "Pastell-Zartrosa", motif: "Gentle Swirls", motif_de: "Sanfte Wirbel", hex: "#F0C4CE", image: "assets/images/lookbook-pink-swirls.jpg" },
  { id: "mint",     name: "Pastel Mint Green", name_de: "Pastell-Minzgrün", motif: "Minimalist Trees", motif_de: "Minimalistische Bäume", hex: "#C5E0C2", image: "assets/images/lookbook-mint-trees.jpg" },
  { id: "peach",    name: "Pastel Peach", name_de: "Pastell-Pfirsich", motif: "Radiant Suns", motif_de: "Strahlende Sonnen", hex: "#F4C6A8", image: "assets/images/lookbook-peach-suns.jpg" },
  { id: "yellow",   name: "Pastel Butter Yellow", name_de: "Pastell-Buttergelb", motif: "Five-Pointed Stars", motif_de: "Fünfzackige Sterne", hex: "#F4E098", image: "assets/images/lookbook-yellow-stars.jpg" }
];

const ADULT_QUILT_COLORWAYS = [
  { id: "lavender", name: "Pastel Lavender", name_de: "Pastell-Lavendel", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#D8CCE4", image: "assets/images/adult-quilt-solid-lavender.jpg" },
  { id: "bluegrey", name: "Pastel Misty Blue-Grey", name_de: "Pastell-Nebelblau-Grau", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#C6D2DC", image: "assets/images/adult-quilt-solid-bluegrey.jpg" },
  { id: "pink",     name: "Pastel Blush Pink", name_de: "Pastell-Zartrosa", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#F0C4CE", image: "assets/images/adult-quilt-solid-blush.jpg" },
  { id: "mint",     name: "Pastel Mint Green", name_de: "Pastell-Minzgrün", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#C5E0C2", image: "assets/images/adult-quilt-solid-mint.jpg" },
  { id: "peach",    name: "Pastel Peach", name_de: "Pastell-Pfirsich", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#F4C6A8", image: "assets/images/adult-quilt-solid-peach.jpg" },
  { id: "yellow",   name: "Pastel Butter Yellow", name_de: "Pastell-Buttergelb", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#F4E098", image: "assets/images/adult-quilt-solid-yellow.jpg" }
];

const PRODUCTS = [
  // COCONUT MILK SOAPS (Sculptural 3D Bubble Cubes • 3x3 rounded spheres all around, wrapped in plain unbranded organic paper stating ONLY the botanical name with NO word 'Soap', tied with seed-flecked cotton thread)
  {
    id: "soap-curd",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Skulpturale 3D-Bubble-Cube-Seife, im Kaltverfahren ausschließlich mit frischem, kaltgepresstem Kokosöl als pflegender Basis und frischer Kokosmilch hergestellt. Cremiger Elfenbeinton mit abgerundeten Kugeln für eine sanfte Massage beim Baden.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Cremiges Elfenbein",
    ingredients_de: "Reines kaltgepresstes Kokosöl (Basis), frische Kokosmilch.",
    name: "Coconut",
    name_de: "Kokos",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Creamy Ivory",
    badgeType: "featured",
    rating: 4.9,
    reviewsCount: 38,
    image: "assets/images/bubble-cube-curd.jpg?v=20261126_no_curd_v2",
    description: "Sculptural 3D bubble cube soap cold-processed solely with fresh cold-pressed coconut oil as the nourishing base and fresh farm-pressed coconut milk. Creamy ivory tone with rounded bubble spheres that double as a gentle acupressure massage bar. Aged 6 weeks for a rich, skin-softening lather.",
    ingredients: "Fresh Cold-Pressed Coconut Oil (Base), Fresh Farm-Pressed Coconut Milk.",
    benefits: ["3D bubble spheres provide a gentle, relaxing skin massage", "Rich lauric acid and plant lipids from fresh coconut milk deeply nourish and soften", "Gentle everyday lather for sensitive skin"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-banana",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus frischer Kokosmilch, Kokosöl aus einem einzigen Gut und sonnengetrockneten Bananenblättern vom eigenen Hof, im Ganzen vermahlen, ungefiltert und unversehrt.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknete & im Ganzen vermahlene Bananenblätter vom Hof.",
    name: "Banana Leaf",
    name_de: "Bananenblatt",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 42,
    image: "assets/images/bubble-cube-banana.jpg?v=1",
    description: "Generous 120g 3D bubble cube bar naturally dried without machinery, crafted from fresh coconut milk, single-estate coconut oil, and sun-dried estate banana leaves milled whole, unfiltered and intact. Gently lifts daily surface impurities while preserving your skin's natural oils and deep moisture.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Milled Farm Banana Leaves.",
    benefits: ["Whole sun-dried banana leaves milled intact and unfiltered into the bar", "Naturally dried without machinery to prevent dehydration", "Moisturizes and cleanses while preserving your skin's natural lipid barrier"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-bamboo",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus frischer Kokosmilch, Kokosöl aus einem einzigen Gut und sonnengetrockneten Bambusblättern vom eigenen Hof, im Ganzen vermahlen, ungefiltert und unversehrt.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknete & im Ganzen vermahlene Bambusblätter vom Hof.",
    name: "Bamboo Leaf",
    name_de: "Bambusblatt",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "featured",
    rating: 4.9,
    reviewsCount: 36,
    image: "assets/images/bubble-cube-bamboo.jpg?v=1",
    description: "Generous 120g 3D bubble cube bar naturally dried without machinery, crafted from fresh coconut milk, single-estate coconut oil, and sun-dried estate bamboo leaves milled whole, unfiltered and intact. Lifts daily surface impurities while locking in moisture and guarding against dryness.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Powdered Farm Bamboo Leaves.",
    benefits: ["Whole sun-dried bamboo leaves rich in natural silica smooth skin texture", "Lifts daily surface dust while protecting your skin's natural oils", "3×3 rounded spheres provide a relaxing bath massage"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-moringa",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Nährstoffreiches 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus frischer Kokosmilch, Kokosöl aus einem einzigen Gut und sonnengetrockneten Moringablättern vom eigenen Hof, im Ganzen vermahlen und ungefiltert.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknete & im Ganzen vermahlene Moringablätter vom Hof.",
    name: "Moringa Leaf",
    name_de: "Moringablatt",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "organic",
    rating: 4.9,
    reviewsCount: 29,
    image: "assets/images/bubble-cube-moringa.jpg?v=1",
    description: "Nutrient-rich 120g 3D bubble cube bar naturally dried without machinery, crafted from fresh coconut milk, single-estate coconut oil, and sun-dried estate moringa leaves milled whole and unfiltered. Moisturizes while cleansing gently and preserving your skin's natural oils.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Milled Farm Moringa Leaves.",
    benefits: ["Whole sun-dried moringa leaves milled intact and unfiltered into the bar", "Naturally dried without machinery to preserve skin-conditioning richness", "Protects natural skin oils and guards against excess dryness"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-papaya",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus frischer Kokosmilch, Kokosöl aus einem einzigen Gut und sonnengetrockneten Papayablättern vom eigenen Hof, im Ganzen vermahlen und ungefiltert.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknete & im Ganzen vermahlene Papayablätter vom Hof.",
    name: "Papaya Leaf",
    name_de: "Papayablatt",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 28,
    image: "assets/images/bubble-cube-papaya.jpg?v=1",
    description: "Generous 120g 3D bubble cube bar naturally dried without machinery, crafted from fresh coconut milk, single-estate coconut oil, and sun-dried estate papaya leaves milled whole and unfiltered. Gently lifts surface impurities while preserving your skin's natural oils and moisture.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Milled Farm Papaya Leaves.",
    benefits: ["Whole sun-dried papaya leaves milled intact and unfiltered into the bar", "Naturally dried without machinery so the bar stays conditioning and rich", "Clarifies and moisturizes while preserving natural skin oils"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-tulsi",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Beruhigendes 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus frischer Kokosmilch, Kokosöl aus einem einzigen Gut und sonnengetrockneten Krishna- & Rama-Tulsiblättern, im Ganzen vermahlen und ungefiltert.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknete & im Ganzen vermahlene Tulsiblätter vom Hof.",
    name: "Tulsi Leaf",
    name_de: "Tulsiblatt",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "organic",
    rating: 5.0,
    reviewsCount: 33,
    image: "assets/images/bubble-cube-tulsi.jpg?v=1",
    description: "Soothing 120g 3D bubble cube bar naturally dried without machinery, crafted from fresh coconut milk, single-estate coconut oil, and sun-dried Krishna & Rama tulsi leaves milled whole and unfiltered. Cleanses gently while preserving your skin's natural oils and guarding against dryness.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Milled Farm Tulsi Leaves.",
    benefits: ["Whole sun-dried tulsi leaves milled intact and unfiltered into the bar", "Naturally dried without machinery to prevent dehydration", "Calms and moisturizes while preserving your skin's natural lipid barrier"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-dry-grass",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Erdendes 120-g-3D-Bubble-Cube-Seifenstück, gefertigt mit frischer Kokosmilch, reinem Kokosöl und sonnengetrocknetem heimischem Wiesengras, im Ganzen vermahlen. Löst sanft täglichen Oberflächenschmutz und bewahrt die natürlichen Öle Ihrer Haut.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes Wiesengras",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknetes & im Ganzen vermahlenes heimisches Wiesengras.",
    name: "Dry Grass",
    name_de: "Trockengras",
    category: "soaps",
    price: 410,
    priceEUR: 4.60,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Meadow Grass",
    badgeType: "organic",
    rating: 4.8,
    reviewsCount: 24,
    image: "assets/images/bubble-cube-dry-grass.jpg?v=1",
    description: "Grounding 120g 3D bubble cube bar crafted with fresh coconut milk, pure coconut oil, and sun-dried native meadow grass powdered whole. Gently lifts daily dust while protecting your skin's natural oils and guarding against dryness.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Powdered Native Meadow Grass.",
    benefits: ["Fine whole sun-dried meadow grass gently buffs and smooths skin", "Cleanses thoroughly without stripping natural body oils", "Earthy, calming botanical bath massage"],
    inStock: true,
    isFeatured: false,
    wholesaleAvailable: true
  },
  {
    id: "soap-turmeric",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Aufhellendes 120-g-3D-Bubble-Cube-Seifenstück, gefertigt mit frischer Kokosmilch, reinem Kokosöl und sonnengetrockneter, im Ganzen vermahlener Kurkuma vom Hof. Reinigt sanft, bewahrt die natürlichen Öle der Haut und schließt Feuchtigkeit ein.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknete ganze Botanical",
    ingredients_de: "Kokosöl aus einem einzigen Gut, frische Kokosmilch, sonnengetrocknete & im Ganzen vermahlene Kurkuma.",
    name: "Turmeric",
    name_de: "Kurkuma",
    category: "soaps",
    price: 440,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Botanical",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 31,
    image: "assets/images/bubble-cube-turmeric.jpg?v=1",
    description: "Brightening 120g 3D bubble cube bar crafted with fresh coconut milk, pure coconut oil, and sun-dried, whole-powdered farm turmeric. Cleanses away surface dust while protecting your skin's natural oils and locking in soft moisture.",
    ingredients: "Pure Single-Estate Coconut Oil, Fresh Coconut Milk, Sun-Dried Whole Powdered Native Turmeric.",
    benefits: ["Wholesome sun-dried turmeric helps brighten and even skin tone", "Moisturizes and protects natural oils against excess dryness", "3×3 bubble spheres glide gently for a warming bath massage"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },


  // ARTISANAL QUILT ROLLS & ORGANIC COTTON LINEN (4 Distinct Products)
  {
    id: "quilt-heirloom-kids",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Handgefertigte einfarbige Pastell-Wolkensteppdecke für Kinder (140 × 100 cm), gefüllt mit 800 g 100 % natürlichem Ilavam Panju (reine in Tamizhnad geerntete Seidenbaumwolle) und umhüllt von ultraweichem, angerautem Köper aus natürlich gefärbten Bio-Baumwollgarnen (erhältlich in allen 6 sanften Pastelltönen: Pastell-Lavendel, Pastell-Nebelblau-Grau, Pastell-Zartrosa, Pastell-Minzgrün, Pastell-Pfirsich und Pastell-Buttergelb – unsere Steppdecken sind zu 100 % einfarbig pastellfarben, völlig unbedruckt). Der verwendete Bio-Baumwollstoff ist GOTS- und OEKO-TEX-Standard-100-zertifiziert. Inklusive handgefertigter Baumwolltasche.",
    unit_de: "140 × 100 cm • 800 g Tamizhnad Ilavam Panju • Einfarbig Pastell",
    badge_de: "800 g Seidenbaumwolle • Steppdecke für Kinder",
    ingredients_de: "100 % natürliches Ilavam Panju (800 g Seidenbaumwolle aus Tamizhnad) + Köpergewebe aus natürlich gefärbten Bio-Baumwollgarnen, GOTS- & OEKO-TEX-zertifiziert.",
    name: "Kids Heirloom Cloud Quilt (140 × 100 cm - 800g Silk-Cotton)",
    name_de: "Erbstück-Wolkensteppdecke für Kinder (140 × 100 cm)",
    category: "quilts",
    price: 8999,
    priceEUR: 169,
    wholesalePrice: 4890,
    wholesalePriceEUR: 75,
    cogs: "₹2,410 – ₹3,194 (~€30)",
    unit: "140 × 100 cm • 800g Tamizhnad Ilavam Panju • Solid Pastel",
    badge: "800g Silk-Cotton • Kids Quilt",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 16,
    image: "assets/images/lookbook-lavender-clouds.jpg?v=1",
    colorways: PASTEL_COLORWAYS,
    description: "Handcrafted solid pastel kids cloud quilt (140 × 100 cm) filled with 800g of 100% natural Ilavam Panju (pure silk cotton harvested from Tamizhnad) and encased in an ultra-soft, brushed twill weave with organic cotton yarns, naturally dyed in soothing solid pastel (available in all 6 pastel shades: Pastel Lavender, Pastel Misty Blue-Grey, Pastel Blush Pink, Pastel Mint Green, Pastel Peach, and Pastel Butter Yellow — our quilts are 100% solid pastel, completely unprinted). While the handcrafted quilt itself is not separately certified, the organic cotton fabric it is made from is GOTS and OEKO-TEX Standard 100 certified. Includes a handcrafted cotton tote bag.",
    ingredients: "Natural Ilavam Panju (800g Silk Cotton harvested from Tamizhnad) Filling + Handcrafted with Twill Weave using Naturally Dyed Organic Cotton Yarns, GOTS & OEKO-TEX Certified Organic Cotton Fabric.",
    benefits: ["Twill weave with organic cotton yarns, naturally dyed", "100% solid pastel brushed cotton with 800g pure Tamizhnad Ilavam Panju (silk cotton) filling", "Crafted from GOTS & OEKO-TEX Standard 100 certified organic fabric", "Available in all 6 soothing pastel shades • Kids size (140 × 100 cm)"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "quilt-heirloom-individual",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Meisterhafte einfarbige Pastell-Wolkensteppdecke für Erwachsene (140 × 222 cm), gefüllt mit 1,4 kg 100 % natürlichem Ilavam Panju (in Tamizhnad geerntete Seidenbaumwolle) und umhüllt von ultraweichem, angerautem Köper aus natürlich gefärbten Bio-Baumwollgarnen (erhältlich in allen 6 beruhigenden Pastelltönen: Pastell-Nebelblau-Grau, Pastell-Lavendel, Pastell-Zartrosa, Pastell-Minzgrün, Pastell-Pfirsich und Pastell-Buttergelb – unsere Steppdecken sind zu 100 % einfarbig pastellfarben, völlig unbedruckt). Der verwendete Bio-Baumwollstoff ist GOTS- und OEKO-TEX-Standard-100-zertifiziert. Abgerundet mit 100 % plastikfreien Etiketten und einer handgefertigten Baumwolltasche.",
    unit_de: "140 × 222 cm • 1,4 kg Tamizhnad Ilavam Panju • Einfarbig Pastell",
    badge_de: "1,4 kg Seidenbaumwolle • Steppdecke für Erwachsene",
    ingredients_de: "100 % natürliches Ilavam Panju (1,4 kg Seidenbaumwolle aus Tamizhnad) + Köpergewebe aus natürlich gefärbten Bio-Baumwollgarnen, GOTS- & OEKO-TEX-zertifiziert.",
    name: "Adult Heirloom Cloud Quilt (140 × 222 cm - 1.4kg Silk-Cotton)",
    name_de: "Erbstück-Wolkensteppdecke für Erwachsene (140 × 222 cm)",
    category: "quilts",
    price: 12999,
    priceEUR: 289,
    wholesalePrice: 6990,
    wholesalePriceEUR: 125,
    cogs: "₹4,706 (~€52)",
    unit: "140 × 222 cm • 1.4kg Tamizhnad Ilavam Panju • Solid Pastel Master",
    badge: "1.4kg Silk-Cotton • Adult Quilt",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 21,
    image: "assets/images/adult-quilt-solid-mint.jpg?v=2",
    colorways: ADULT_QUILT_COLORWAYS,
    description: "Master solid pastel adult cloud quilt (140 × 222 cm) filled with 1.4kg of 100% natural Ilavam Panju (silk cotton harvested from Tamizhnad) and encased in an ultra-soft, brushed twill weave with organic cotton yarns, naturally dyed in calming solid pastel (available in all 6 pastel shades: Pastel Misty Blue-Grey, Pastel Lavender, Pastel Blush Pink, Pastel Mint Green, Pastel Peach, and Pastel Butter Yellow — our quilts are 100% solid pastel, completely unprinted). While the handcrafted quilt itself is not separately certified, the organic cotton fabric it is made from is GOTS and OEKO-TEX Standard 100 certified. Finished with 100% eco-friendly plastic-free labels and a handcrafted tote carry bag.",
    ingredients: "Natural Ilavam Panju (1.4kg Silk Cotton harvested from Tamizhnad) Filling + Handcrafted with Twill Weave using Naturally Dyed Organic Cotton Yarns, GOTS & OEKO-TEX Certified Organic Cotton Fabric.",
    benefits: ["Twill weave with organic cotton yarns, naturally dyed", "100% solid pastel brushed cotton with 1.4kg pure Tamizhnad Ilavam Panju filling for cloud-like comfort", "Crafted from GOTS & OEKO-TEX Standard 100 certified fabric with 100% eco-friendly plastic-free labels", "Available in all 6 soothing pastel shades • Adult size (140 × 222 cm)"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "quilt-throw-kids",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Leichtes, ultraweiches wendbares Plaid für Kinder (140 × 100 cm), gefertigt in feinem Köpergewebe aus natürlich gefärbten Bio-Baumwollgarnen: einfarbige, angeraute Pastell-Baumwolle auf der einen Seite und reines Weiß mit zarten pastellfarbenen Naturmotiven auf der anderen Seite (Pastell-Zartrosa mit Wirbeln, Pastell-Minzgrün mit Bäumen, Pastell-Lavendel mit Wolken, Pastell-Nebelblau-Grau mit Mondsicheln, Pastell-Pfirsich mit Sonnen und Pastell-Buttergelb mit Sternen). Gefertigt aus GOTS- und OEKO-TEX-Standard-100-zertifiziertem Bio-Baumwollstoff. Inklusive handgefertigter Baumwolltasche.",
    unit_de: "140 × 100 cm • Plaid für Kinder • Wendbar: Pastell & Naturdruck",
    badge_de: "Pastell-Zartrosa • Wirbelmuster",
    ingredients_de: "Köpergewebe aus 100 % natürlich gefärbten Bio-Baumwollgarnen, GOTS- & OEKO-TEX-zertifiziert (eine Seite Pastell, eine Seite Naturdruck).",
    name: "Kids Reversible Throw (140 × 100 cm)",
    name_de: "Wendbares Plaid für Kinder (140 × 100 cm)",
    category: "quilts",
    price: 2399,
    priceEUR: 79,
    wholesalePrice: 1290,
    wholesalePriceEUR: 35,
    cogs: "₹1,138 – ₹1,492 (~€14)",
    unit: "140 × 100 cm • Kids Throw • Solid Pastel One Side, Printed Other Side",
    badge: "Pastel Blush Pink • Swirls Print",
    badgeType: "organic",
    rating: 4.8,
    reviewsCount: 14,
    image: "assets/images/lookbook-pink-swirls.jpg?v=1",
    colorways: PASTEL_COLORWAYS,
    description: "Lightweight, ultra-soft reversible kids throw blanket (140 × 100 cm) crafted in a refined twill weave with organic cotton yarns, naturally dyed: solid pastel brushed cotton on one side and pure white with delicate pastel nature prints on the other side (Pastel Blush Pink with Swirls, Pastel Mint Green with Trees, Pastel Lavender with Clouds, Pastel Misty Blue-Grey with Crescent Moons, Pastel Peach with Suns, and Pastel Butter Yellow with Stars). While the finished throw itself is not separately certified, the organic fabric it is made from is GOTS and OEKO-TEX Standard 100 certified. Includes a handcrafted cotton tote bag.",
    ingredients: "Handcrafted with Twill Weave using Naturally Dyed Organic Cotton Yarns, 100% GOTS & OEKO-TEX Certified Organic Cotton Fabric (Solid Pastel One Side & Printed Other Side).",
    benefits: ["Twill weave with organic cotton yarns, naturally dyed", "Reversible: solid pastel brushed cotton on one side, delicate nature print on the other", "Crafted from GOTS & OEKO-TEX Standard 100 certified fabric", "Available in all 6 distinct pastel colorways • Kids size (140 × 100 cm)"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "quilt-throw-adult",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges wendbares Plaid für Erwachsene (140 × 222 cm), gefertigt in feinem Köpergewebe aus natürlich gefärbten Bio-Baumwollgarnen: einfarbige, angeraute Pastell-Baumwolle auf der einen Seite und reines Weiß mit zarten pastellfarbenen Naturmotiven auf der anderen Seite (Pastell-Minzgrün mit Bäumen, Pastell-Nebelblau-Grau mit Mondsicheln, Pastell-Lavendel mit Wolken, Pastell-Zartrosa mit Wirbeln, Pastell-Pfirsich mit Sonnen und Pastell-Buttergelb mit Sternen). Gefertigt aus GOTS- und OEKO-TEX-Standard-100-zertifiziertem Bio-Baumwollstoff mit 100 % plastikfreien Etiketten. Inklusive handgefertigter Baumwolltasche.",
    unit_de: "140 × 222 cm • Plaid für Erwachsene • Wendbar: Pastell & Naturdruck",
    badge_de: "Pastell-Minzgrün • Baummuster",
    ingredients_de: "Köpergewebe aus 100 % natürlich gefärbten Bio-Baumwollgarnen, GOTS- & OEKO-TEX-zertifiziert (eine Seite Pastell, eine Seite Naturdruck).",
    name: "Adult Reversible Throw (140 × 222 cm)",
    name_de: "Wendbares Plaid für Erwachsene (140 × 222 cm)",
    category: "quilts",
    price: 3299,
    priceEUR: 119,
    wholesalePrice: 1750,
    wholesalePriceEUR: 52,
    cogs: "₹2,108 (~€23)",
    unit: "140 × 222 cm • Adult Throw • Solid Pastel One Side, Printed Other Side",
    badge: "Pastel Mint Green • Trees Print",
    badgeType: "organic",
    rating: 4.9,
    reviewsCount: 18,
    image: "assets/images/lookbook-mint-trees.jpg?v=1",
    colorways: PASTEL_COLORWAYS,
    description: "Generous reversible adult throw blanket (140 × 222 cm) crafted in a refined twill weave with organic cotton yarns, naturally dyed: solid pastel brushed cotton on one side and pure white with delicate pastel nature prints on the other side (Pastel Mint Green with Trees, Pastel Misty Blue-Grey with Crescent Moons, Pastel Lavender with Clouds, Pastel Blush Pink with Swirls, Pastel Peach with Suns, and Pastel Butter Yellow with Stars). While the finished throw itself is not separately certified, the organic fabric it is made from is GOTS and OEKO-TEX Standard 100 certified. Includes a handcrafted cotton tote bag.",
    ingredients: "Handcrafted with Twill Weave using Naturally Dyed Organic Cotton Yarns, 100% GOTS & OEKO-TEX Certified Organic Cotton Fabric (Solid Pastel One Side & Printed Other Side).",
    benefits: ["Twill weave with organic cotton yarns, naturally dyed", "Reversible: solid pastel brushed cotton on one side, delicate nature print on the other", "Crafted from GOTS & OEKO-TEX Standard 100 certified fabric with 100% eco-friendly plastic-free labels", "Available in all 6 distinct pastel colorways • Adult size (140 × 222 cm)"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  }
];

// FARMSTEAD EXPERIENCES (1–2 Hours Visit • Open Every Day 07:00 – 17:00)
const FARM_VISITS = [
  {
    id: "tour-farmstead-experience",
    title: "Farmstead Experience",
    title_de: "Bauernhof-Erlebnis",
    duration: "1–2 Hours Visit",
    duration_de: "1–2 Stunden Besuch",
    pricePerPerson: 450,
    pricePerPersonEUR: 5.00,
    image: "assets/images/ilavam-panju-tree.jpg",
    badge: "Farm Walk",
    badge_de: "Hofrundgang",
    days: "Open Every Day",
    days_de: "Täglich geöffnet",
    timing: "07:00 – 17:00",
    timing_de: "07:00 – 17:00",
    description: "A small, peaceful 1–2 hour farmstead walk. Explore living soil permaculture beds, see herbal gardens, discover our wild botanicals, and enjoy fresh herbal farm hospitality.",
    description_de: "Ein kleiner, friedlicher Hofspaziergang von 1–2 Stunden. Erkunden Sie Permakulturbeete mit lebendigem Boden, besuchen Sie Kräutergärten und genießen Sie frische Kräuter-Gastfreundschaft vom Hof.",
    included: [
      "1–2 hours guided farmstead immersion (living soil permaculture)",
      "Interactive whole herbal leaf & botanical walk",
      "Explore natural sun-drying and closed-loop compost beds",
      "Complimentary fresh farm herbal welcome drink"
    ],
    included_de: [
      "1–2 Stunden geführte Hof-Immersion (Permakultur auf lebendigem Boden)",
      "Interaktiver Kräutergarten-Spaziergang",
      "Einblick in natürliche Sonnentrocknung & geschlossenen Hofkompost",
      "Kostenloses frisches Kräuter-Willkommensgetränk vom Hof"
    ],
    times: ["Morning Slot (07:00 – 09:00)", "Mid-Morning Slot (09:30 – 11:30)", "Midday Slot (12:00 – 14:00)", "Afternoon Slot (14:30 – 16:30)"],
    times_de: ["Morgenslot (07:00 – 09:00)", "Vormittagsslot (09:30 – 11:30)", "Mittagsslot (12:00 – 14:00)", "Nachmittagsslot (14:30 – 16:30)"]
  },
  {
    id: "tour-make-your-own-soap",
    title: "Make Your Own Soap",
    title_de: "Seife selbst machen",
    duration: "1–2 Hours",
    duration_de: "1–2 Stunden",
    pricePerPerson: 950,
    pricePerPersonEUR: 10.50,
    image: "assets/images/artisan-soaps.jpg?v=20261126_no_curd_v2",
    badge: "Artisan Craft",
    badge_de: "Handwerkskunst",
    days: "Open Every Day",
    days_de: "Täglich geöffnet",
    timing: "07:00 – 17:00",
    timing_de: "07:00 – 17:00",
    description: "A hands-on 1–2 hour artisanal soapmaking session. Formulate and pour your own custom cold-process coconut milk soap bar using pure cold-pressed coconut oil, fresh coconut milk, farm herbs, and natural earth clays.",
    description_de: "Ein praxisnaher Workshop von 1–2 Stunden zur handwerklichen Seifenherstellung. Entwickeln und gießen Sie Ihr eigenes, individuelles Kokosmilch-Seifenstück im Kaltverfahren – aus reinem, kaltgepresstem Kokosöl, frischer Kokosmilch, Kräutern vom Hof und natürlichen Tonerden.",
    included: [
      "1–2 hours guided hands-on soapmaking session",
      "Formulate your own custom cold-process coconut milk soap bar",
      "Pure plant oils, wild botanical stems, and molds provided",
      "Take your newly crafted soap bar home with curing guide"
    ],
    included_de: [
      "1–2 Stunden praktischer, geführter Seifensiederkurs",
      "Kreieren Sie Ihr eigenes handgerührtes Kokosmilch-Seifenstück",
      "Reine Pflanzenöle, wilde Hofkräuter und Gussformen inklusive",
      "Nehmen Sie Ihr handgemachtes Seifenstück mit Reifeanleitung nach Hause"
    ],
    times: ["Morning Slot (07:00 – 09:00)", "Mid-Morning Slot (09:30 – 11:30)", "Midday Slot (12:00 – 14:00)", "Afternoon Slot (14:30 – 16:30)"],
    times_de: ["Morgenslot (07:00 – 09:00)", "Vormittagsslot (09:30 – 11:30)", "Mittagsslot (12:00 – 14:00)", "Nachmittagsslot (14:30 – 16:30)"]
  }
];

const ALL_BLOG_DISPATCHES = [];

// Fully autonomous client-side schedule: unlocks strictly at 4:40 AM IST on each post's date, sorted newest first
const _now = new Date();
const BLOG_POSTS = ALL_BLOG_DISPATCHES
  .filter(post => !post.publishAt || new Date(post.publishAt) <= _now)
  .sort((a, b) => new Date(b.publishAt || b.date) - new Date(a.publishAt || a.date));

const STAGED_BLOG_POSTS = ALL_BLOG_DISPATCHES
  .filter(post => post.publishAt && new Date(post.publishAt) > _now);

const FAQS = [
  {
    q: "How do I place an order for products?",
    a: "You can add any items to your online cart and click 'Complete Order via WhatsApp' or 'Submit Order by Email'. This sends your exact order directly to our farm packing team without any middleman fees, and we confirm payment in INR & dispatch immediately!"
  },
  {
    q: "Are your soaps 100% free of synthetic fragrances and other oils?",
    a: "Yes! Every single bar of UP Purreins soap is cold-processed using only fresh cold-pressed coconut oil as the nourishing base, fresh farm-pressed coconut milk, and the pure farm-harvested flavor in the soap's name itself. No fillers, no castor oil, no shea butter, no artificial dyes, and completely free of synthetics."
  },
  {
    q: "Can we place bespoke or corporate gifting orders for individual artisanal goods?",
    a: "Yes! We curate individual bespoke gift selections of our 120g coconut milk 3D soaps and heirloom silk-cotton quilts in plastic-free packaging for discerning individuals, weddings, and boutique hospitality."
  },
  {
    q: "How does Farm Visit booking work?",
    a: "Booking is simple: choose any day between 07:00 and 17:00 for a peaceful 1–2 hours farmstead visit. The rate is calculated simply as [Number of Guests] × [Price per person]. You can confirm your booking instantly via WhatsApp or pay upon arrival."
  }
];

const WHOLESALE_TIERS = [
  {
    category: "Heirloom Quilts & Reversible Throws",
    category_de: "Erbstück-Steppdecken & wendbare Plaids",
    minOrder: "50–90 Pieces (Twill weave with organic cotton yarns, naturally dyed)",
    minOrder_de: "50–90 Stück (Köperbindung aus natürlich gefärbten Bio-Baumwollgarnen)",
    discount: "Kids Throw: ₹1,290 (€35) | Adult Throw: ₹1,750 (€52) | Kids Quilt: ₹4,890 (€75) | Adult Quilt: ₹6,990 (€125)",
    discount_de: "Kinder-Plaid: 1.290 ₹ (35 €) | Erwachsenen-Plaid: 1.750 ₹ (52 €) | Kinder-Steppdecke: 4.890 ₹ (75 €) | Erwachsenen-Steppdecke: 6.990 ₹ (125 €)",
    priceLabel_de: "Preise:",
    packaging: "Cotton tote bag & eco certification card",
    packaging_de: "Baumwolltasche & Öko-Zertifikatskarte",
    leadTime: "Handcrafted to order • 10-14 days",
    leadTime_de: "Auf Bestellung handgefertigt • 10–14 Tage"
  },
  {
    category: "Handcrafted Coconut Milk 3D Soaps",
    category_de: "Handgefertigte 3D-Seifen aus Kokosmilch",
    minOrder: "50–90 Bars (Assorted 120g varieties: Coconut, Banana Leaf, Bamboo Leaf, Moringa Leaf, Papaya Leaf, Tulsi Leaf, Dry Grass, Turmeric)",
    minOrder_de: "50–90 Seifenstücke (gemischte 120-g-Sorten: Kokos, Bananenblatt, Bambusblatt, Moringablatt, Papayablatt, Tulsiblatt, Trockengras, Kurkuma)",
    discount: "35% - 45% off retail",
    discount_de: "35–45 % Rabatt auf den Einzelhandelspreis",
    priceLabel_de: "Preis:",
    packaging: "Plastic-free paper band",
    packaging_de: "Plastikfreies Papierband",
    leadTime: "3-5 business days",
    leadTime_de: "3–5 Werktage"
  }
];

const MARKET_EVENTS = [
  {
    id: "mkt-kochi-fleak",
    name: "Kochi On Flea.k Pop-up",
    city: "Kochi",
    venue: "The Grounds, Chakola Mill, Kalamassery",
    timing: "Seasonal Weekend Edition (11:00 AM – 10:00 PM)",
    focus: "Coconut Milk Soaps, GOTS Quilt Rolls, Farm Leaves",
    highlight: "Kerala's premier youth & conscious lifestyle flea market",
    status: "Upcoming Edition"
  },
  {
    id: "mkt-kochi-naattunanma",
    name: "Naattunanma Organic Farmers Market",
    city: "Kochi",
    venue: "Govt LP School Grounds, Kakkanad",
    timing: "Every Sunday Morning (8:00 AM – 11:00 AM)",
    focus: "Coconut Milk Soaps & Heirloom Quilts",
    highlight: "Direct farm-to-table community for health-conscious families",
    status: "Recurring Weekly"
  },
  {
    id: "mkt-cbe-cctn",
    name: "Crafts Bazaar (Crafts Council of Tamil Nadu)",
    city: "Coimbatore",
    venue: "Suguna Kalyana Mandapam, Peelamedu",
    timing: "Annual Festival Edition",
    focus: "Heirloom Quilt Rolls & Cold-Process Soaps",
    highlight: "Prestigious master artisan exhibition for high-value handmade living",
    status: "Curated Showcase"
  },
  {
    id: "mkt-cbe-uyir",
    name: "Uyir Organic Sunday Market",
    city: "Coimbatore",
    venue: "RS Puram / Saibaba Colony",
    timing: "Sundays (7:30 AM – 11:00 AM)",
    focus: "Handcrafted Soaps, Heirloom Quilts & Throws",
    highlight: "Kongu region's oldest chemical-free direct farmers collective",
    status: "Recurring Weekly"
  },
  {
    id: "mkt-pollachi-papyrus",
    name: "The Pollachi Papyrus Farmstead Trail",
    city: "Pollachi",
    venue: "Anaimalai Foothills & Coconut Groves",
    timing: "Monthly Agro-Tourism Weekends",
    focus: "Farm Visits, Coir Crafts, Soaps",
    highlight: "Agro-tourism experiential market connecting travelers with local soil",
    status: "Monthly Gathering"
  },
  {
    id: "mkt-erode-texvalley",
    name: "Texvalley Handloom & Organic Lifestyle Expo",
    city: "Erode",
    venue: "Texvalley Exhibition Center, NH 544",
    timing: "Monthly Regional Fair",
    focus: "Organic Cotton Quilt Rolls & Soaps",
    highlight: "South India's textile heartland showcasing artisan weaving",
    status: "Upcoming Fair"
  },
  {
    id: "mkt-salem-thinnai",
    name: "Salem Thinnai Natural Farmers Market",
    city: "Salem",
    venue: "Fairlands Community Grounds",
    timing: "Sunday Mornings (7:00 AM – 10:30 AM)",
    focus: "Heirloom Quilts & Cold-Processed Soaps",
    highlight: "Direct farmer-to-consumer exchange of organic produce",
    status: "Recurring Weekly"
  },
  {
    id: "mkt-tiruppur-ikf",
    name: "Tiruppur Sustainable Craft & Agro Fair",
    city: "Tiruppur",
    venue: "IKF Complex, Kangayam Road",
    timing: "Seasonal Consumer Expo",
    focus: "Natural Quilt Rolls, Coir Crafts, Soaps",
    highlight: "Sustainable textiles & regional organic farmers gathering",
    status: "Seasonal Expo"
  }
];



// ============================================================
// I18N & CURRENCY & FULL-SITE TRANSLATION ENGINE (EN • INR ⇄ DE • EUR)
// ============================================================

window.currentLang = (function() {
  try {
    return localStorage.getItem('uppurreins_lang') || 'en';
  } catch (e) {
    return 'en';
  }
})();

window.getLocalized = function(obj, field) {
  if (!obj) return '';
  if (window.currentLang === 'de' && obj[field + '_de']) {
    return obj[field + '_de'];
  }
  return obj[field] || '';
};

window.getCategoryName = function(catId) {
  const cat = (typeof CATEGORIES !== 'undefined') ? CATEGORIES.find(c => c.id === catId) : null;
  if (!cat) {
    
    return catId ? catId.replace('-', ' ') : '';
  }
  return window.getLocalized(cat, 'name');
};

window.formatPrice = function(inrAmount, productOrEur) {
  if (window.currentLang === 'de') {
    let eurVal = null;
    if (productOrEur && typeof productOrEur === 'object') {
      if (typeof productOrEur.priceEUR === 'number') {
        eurVal = productOrEur.priceEUR;
      } else if (typeof productOrEur.pricePerPersonEUR === 'number') {
        eurVal = productOrEur.pricePerPersonEUR;
      }
    } else if (typeof productOrEur === 'number') {
      eurVal = productOrEur;
    }
    if (eurVal === null) {
      eurVal = (Number(inrAmount) || 0) / 90;
    }
    return `€ ${eurVal.toFixed(2).replace('.', ',')}`;
  }
  // English: INR
  const val = Math.round(Number(inrAmount) || 0);
  return `INR ${val.toLocaleString('en-IN')}`;
};

// Master dictionary of phrases for instant client-side DOM translation
window.SITE_PHRASES_DE = {
  // Navigation & Core Buttons
  "Home": "Startseite",
  "Farm Store": "Hofladen",
  "Experiences & Visits": "Hoferlebnisse",
  "Journal": "Journal",
  "About": "Über uns",
  "Wholesale": "Großhandel",
  "Contact": "Kontakt",
  "Book Visit": "Besuch buchen",
  "Select Date & Reserve": "Datum wählen & reservieren",
  "Select This Experience": "Dieses Erlebnis wählen",
  "Pre-Order (Ships Next Month)": "Vorbestellen (Versand nächsten Monat)",
  "Pre-Order Now": "Jetzt vorbestellen",
  "Pre-Order": "Vorbestellen",
  "Add to Basket": "In den Warenkorb",
  "Quick View": "Vorschau",
  "Quick Details": "Details ansehen",
  "Explore Farm Store": "Hofladen entdecken",
  "Book a Farmstead Visit": "Hoferlebnis buchen",
  "Book a Farm Experience": "Hoferlebnis buchen",
  "Confirm Visit Reservation": "Reservierung bestätigen",
  "Order via WhatsApp": "Per WhatsApp bestellen",
  "Direct Bank Transfer Checkout": "Kasse: Direkte Banküberweisung",
  "Direct Bank Transfer": "Direkte Banküberweisung",
  "Remove": "Entfernen",

  // Headings & Taglines
  "Crafted with Earth and Living Soil": "Im Einklang mit Erde und lebendigem Boden gefertigt",
  "Purreins Frequency, waves of raw & real resources.": "Purreins Frequency, Wellen aus naturbelassenen & echten Rohstoffen.",
  "Six Stalls of Living Wellness": "Sechs Stände lebendigen Wohlbefindens",
  "Featured Farm Favorites": "Ausgewählte Hof-Lieblinge",
  "Everything Cultivated from Soil, is Nature.": "Alles, was dem Boden entspringt, ist reine Natur.",
  "Soil-to-Soul Wellness": "Vom Boden zur Seele — Natürliches Wohlbefinden",
  "Regenerative Care": "Regenerative Hofpflege",
  "White Pekin Ducks & Their Straw Sanctuary": "Weiße Pekingenten & ihr Stroh-Paradies",
  "Supplying Cafes, Restaurants & Eco-Stores": "Belieferung von Cafés, Restaurants & Bioläden",
  "The Farm Journal": "Das Hof-Magazin",
  "Farm Offerings": "Hof-Angebote",
  "Experiences & B2B": "Erlebnisse & Großhandel",
  "Visit Our Farm": "Besuchen Sie unseren Hof",
  "The Organic Farm Store": "Der Bio-Hofladen",
  "Heirloom Solid Pastel Quilts & Printed Throws": "Handgefertigte Pastell-Steppdecken & gemusterte Plaids",
  "The 7 Sculptural 3D Bubble Cubes": "Die 7 skulpturalen 3D-Bubble-Cube-Seifen",
  "Effortless Grip & Acupressure Massage": "Müheloser Griff & Akupressur-Massage",
  "Cold-Processed & Naturally Cured": "Kaltgerührt & natürlich gereift",
  "Earth Harvests & Handcrafted Goods": "Ernte des Bodens & handgemachte Kostbarkeiten",
  "Small-Batch Season Underway — Pre-Orders Open": "Kleinserien-Saison eröffnet — Vorbestellungen möglich",
  "Pre-Order • Ships Next Month": "Vorbestellung • Versand nächsten Monat",
  "Farm Visits & Experiences": "Hofbesuche & Erlebnisse",
  "Available Farm Immersions": "Verfügbare Hof-Erlebnisse",
  "Select Date & Reserve Slots": "Datum wählen & Plätze reservieren",
  "Visit Reservation Confirmed!": "Hofbesuch erfolgreich reserviert!",
  "Pop-Up Markets & Regional Fairs": "Pop-Up-Märkte & regionale Bauernmärkte",
  "Frequently Asked Questions": "Häufig gestellte Fragen (FAQ)",
  "Pure Ingredients & Sourcing": "Reine Zutaten & Herkunft",
  "Choose Pastel Shade & Motif:": "Pastellton & Naturmuster wählen:",
  "No offerings matched your query": "Keine Angebote gefunden",
  "100% pure, natural, and organically grown at Purreins Frequency farmstead.": "100% rein, natürlich und ökologisch angebaut auf dem Hofgut Purreins Frequency.",
  "Raw, Unadulterated & 100% Plastic-Free": "Rein, unverfälscht & 100% plastikfrei",
  "waves of raw & real resources.": "Wellen aus naturbelassenen & echten Rohstoffen.",
  "raw & real resources": "naturbelassene & echte Rohstoffe",
  "raw coconut coir": "reine Kokosfaser",
  "Raw Ilavam Panju": "Reine Ilavam Panju",
  "raw": "rein",
  "Raw": "Rein",

  // Booking Form & Labels
  "Number of Guests": "Anzahl der Gäste",
  "Select Date": "Datum wählen",
  "Select Time Slot": "Zeitfenster wählen",
  "Full Name": "Vollständiger Name",
  "Phone / WhatsApp": "Telefon / WhatsApp",
  "Email Address": "E-Mail-Adresse",
  "Special Notes": "Besondere Wünsche / Hinweise",
  "Payable upon arrival or direct bank transfer": "Zahlbar bei Ankunft oder per direkter Banküberweisung",
  "Payable Amount:": "Zu zahlender Betrag:",
  "Account Name": "Kontoinhaber",
  "Account Number": "Kontonummer (IBAN)",
  "Bank Name": "Bankinstitut",
  "Branch": "Filiale",
  "IFSC / SWIFT": "IFSC / SWIFT-Code",
  "Includes:": "Inklusive:",
  "Open Every Day": "Täglich geöffnet",
  "Person": "Person",
  "Guest": "Gast",
  "Guests": "Gäste",
  "Total": "Gesamt",
  "Subtotal": "Zwischensumme",
  "Free Delivery": "Kostenlose Lieferung",
  "Your Harvest Basket": "Ihr Erntekorb",
  "Your basket is empty": "Ihr Erntekorb ist leer",
  "Browse our farmstead offerings to add fresh produce and artisan goods.": "Stöbern Sie durch unsere Hofangebote für frische Erzeugnisse und Handwerkskunst.",
  "Search soaps, herbs, eggs...": "Seifen, Kräuter, Eier durchsuchen...",

  // Categories & Badges
  "All Offerings": "Alle Angebote",
  "Living Produce": "Lebendige Erzeugnisse",
  "Microgreens & Mushrooms": "Microgreens & Hofpilze",
  "Germany & Austria (DACH)": "Deutschland & Österreich (DACH)",
  "Regional inquiries for Germany & Austria": "Regionale Anfragen für Deutschland & Österreich",
  "European Stockists & Retailers": "Europäische Händler & Verkaufsstellen",
  "Send Regional Inquiry →": "Regionale Anfrage senden →",
  "Coconut Soaps": "Kokosseifen",
  "Coconut Soaps": "Kokosseifen",
  "Coconut Milk Soaps": "Kokosmilchseifen",
  "Pasture Duck Eggs": "Weide-Enteneier",
  "Artisanal Quilt Rolls": "Handgefertigte Steppdecken",
  "Herbal Leaves": "Kräuterblätter"
};

// UI Translations dictionary for code lookups
window.I18N_DICTIONARY = {
  en: {
    nav_home: "Home",
    nav_shop: "Farm Store",
    nav_visit: "Look",
    nav_journal: "Journal",
    nav_about: "About",
    nav_wholesale: "Wholesale",
    nav_contact: "Contact",
    nav_book_visit: "Look",
    cart_title: "Your Harvest Basket",
    cart_subtotal: "Subtotal",
    cart_free_delivery: "Free Delivery",
    cart_checkout_transfer: "Direct Bank Transfer Checkout",
    cart_checkout_whatsapp: "Order via WhatsApp",
    cart_empty_title: "Your basket is empty",
    cart_empty_msg: "Browse our heirloom quilts, throws, and handcrafted coconut milk soaps.",
    cart_continue: "Explore Farm Store",
    cart_preorder_notice: "Pre-order only. Small batch, hand-cured. Dispatches next month.",
    cart_bank_title: "Direct Bank Transfer",
    cart_bank_desc: "Transfer directly to our farmstead bank account.",
    btn_add_to_cart: "Add to Basket",
    btn_added: "Added to Basket!",
    btn_quick_view: "Quick View",
    btn_details: "View Details",
    preorder_badge: "Pre-Order • Ships Next Month",
    visit_per_person: "Person",
    visit_reserve: "Select Date & Reserve",
    visit_includes: "Includes:",
    visit_open_days: "Open Every Day",
    visit_timing: "07:00 – 17:00",
    visit_select_exp: "Select This Experience"
  },
  de: {
    nav_home: "Startseite",
    nav_shop: "Hofladen",
    nav_visit: "Entdecken",
    nav_journal: "Journal",
    nav_about: "Über uns",
    nav_wholesale: "Großhandel",
    nav_contact: "Kontakt",
    nav_book_visit: "Entdecken",
    cart_title: "Ihr Erntekorb",
    cart_subtotal: "Zwischensumme",
    cart_free_delivery: "Kostenlose Lieferung",
    cart_checkout_transfer: "Direkte Banküberweisung / Rechnung",
    cart_checkout_whatsapp: "Per WhatsApp bestellen",
    cart_empty_title: "Ihr Erntekorb ist leer",
    cart_empty_msg: "Entdecken Sie unsere Erbstück-Steppdecken, Plaids und handgefertigten Kokosmilchseifen.",
    cart_continue: "Hofladen erkunden",
    cart_preorder_notice: "Nur Vorbestellung. Kleine Chargen, handgereift. Versand im nächsten Monat.",
    cart_bank_title: "Direkte Banküberweisung",
    cart_bank_desc: "Überweisen Sie direkt auf unser offizielles Hofkonto.",
    btn_add_to_cart: "In den Warenkorb",
    btn_added: "Hinzugefügt!",
    btn_quick_view: "Vorschau",
    btn_details: "Details ansehen",
    preorder_badge: "Vorbestellung • Versand nächsten Monat",
    visit_per_person: "Person",
    visit_reserve: "Datum wählen & reservieren",
    visit_includes: "Inklusive:",
    visit_open_days: "Täglich geöffnet",
    visit_timing: "07:00 – 17:00",
    visit_select_exp: "Dieses Erlebnis wählen"
  }
};

window.t = function(key) {
  const dict = window.I18N_DICTIONARY[window.currentLang] || window.I18N_DICTIONARY.en;
  return dict[key] || window.I18N_DICTIONARY.en[key] || key;
};

// ── Google Translate & DOM Translation Integration ───────────
function initGoogleTranslateSystem() {
  if (document.getElementById('google_translate_element')) return;

  // 1. Inject hidden element
  const div = document.createElement('div');
  div.id = 'google_translate_element';
  div.style.display = 'none';
  document.body.appendChild(div);

  // 2. Inject clean CSS hiding Google branding/toolbars
  const style = document.createElement('style');
  style.id = 'google-translate-clean-styles';
  style.textContent = `
    .goog-te-banner-frame.skiptranslate, 
    .goog-te-banner-frame,
    iframe.goog-te-banner-frame {
      display: none !important;
      visibility: hidden !important;
      height: 0 !important;
    }
    body {
      top: 0px !important;
      position: static !important;
    }
    #goog-gt-tt, 
    .goog-te-balloon-frame {
      display: none !important;
    }
    .goog-text-highlight {
      background: none !important;
      box-shadow: none !important;
    }
    #google_translate_element {
      display: none !important;
    }
    .skiptranslate:not(#side-lang-currency-switcher) {
      display: none !important;
    }
  `;
  document.head.appendChild(style);

  // 3. Define callback on window
  window.googleTranslateElementInit = function() {
    try {
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,de',
        autoDisplay: false,
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE
      }, 'google_translate_element');

      if (window.currentLang === 'de') {
        applyGoogleTranslateTrigger('de');
      }
    } catch (e) {
      console.warn('Google Translate init notice:', e);
    }
  };

  // 4. Inject Google script tag
  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.head.appendChild(script);
}

function applyGoogleTranslateTrigger(lang) {
  const host = window.location.hostname;
  const parts = host.split('.');
  const root = parts.length > 1 ? '.' + parts.slice(-2).join('.') : '';

  if (lang === 'de') {
    document.cookie = "googtrans=/en/de; path=/;";
    if (root) document.cookie = "googtrans=/en/de; path=/; domain=" + root + ";";
    document.cookie = "googtrans=/en/de; path=/; domain=" + host + ";";
  } else {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    if (root) document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + root + ";";
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + host + ";";
    document.cookie = "googtrans=/en/en; path=/;";
  }

  const select = document.querySelector('.goog-te-combo') || document.querySelector('select.goog-te-combo');
  if (select) {
    select.value = lang;
    select.dispatchEvent(new Event('change'));
    select.dispatchEvent(new Event('input'));
  } else {
    setTimeout(() => {
      const s = document.querySelector('.goog-te-combo') || document.querySelector('select.goog-te-combo');
      if (s) {
        s.value = lang;
        s.dispatchEvent(new Event('change'));
      }
    }, 400);
  }
}

// ── Instant Native DOM Text Replacer ──────────────────────────
function walkAndTranslateDOM(lang) {
  const isDe = (lang === 'de');
  const dict = window.SITE_PHRASES_DE || {};
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        if (!node || !node.parentNode) return NodeFilter.FILTER_REJECT;
        const tag = node.parentNode.nodeName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'code' || tag === 'noscript') {
          return NodeFilter.FILTER_REJECT;
        }
        if (node.parentNode.closest('#side-lang-currency-switcher') || node.parentNode.closest('#book-visit-btn') || node.parentNode.closest('[data-de]')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );

  const nodesToProcess = [];
  while (walker.nextNode()) {
    nodesToProcess.push(walker.currentNode);
  }

  nodesToProcess.forEach(node => {
    if (typeof node.__origText === 'undefined') {
      node.__origText = node.nodeValue;
    }

    if (isDe) {
      let currentVal = node.nodeValue;
      for (const [enText, deText] of Object.entries(dict)) {
        if (currentVal.includes(enText)) {
          currentVal = currentVal.split(enText).join(deText);
        }
      }
      if (currentVal !== node.nodeValue) {
        node.nodeValue = currentVal;
      }
    } else {
      if (node.nodeValue !== node.__origText) {
        node.nodeValue = node.__origText;
      }
    }
  });

  // Also translate input placeholders
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    if (typeof el.__origPlaceholder === 'undefined') {
      el.__origPlaceholder = el.placeholder;
    }
    if (isDe) {
      if (dict[el.__origPlaceholder]) {
        el.placeholder = dict[el.__origPlaceholder];
      }
    } else {
      el.placeholder = el.__origPlaceholder;
    }
  });
}

window.setSiteLanguage = function(lang) {
  if (lang !== 'en' && lang !== 'de') lang = 'en';
  const prevLang = window.currentLang;
  window.currentLang = lang;
  try {
    localStorage.setItem('uppurreins_lang', lang);
  } catch (e) {}

  applyGoogleTranslateTrigger(lang);
  window.updateSiteLanguageUI();

  if (prevLang && prevLang !== lang) {
    window.location.reload();
  }
};

window.toggleSiteLanguage = function() {
  window.setSiteLanguage(window.currentLang === 'en' ? 'de' : 'en');
};

window.updateSiteLanguageUI = function() {
  const lang = window.currentLang;
  
  // 1. Update header flag switcher (Only active flag shown, other flag falls down)
  if (typeof renderHeaderLangSwitcher === 'function') {
    renderHeaderLangSwitcher();
  }

  // 1b. Apply curated exact German copy (data-de) and protect from Google Translate
  document.querySelectorAll('[data-de]').forEach(el => {
    if (el.tagName === 'TITLE') {
      if (el.dataset.enOrig === undefined) {
        el.dataset.enOrig = document.title;
      }
      if (lang === 'de') {
        el.classList.add('notranslate');
        el.setAttribute('translate', 'no');
        document.title = el.dataset.de;
      } else {
        el.classList.remove('notranslate');
        el.removeAttribute('translate');
        document.title = el.dataset.enOrig;
      }
      return;
    }
    if (el.dataset.enOrig === undefined) {
      el.dataset.enOrig = el.innerHTML;
    }
    if (lang === 'de') {
      el.classList.add('notranslate');
      el.setAttribute('translate', 'no');
      el.innerHTML = el.dataset.de;
    } else {
      el.classList.remove('notranslate');
      el.removeAttribute('translate');
      el.innerHTML = el.dataset.enOrig;
    }
  });

  document.querySelectorAll('[data-placeholder-de]').forEach(el => {
    if (el.dataset.placeholderEn === undefined) {
      el.dataset.placeholderEn = el.placeholder || '';
    }
    if (lang === 'de') {
      el.classList.add('notranslate');
      el.setAttribute('translate', 'no');
      el.placeholder = el.dataset.placeholderDe;
    } else {
      el.classList.remove('notranslate');
      el.removeAttribute('translate');
      el.placeholder = el.dataset.placeholderEn;
    }
  });

  // 2. Perform DOM phrase translation
  walkAndTranslateDOM(lang);

  // 3. Update navigation links text (strictly skipping the header Look button)
  const navMap = [
    { href: 'index.html', key: 'nav_home' },
    { href: 'shop.html', key: 'nav_shop' },
    { href: 'blog.html', key: 'nav_journal' },
    { href: 'about.html', key: 'nav_about' },
    { href: 'wholesale.html', key: 'nav_wholesale' },
    { href: 'contact.html', key: 'nav_contact' },
  ];
  navMap.forEach(item => {
    document.querySelectorAll(`a[href="${item.href}"]`).forEach(el => {
      if (el.id === 'book-visit-btn' || el.closest('#book-visit-btn') || el.closest('#book-visit-nav-zone')) {
        return;
      }
      if (!el.querySelector('img') && !el.classList.contains('header-logo-link') && el.textContent.trim().length > 0) {
        el.textContent = window.t(item.key);
      }
    });
  });

  // 4. The Look button in header: "Look" in English, "Entdecken" in German with SVG intact
  const bookVisitBtn = document.getElementById('book-visit-btn');
  if (bookVisitBtn) {
    const isDe = (window.currentLang === 'de');
    const lookText = isDe ? 'Entdecken' : 'Look';
    bookVisitBtn.classList.add('notranslate');
    bookVisitBtn.setAttribute('translate', 'no');
    const span = bookVisitBtn.querySelector('span');
    if (span) {
      span.textContent = lookText;
    } else {
      bookVisitBtn.innerHTML = `
        <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2v20" stroke="#8A9E6E" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M4 4.5h12l4 3.5-4 3.5H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z" fill="#4A5E3A" stroke="#8A9E6E" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M6 7.2h8M7.5 9.2h5" stroke="#8A9E6E" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M9 22h6" stroke="#8A9E6E" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span class="text-[#e2c9a5]">${lookText}</span>
      `;
    }
  }

  // 5. Re-render Cart Drawer if cart exists
  if (window.cart && typeof window.cart.renderDrawer === 'function') {
    window.cart.renderDrawer();
  }

  // 6. Re-render shop page products if renderProducts exists
  if (typeof window.renderProducts === 'function') {
    if (typeof window.renderCategoryPills === 'function') {
      window.renderCategoryPills();
    }
    window.renderProducts();
  }

  // 7. Re-render index page featured products & tours if present
  if (typeof window.renderHomeDynamicGrids === 'function') {
    window.renderHomeDynamicGrids();
  }

  // 8. Re-render visit page tours if present
  if (typeof window.renderVisitDynamicGrids === 'function') {
    window.renderVisitDynamicGrids();
  }

    // Re-render open product modal if visible
  if (window.currentOpenProductId && typeof openProductModal === 'function') {
    const modal = document.getElementById('product-detail-modal');
    if (modal && !modal.classList.contains('hidden')) {
      openProductModal(window.currentOpenProductId);
    }
  }

  // 9. Re-initialize Lucide icons if available
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 10. Dispatch a custom window event for any other listeners
  window.dispatchEvent(new CustomEvent('siteLanguageChanged', { detail: { lang } }));
};

// ── Header Flag Language Switcher (Only active flag shown, remaining falls down) ─
function renderHeaderLangSwitcher() {
  const currentLang = window.currentLang || 'en';
  const isDe = (currentLang === 'de');

  // Remove any legacy side switcher if present
  const oldSide = document.getElementById('side-lang-currency-switcher');
  if (oldSide) oldSide.remove();

  // Active flag on button
  const currentFlag = isDe ? '🇩🇪' : '🇬🇧';
  const currentTitle = isDe ? 'Sprache: Deutsch (EUR €)' : 'Language: English (INR ₹)';

  // Falling option flag
  const targetLang = isDe ? 'en' : 'de';
  const targetFlag = isDe ? '🇬🇧' : '🇩🇪';
  const targetTitle = isDe ? 'Switch to English (INR ₹)' : 'Auf Deutsch wechseln (EUR €)';

  const btn = document.getElementById('header-lang-btn');
  if (btn) {
    btn.setAttribute('title', currentTitle);
    btn.setAttribute('aria-label', currentTitle);
    btn.innerHTML = `<span class="text-[17px] leading-none select-none">${currentFlag}</span>`;
  }

  const dropdown = document.getElementById('header-lang-dropdown');
  if (dropdown) {
    dropdown.innerHTML = `
      <button type="button" class="header-lang-option" onclick="window.setSiteLanguage('${targetLang}')" title="${targetTitle}" aria-label="${targetTitle}">
        <span class="text-[17px] leading-none select-none">${targetFlag}</span>
      </button>
    `;
  }
}

function injectHeaderLangSwitcher() {
  // Remove any legacy side switcher
  const oldSide = document.getElementById('side-lang-currency-switcher');
  if (oldSide) oldSide.remove();

  let zone = document.getElementById('header-lang-zone');
  if (!zone) {
    const navZone = document.getElementById('book-visit-nav-zone');
    const bookBtn = document.getElementById('book-visit-btn');
    if (navZone) {
      zone = document.createElement('div');
      zone.id = 'header-lang-zone';
      zone.className = 'relative inline-flex items-center group notranslate';
      zone.setAttribute('translate', 'no');
      zone.innerHTML = `
        <button type="button" id="header-lang-btn" class="inline-flex items-center justify-center bg-brand-forest hover:bg-brand-sage text-[#e2c9a5] px-2.5 py-2 rounded-sm text-xs shadow-md transition border-0 cursor-pointer select-none" title="Language / Sprache" aria-label="Language Switcher">
          <span class="text-[17px] leading-none select-none">🇬🇧</span>
        </button>
        <div id="header-lang-dropdown" class="header-lang-dropdown"></div>
      `;
      if (bookBtn && bookBtn.nextSibling) {
        navZone.insertBefore(zone, bookBtn.nextSibling);
      } else {
        navZone.appendChild(zone);
      }
    }
  }

  // Toggle on click/tap for mobile/touch
  const btn = document.getElementById('header-lang-btn');
  if (btn && !btn.__hasClickAttached) {
    btn.__hasClickAttached = true;
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const z = document.getElementById('header-lang-zone');
      if (z) z.classList.toggle('lang-open');
    });
  }

  renderHeaderLangSwitcher();
  initGoogleTranslateSystem();
  window.updateSiteLanguageUI();
}

// Close falling flag dropdown when clicking outside
document.addEventListener('click', function(e) {
  const z = document.getElementById('header-lang-zone');
  if (z && !z.contains(e.target)) {
    z.classList.remove('lang-open');
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectHeaderLangSwitcher);
} else {
  injectHeaderLangSwitcher();
}
