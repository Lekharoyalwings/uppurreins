// UP Purreins & Purreins Frequency - Central Data Store
// Curated pure-living catalog: Heirloom Quilts & Throws and 3D Soaps

const BRAND_CONFIG = {
  brandName: "UP Purreins",
  companyName: "Purreins Frequency",
  tagline: "Purreins Frequency, waves of raw & real resources.",
  description: "Handcrafted heirloom quilts and throws with wild silk cotton, and 120g 3D soaps with sun-dried whole farm leaves.",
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
  { id: "lavender", name: "Pastel Lavender", name_de: "Pastell-Lavendel", motif: "Dreamy Clouds", motif_de: "Traumwolken", hex: "#C2B5C9", image: "assets/images/lookbook-lavender-clouds.jpg" },
  { id: "bluegrey", name: "Pastel Misty Blue-Grey", name_de: "Pastell-Nebelblau-Grau", motif: "Crescent Moons", motif_de: "Mondsicheln", hex: "#BAC3C9", image: "assets/images/lookbook-bluegrey-moons.jpg" },
  { id: "pink",     name: "Pastel Blush Pink", name_de: "Pastell-Zartrosa", motif: "Gentle Swirls", motif_de: "Sanfte Wirbel", hex: "#E8B9BC", image: "assets/images/lookbook-pink-swirls.jpg" },
  { id: "mint",     name: "Pastel Mint Green", name_de: "Pastell-Minzgrün", motif: "Minimalist Trees", motif_de: "Minimalistische Bäume", hex: "#B8CEB8", image: "assets/images/lookbook-mint-trees.jpg" },
  { id: "peach",    name: "Pastel Peach", name_de: "Pastell-Pfirsich", motif: "Radiant Suns", motif_de: "Strahlende Sonnen", hex: "#E5BA96", image: "assets/images/lookbook-peach-suns.jpg" },
  { id: "yellow",   name: "Pastel Butter Yellow", name_de: "Pastell-Buttergelb", motif: "Five-Pointed Stars", motif_de: "Fünfzackige Sterne", hex: "#F2DF99", image: "assets/images/lookbook-yellow-stars.jpg" }
];

const ADULT_QUILT_COLORWAYS = [
  { id: "lavender", name: "Pastel Lavender", name_de: "Pastell-Lavendel", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#C2B5C9", image: "assets/images/adult-quilt-solid-lavender.jpg" },
  { id: "bluegrey", name: "Pastel Misty Blue-Grey", name_de: "Pastell-Nebelblau-Grau", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#BAC3C9", image: "assets/images/adult-quilt-solid-bluegrey.jpg" },
  { id: "pink",     name: "Pastel Blush Pink", name_de: "Pastell-Zartrosa", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#E8B9BC", image: "assets/images/adult-quilt-solid-blush.jpg" },
  { id: "mint",     name: "Pastel Mint Green", name_de: "Pastell-Minzgrün", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#B8CEB8", image: "assets/images/adult-quilt-solid-mint.jpg" },
  { id: "peach",    name: "Pastel Peach", name_de: "Pastell-Pfirsich", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#E5BA96", image: "assets/images/adult-quilt-solid-peach.jpg" },
  { id: "yellow",   name: "Pastel Butter Yellow", name_de: "Pastell-Buttergelb", motif: "Solid Pastel", motif_de: "Einfarbig Pastell", hex: "#F2DF99", image: "assets/images/adult-quilt-solid-yellow.jpg" }
];

const KIDS_QUILT_COLORWAYS = [
  { id: "lavender", name: "Pastel Lavender", name_de: "Pastell-Lavendel", motif: "Dreamy Clouds", motif_de: "Traumwolken", hex: "#C2B5C9", image: "assets/images/kids-quilt-lavender.jpg" },
  { id: "bluegrey", name: "Pastel Misty Blue-Grey", name_de: "Pastell-Nebelblau-Grau", motif: "Crescent Moons", motif_de: "Mondsicheln", hex: "#BAC3C9", image: "assets/images/kids-quilt-bluegrey.jpg" },
  { id: "pink",     name: "Pastel Blush Pink", name_de: "Pastell-Zartrosa", motif: "Gentle Swirls", motif_de: "Sanfte Wirbel", hex: "#E8B9BC", image: "assets/images/kids-quilt-blush.jpg" },
  { id: "mint",     name: "Pastel Mint Green", name_de: "Pastell-Minzgrün", motif: "Minimalist Trees", motif_de: "Minimalistische Bäume", hex: "#B8CEB8", image: "assets/images/kids-quilt-mint.jpg" },
  { id: "peach",    name: "Pastel Peach", name_de: "Pastell-Pfirsich", motif: "Radiant Suns", motif_de: "Strahlende Sonnen", hex: "#E5BA96", image: "assets/images/kids-quilt-peach.jpg" },
  { id: "yellow",   name: "Pastel Butter Yellow", name_de: "Pastell-Buttergelb", motif: "Five-Pointed Stars", motif_de: "Fünfzackige Sterne", hex: "#F2DF99", image: "assets/images/kids-quilt-yellow.jpg" }
];

const PRODUCTS = [
  // COLD-PROCESS 3D SOAPS (3D Bubble Cubes • 3x3 rounded spheres all around, wrapped in plain unbranded organic paper stating ONLY the botanical name with NO word 'Soap', tied with seed-flecked cotton thread)
  {
    id: "soap-curd",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "3D-Bubble-Cube-Seife, im Kaltverfahren ausschließlich mit frischem, kaltgepresstem Kokosöl als pflegender Basis hergestellt. Cremiger Elfenbeinton mit abgerundeten Kugeln für eine sanfte Massage beim Baden.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Cremiges Elfenbein",
    ingredients_de: "Reines kaltgepresstes Kokosöl (Basis).",
    name: "Coconut",
    name_de: "Kokos",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Creamy Ivory",
    badgeType: "featured",
    rating: 4.9,
    reviewsCount: 38,
    image: "assets/images/bubble-cube-curd.jpg?v=20261126_no_curd_v2",
    description: "3D bubble cube soap cold-processed solely with fresh cold-pressed coconut oil as the nourishing base. Creamy ivory tone with rounded bubble spheres that double as a gentle acupressure massage bar. Aged 6 weeks for a rich, skin-softening lather.",
    ingredients: "Fresh Cold-Pressed Coconut Oil (Base).",
    benefits: ["3D bubble spheres provide a gentle, relaxing skin massage", "Rich lauric acid and plant lipids from cold-pressed coconut oil deeply nourish and soften", "Gentle everyday lather for sensitive skin"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-banana",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus Kokosöl aus einem einzigen Gut und sonnengetrockneten Bananenblättern vom eigenen Hof, im Ganzen vermahlen, ungefiltert und unversehrt.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, sonnengetrocknete & im Ganzen vermahlene Bananenblätter vom Hof.",
    name: "Banana Leaf",
    name_de: "Bananenblatt",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 42,
    image: "assets/images/bubble-cube-banana.jpg?v=1",
    description: "Generous 120g 3D bubble cube bar naturally dried without machinery, crafted from single-estate coconut oil, and sun-dried estate banana leaves milled whole, unfiltered and intact. Gently lifts daily surface impurities while preserving your skin's natural oils and deep moisture.",
    ingredients: "Pure Single-Estate Coconut Oil, Sun-Dried Whole Milled Farm Banana Leaves.",
    benefits: ["Whole sun-dried banana leaves milled intact and unfiltered into the bar", "Naturally dried without machinery to prevent dehydration", "Moisturizes and cleanses while preserving your skin's natural lipid barrier"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-bamboo",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus Kokosöl aus einem einzigen Gut und sonnengetrockneten Bambusblättern vom eigenen Hof, im Ganzen vermahlen, ungefiltert und unversehrt.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, sonnengetrocknete & im Ganzen vermahlene Bambusblätter vom Hof.",
    name: "Bamboo Leaf",
    name_de: "Bambusblatt",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "featured",
    rating: 4.9,
    reviewsCount: 36,
    image: "assets/images/bubble-cube-bamboo.jpg?v=1",
    description: "Generous 120g 3D bubble cube bar naturally dried without machinery, crafted from single-estate coconut oil, and sun-dried estate bamboo leaves milled whole, unfiltered and intact. Lifts daily surface impurities while locking in moisture and guarding against dryness.",
    ingredients: "Pure Single-Estate Coconut Oil, Sun-Dried Whole Powdered Farm Bamboo Leaves.",
    benefits: ["Whole sun-dried bamboo leaves rich in natural silica smooth skin texture", "Lifts daily surface dust while protecting your skin's natural oils", "3×3 rounded spheres provide a relaxing bath massage"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-moringa",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Nährstoffreiches 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus Kokosöl aus einem einzigen Gut und sonnengetrockneten Moringablättern vom eigenen Hof, im Ganzen vermahlen und ungefiltert.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, sonnengetrocknete & im Ganzen vermahlene Moringablätter vom Hof.",
    name: "Moringa Leaf",
    name_de: "Moringablatt",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "organic",
    rating: 4.9,
    reviewsCount: 29,
    image: "assets/images/bubble-cube-moringa.jpg?v=1",
    description: "Nutrient-rich 120g 3D bubble cube bar naturally dried without machinery, crafted from single-estate coconut oil, and sun-dried estate moringa leaves milled whole and unfiltered. Moisturizes while cleansing gently and preserving your skin's natural oils.",
    ingredients: "Pure Single-Estate Coconut Oil, Sun-Dried Whole Milled Farm Moringa Leaves.",
    benefits: ["Whole sun-dried moringa leaves milled intact and unfiltered into the bar", "Naturally dried without machinery to preserve skin-conditioning richness", "Protects natural skin oils and guards against excess dryness"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-papaya",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Großzügiges 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus Kokosöl aus einem einzigen Gut und sonnengetrockneten Papayablättern vom eigenen Hof, im Ganzen vermahlen und ungefiltert.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, sonnengetrocknete & im Ganzen vermahlene Papayablätter vom Hof.",
    name: "Papaya Leaf",
    name_de: "Papayablatt",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 28,
    image: "assets/images/bubble-cube-papaya.jpg?v=1",
    description: "Generous 120g 3D bubble cube bar naturally dried without machinery, crafted from single-estate coconut oil, and sun-dried estate papaya leaves milled whole and unfiltered. Gently lifts surface impurities while preserving your skin's natural oils and moisture.",
    ingredients: "Pure Single-Estate Coconut Oil, Sun-Dried Whole Milled Farm Papaya Leaves.",
    benefits: ["Whole sun-dried papaya leaves milled intact and unfiltered into the bar", "Naturally dried without machinery so the bar stays conditioning and rich", "Clarifies and moisturizes while preserving natural skin oils"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-tulsi",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Beruhigendes 120-g-3D-Bubble-Cube-Seifenstück, natürlich ohne Maschinen getrocknet, gefertigt aus Kokosöl aus einem einzigen Gut und sonnengetrockneten Krishna- & Rama-Tulsiblättern, im Ganzen vermahlen und ungefiltert.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknetes ganzes Blatt",
    ingredients_de: "Kokosöl aus einem einzigen Gut, sonnengetrocknete & im Ganzen vermahlene Tulsiblätter vom Hof.",
    name: "Tulsi Leaf",
    name_de: "Tulsiblatt",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Leaf",
    badgeType: "organic",
    rating: 5.0,
    reviewsCount: 33,
    image: "assets/images/bubble-cube-tulsi.jpg?v=1",
    description: "Soothing 120g 3D bubble cube bar naturally dried without machinery, crafted from single-estate coconut oil, and sun-dried Krishna & Rama tulsi leaves milled whole and unfiltered. Cleanses gently while preserving your skin's natural oils and guarding against dryness.",
    ingredients: "Pure Single-Estate Coconut Oil, Sun-Dried Whole Milled Farm Tulsi Leaves.",
    benefits: ["Whole sun-dried tulsi leaves milled intact and unfiltered into the bar", "Naturally dried without machinery to prevent dehydration", "Calms and moisturizes while preserving your skin's natural lipid barrier"],
    inStock: true,
    isFeatured: true,
    wholesaleAvailable: true
  },
  {
    id: "soap-turmeric",
    origin: "Roots from Southern India",
    origin_de: "Wurzeln aus Südindien",
    description_de: "Aufhellendes 120-g-3D-Bubble-Cube-Seifenstück, gefertigt mit reinem Kokosöl und sonnengetrockneter, im Ganzen vermahlener Kurkuma vom Hof. Reinigt sanft, bewahrt die natürlichen Öle der Haut und schließt Feuchtigkeit ein.",
    unit_de: "120 g 3D-Bubble-Cube",
    badge_de: "Sonnengetrocknete ganze Botanical",
    ingredients_de: "Kokosöl aus einem einzigen Gut, sonnengetrocknete & im Ganzen vermahlene Kurkuma.",
    name: "Turmeric",
    name_de: "Kurkuma",
    category: "soaps",
    price: 450,
    priceEUR: 4.90,
    unit: "120g 3D Bubble Cube",
    badge: "Sun-Dried Whole Botanical",
    badgeType: "featured",
    rating: 5.0,
    reviewsCount: 31,
    image: "assets/images/bubble-cube-turmeric.jpg?v=1",
    description: "Brightening 120g 3D bubble cube bar crafted with pure coconut oil, and sun-dried, whole-powdered farm turmeric. Cleanses away surface dust while protecting your skin's natural oils and locking in soft moisture.",
    ingredients: "Pure Single-Estate Coconut Oil, Sun-Dried Whole Powdered Native Turmeric.",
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
    image: "assets/images/kids-quilt-lavender.jpg?v=20261230_v14",
    colorways: KIDS_QUILT_COLORWAYS,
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
    image: "assets/images/adult-quilt-solid-mint.jpg?v=20261230_v14",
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
    image: "assets/images/lookbook-pink-swirls.jpg?v=20261230_v14",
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
    image: "assets/images/lookbook-mint-trees.jpg?v=20261230_v14",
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
    description: "A hands-on 1–2 hour artisanal soapmaking session. Formulate and pour your own custom cold-process soap bar using pure cold-pressed coconut oil, farm herbs, and natural earth clays.",
    description_de: "Ein praxisnaher Workshop von 1–2 Stunden zur handwerklichen Seifenherstellung. Entwickeln und gießen Sie Ihr eigenes, individuelles Seifenstück im Kaltverfahren – aus reinem, kaltgepresstem Kokosöl, Kräutern vom Hof und natürlichen Tonerden.",
    included: [
      "1–2 hours guided hands-on soapmaking session",
      "Formulate your own custom cold-process soap bar",
      "Pure plant oils, wild botanical stems, and molds provided",
      "Take your newly crafted soap bar home with curing guide"
    ],
    included_de: [
      "1–2 Stunden praktischer, geführter Seifensiederkurs",
      "Kreieren Sie Ihr eigenes handgerührtes Seifenstück",
      "Reine Pflanzenöle, wilde Hofkräuter und Gussformen inklusive",
      "Nehmen Sie Ihr handgemachtes Seifenstück mit Reifeanleitung nach Hause"
    ],
    times: ["Morning Slot (07:00 – 09:00)", "Mid-Morning Slot (09:30 – 11:30)", "Midday Slot (12:00 – 14:00)", "Afternoon Slot (14:30 – 16:30)"],
    times_de: ["Morgenslot (07:00 – 09:00)", "Vormittagsslot (09:30 – 11:30)", "Mittagsslot (12:00 – 14:00)", "Nachmittagsslot (14:30 – 16:30)"]
  }
];

const ALL_BLOG_DISPATCHES = [
  {
    id: "blog-27-can-ai-be-dangerous",
    title: "Can AI be dangerous?",
    category: "AI & Responsibility",
    date: "Jan 5, 2027",
    publishAt: "2027-01-05T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog27_can_ai_be_dangerous.jpg",
    url: "journal-27-can-ai-be-dangerous.html",
    excerpt: "Asking if AI can be dangerous is the same as asking if a child can be—it depends on the rules, values, and boundaries set by the user.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">This is same as asking if a child can be dangerous.</p>
      <p class="mb-4">I mean, yeah it can be dangerous, depending on the dangers it has been exposed to and the dangers it has witnessed. Who’s cause of that? The parents? The school? The babysitters?</p>
      <p class="mb-4">That’s the same case with AI—a well-listed set of rules and values will lead the AI to access and use data, as per the requirements of the user. But when the user fails to set specific rules and restrict access, as obvious as it seems, AI is going to go out there and access everything that it probably shouldn’t and use—worst case, use it against the user themselves.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Every creation has its pros and cons—it’s up to the user to use them creations correctly and also is the responsibility of the user to protect themselves from the misuse of the creation.”</p>
      </div>
      <p class="mb-4">It really is that simple. Yes.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Grounded living, clear boundaries, and honest craft.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["ResponsibleAI", "AIEthics", "AISafety", "HumanFirst", "TechTrends2027", "PurreinsFrequency"]
  },
  {
    id: "blog-26-ev-fuel-emission",
    title: "Do EV cars and bikes save the fuel emission?",
    category: "Sustainability & Realism",
    date: "Jan 4, 2027",
    publishAt: "2027-01-04T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog26_ev_fuel_emission.jpg",
    url: "journal-26-do-ev-cars-and-bikes-save-the-fuel-emission.html",
    excerpt: "Green lies state that EVs save the planet—but electricity is manmade, and its emissions require manmade solutions they don’t actually build.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">We must understand that the purpose of any vehicle is simply transportation—that is its primary function, and we can maybe add in some comforts and make them customized to our various indoor needs.</p>
      <p class="mb-4">Now these comforts came at a very heavy cost on the livestock and were incredibly time-consuming. So humans came up with a solution, and turned underground resource into fuel that fired engines, that regardless of the weight of comforts inside, could be very time-efficient. As this multiplied, the pollution that came with it also multiplied, but since this is from nature earth itself, it does not cause as big a harm as portrayed. The earth is very much capable of healing and cleansing itself.</p>
      <p class="mb-4">Now, the green lies state that use of EV saves the planet. Well it actually does the opposite and benefits only the producers of EV.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Why? Because electricity is manmade and the emissions, consequences coming from such inventions require manmade solutions—but they don’t make the solutions, do they?”</p>
      </div>
      <p class="mb-4">EV is a big battery and when a vehicle runs for hours, heats up, and has limited ventilation, you know what’s next.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Zero greenwashing, honest materials, and earth-first living.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["Greenwashing", "ElectricVehicles", "EVdebate", "ClimateRealism", "SustainableLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-25-equality-cannot-exist",
    title: "Equality cannot exist",
    category: "Nature & Perspective",
    date: "Jan 3, 2027",
    publishAt: "2027-01-03T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog25_equality_cannot_exist.jpg",
    url: "journal-25-equality-cannot-exist.html",
    excerpt: "The point of different genders and different species is the difference itself—meant to be identified, respected, and honoured, not flattened by institutions.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Women are as equal as men, they deserve the same rights and the same pay grade, they need freedom to be whatever they want to be.</p>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-4">No.</p>
      <p class="mb-4">Equality cannot exist. Not between man and woman, not between human and wild, not between anything here. Because the point of different genders and different species is the darn difference itself. It’s supposed to be identified, respected and honoured. Not let some unethical institutions define the roles that each individual does, because there are no similar grounds for comparison.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Only a mother can give birth, a father cannot take that responsibility so the mother gets some time to do the deadlifting to fix a door frame—parallelly only an elephant can roll up heavy logs, an eagle cannot do that so the elephant gets some time in the sky.”</p>
      </div>
      <p class="mb-4">It’s basic biological and chemical difference that is as obvious as they arrive.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Honoring distinct natural design, honest materials, and real craft.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["NaturalLiving", "SlowLiving", "Perspective", "BackToNature", "January2027", "PurreinsFrequency"]
  },
  {
    id: "blog-24-eating-only-veggies",
    title: "Should we all be eating only veggies to save planet earth?",
    category: "Real Food & Nature",
    date: "Jan 2, 2027",
    publishAt: "2027-01-02T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog24_eating_only_veggies.jpg",
    url: "journal-24-should-we-all-be-eating-only-veggies-to-save-planet-earth.html",
    excerpt: "Being human doesn’t mean you set nature’s rules—don’t let others decide what goes on your plate. You and your body know what’s needed; just have the courage to provide it.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">As cavemen, as survivors, as humans, we hunted and stored food for days, and this food was all that provided us proteins, vitamins, carbs—and to digest these multi-nutrients, we ate plants, fruits and fibrous veggies.</p>
      <p class="mb-4">Somewhere in the transformation and evolution, people forgot the importance of eating right food and switched to commercial supplements and capsules. Along with these green lies of somehow saving the planet by not eating meat because everyone deserves to be alive.</p>
      <p class="mb-4">I mean yeah, we all do deserve to be alive. But nature does not work like that, and the proof of that is the wild. In the wild, you see a mother lion adopt and care for a baby deer, but in the same wild you see a mother lion hunt down a bunch of grown deer to feed her own cubs. So which of this is the right way to live on this planet? Well, turns out the wild doesn’t know. They as animals have hunger, but also have emotions and values.</p>
      <p class="mb-4">Being human does not mean you set the rules—it only means being human. You can train your dogs to play and keep away from your livestock on the farm, but the second you aren’t around, the instinct and hunger kick in and it’s a whole scene in your very own space.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“The conclusion is, don’t let others decide for you—you and your body very well know what’s needed, you just have to have the courage to provide it and not question the whys or hows. That’s nature for you.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Honest ingredients, real rhythms, and zero greenwashing.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["RealFood", "IntuitiveEating", "PrimalNutrition", "WholeFoods", "FoodFreedom", "PurreinsFrequency"]
  },
  {
    id: "blog-23-love-ultimate-need",
    title: "Is love the ultimate need?",
    category: "Belonging & Reflection",
    date: "Jan 1, 2027",
    publishAt: "2027-01-01T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog23_love_ultimate_need.jpg",
    url: "journal-23-is-love-the-ultimate-need.html",
    excerpt: "You will only truly do your job, give attention, or be disciplined in a doing if you love it—and while love is the ultimate, it also comes with responsibilities and practice.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Every living beating soul needs a sense of belonging, community, comfort. When an emotion such as love can provide you with all that and more, will that be the ultimate need?</p>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-4">Maybe.<br>Yes maybe.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Because you will only truly do your job if you love it, you will only truly give attention if you love something, you will only truly be disciplined in a doing, if you love it. So while love is the ultimate, it also comes with responsibilities, it comes with its own needs, it comes with practice.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Crafted with love, attention, and daily care—right from our hands to yours.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Explore Heirloom Quilts</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["FindingBelonging", "SelfLove", "EmotionalWellness", "January2027", "IntentionalLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-22-fasting-new-moon",
    title: "Is fasting good for you?",
    category: "Wellness & Ancient Rhythms",
    date: "Dec 31, 2026",
    publishAt: "2026-12-31T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog22_fasting_new_moon.jpg",
    url: "journal-22-is-fasting-good-for-you.html",
    excerpt: "Fasting started around the new moon as an unintentional pause between hunts—today it’s less a must-do rule and more a way to listen closely to your own body.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Among many serious meditators and yogis, fasting is one of the fundamentals of the regular practices, so why do they do it?</p>
      <p class="mb-4">In the ancient times, when humans went out to hunt and bring home food, they would keep it stored for as long as it lasted and until the next available hunt, there was nothing to do but wait, and the only immediate consumption available was water, fermented and stored beverages. This was the pattern humans followed for a long time—it was completely unintentional and an out-of-choice occurrence. It so happened that around the times of new moon, nature wouldn’t be as active and moving around, so the hunt was naturally hard and needed external light, fire, effort. As with the energy naturally low around this time, no one chose to go out and hunt during those times, leading to a fast.</p>
      <p class="mb-4">This slowly turned into a pattern of ritual and the adaptation of “fasting” became a yogic thing and now sits at a must-do rather than choice, claiming things like cleansing the body, detoxing the gut and anything else that sounds irrelevant to the current world of instant availability of every kind of food and comfort.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Fasting however does cleanse the gut, but that differs from body to body and when you pay enough attention to the body, you can know when that is—which is where practices like yoga and meditation come in, just as a tool to get to know yourself better.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Honest rhythms, real nourishment, and listening to your own body.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["NewMoonIntentions", "FastingLifestyle", "GutReset", "IntentionalLiving", "SlowLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-21-wealthy-dont-choose",
    title: "The wealthy don’t choose immediately",
    category: "Quiet Luxury & Craft",
    date: "Dec 30, 2026",
    publishAt: "2026-12-30T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog21_wealthy_dont_choose.jpg",
    url: "journal-21-the-wealthy-dont-choose-immediately.html",
    excerpt: "When choices come as easy as air, wait until the influencer noise settles. Wealthy stands for silent luxury—and the moves are made in silence, not in noise.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">When choices come as easy as air, it’s flawed to get trapped in the trend or the hype. The only way to choose right is to wait—yes, wait until the influencer noise settles and when the honest reviews come out from the premium testers, invest your money into the buck. This is how to keep yours safe.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Wealthy by itself stands for silent luxury—the moves thereby are also made in silence, not in noise.”</p>
      </div>
      <p class="mb-4">Here the aim is to possess quality and elite goods, but not at the immediate availability, rather with slow assured investments. This then becomes a symbol of wealth individually.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Slow, assured craft—made to outlast the noise.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Explore Heirloom Quilts</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["QuietLuxury", "MindfulSpending", "QualityOverQuantity", "SlowInvestment", "TimelessWealth", "PurreinsFrequency"]
  },
  {
    id: "blog-20-automation-agriculture",
    title: "Automation in agriculture",
    category: "Organic AgriTech & Farming",
    date: "Dec 29, 2026",
    publishAt: "2026-12-29T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog20_automation_agriculture.jpg",
    url: "journal-20-automation-in-agriculture.html",
    excerpt: "Nature doesn’t wait when you fall sick or step away—and automated agriculture can still be organic. Organic means chemical-free, not manual labor and sweat.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">As fun as it is to do the whole tilling of the soil, sowing the seeds, watering the plants, cutting down the harvest, timing the processes, it is time-consuming—and even when you miss one of these processes, the whole plantation can be affected.</p>
      <p class="mb-4">And what I’m referring to here is on days when you fall sick, on days when you are not available to be on the farm, on days when an emergency kicks in—nature doesn’t wait, nature demands continuous care and nurture. And the way to be sure of that even in your absence is bringing in automation, whether in terms of AI or whether in terms of simple machine methodology.</p>
      <p class="mb-4">Now this might sound modern and it might take some time to set up, but once set up anything that needs looking after will be automated, and all you have to do is supervise the process and direction towards what you need it to do.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Automated agriculture can also be organic. The word organic does not refer to manual labor and sweat. It refers to chemical-free production and non-toxic cultivation.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Chemical-free, non-toxic cultivation—supported by smart rhythms.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["SmartFarming", "AgriTech", "OrganicFarming", "ChemicalFree", "SustainableFarming", "PurreinsFrequency"]
  },
  {
    id: "blog-19-humour-is-healing",
    title: "Humour is healing",
    category: "Connection & Healing",
    date: "Dec 28, 2026",
    publishAt: "2026-12-28T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog19_humour_is_healing.jpg",
    url: "journal-19-humour-is-healing.html",
    excerpt: "Sitting down with a good friend does 90% of the healing—turning pain into amusement for a few minutes sets the readiness for a real cure.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Of the many ways of healing there is, sitting down with a good friend, does 90% of the healing—why? Because you share a bond with them that you don’t with anyone else, there are references, jokes, codes only the two of you know, and that is also known as humour.</p>
      <p class="mb-4">Among many advices, comforts, and care a friend offers, there is a hidden humour in all of those small acts, that comes with a side of wit.</p>
      <p class="mb-4">Humour is healing does not mean, we are saying replace meds with stand-up comedy series, we are implying that when the body and mind are relaxed to a point where the emotion of pain and ache can turn into laughter or even amusement for a few minutes, that is setting in the readiness for a cure—be it meds, a big move, acceptance; your body can do amazing things, you just need to push the right keys and you need to do it in the right order.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“That’s the humour in itself, because finding those keys and that order, requires a bit of an effort, like finding good friends.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Made for slow evenings, warm conversations, and real rest.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["HumourIsHealing", "GoodFriends", "EmotionalWellness", "LaughterIsMedicine", "SlowLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-18-alignment-balance",
    title: "Alignment is the balance you need",
    category: "Alignment & Intentional Living",
    date: "Dec 27, 2026",
    publishAt: "2026-12-27T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog18_alignment_balance.jpg",
    url: "journal-18-alignment-is-the-balance-you-need.html",
    excerpt: "Balance goes deeper than work-life or workout-rest. One easy way into alignment is listening to your body and brain—not the noise of the mind.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Speaking about balance, the first things that pop up in your mind are, life - work, food - diet, workout - rest, but there’s much more to the reality of alignment than just these surface facts.</p>
      <p class="mb-4">Alignment is keeping active your masculine - feminine energy, timing indoor - outdoor exposure, living spirituality - reality together, controlling adventure - boundary lines, limiting health - fun, as all the foundation. Thereby making the simple decisions easier to make.</p>
      <p class="mb-4">On one side, spirituality is trying to make alignment sound like some massive engineering that requires hours of your everyday; on the other side, corporations are trying to supply convenience for you to trade off your freewill; both of which not even close to true alignment.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“One easy way to get into the process of aligning yourself is to start listening to your body and brain (not mind). The more you do that, the more you get to know yourself and the more aligned you become with your life and the direction you want to take it in.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Grounded living, honest materials, and everyday balance.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["Alignment", "IntentionalLiving", "LifeBalance", "BodyBrainWellness", "SlowLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-17-nature-affect-you",
    title: "How much can nature affect you really?",
    category: "Nature & Circadian Rhythm",
    date: "Dec 26, 2026",
    publishAt: "2026-12-26T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog17_nature_affect_you.jpg",
    url: "journal-17-how-much-can-nature-affect-you-really.html",
    excerpt: "When indoor light, late work hours, and jet lag take over, alarms step in—the real question isn’t how much nature can affect us, but how much a break from nature can.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Everything syncs with nature they say—maybe, but what happens when late work hours kick in? When a cranky mood swings in? When jet lag lands in? What role does nature then play?</p>
      <p class="mb-4">The thing about nature is, it is very effective when we routinely are exposed to natural elements such as sunlight, soil, water bodies and fresh air. When we do not expose ourselves to these regularly, our body cycle changes and it changes according to the exposure to indoor light, temperature, self-discipline. So here come your alarms, reminders, timelines.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“The question should not be about how much nature can really affect us, because nature is the reason we’re here daily, it is really the effect of nature that we’re alive and living—the real question should be, how much a break from nature can really affect us.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Stay close to natural elements—sunlight, soil, fresh air, and pure organic craft.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["CircadianRhythm", "MorningSun", "NatureReset", "Grounding", "SlowLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-16-comfort-is-the-key",
    title: "Comfort is the key",
    category: "Mindful Living & Balance",
    date: "Dec 25, 2026",
    publishAt: "2026-12-25T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog16_comfort_is_the_key.jpg",
    url: "journal-16-comfort-is-the-key.html",
    excerpt: "Out there is an untrue rage about grinding with no breaks, but the only way to make it is to grind a bit, rest a bit, break a bit—and find your own balance of comfort and exploration.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Out there is an untrue rage about grinding all day all night until you make it and don’t rest until you make it and no breaks until you make it, but the only way to make it is to grind a bit, rest a bit, break a bit.</p>
      <p class="mb-4">You need to find your comfort and percentile it according to your personal being. It cannot be curated with comparison to anyone else’s. It needs to be personalised, and the only way to do that is to try and try until you find your comfort.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Yes do it from your comfort zone, yes do it from home, yes do it from convenience but also, go out, be explorative, do experiments; finding comfort in doing both of these at balance is the key.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Heirloom organic cotton comfort, handcrafted for slow mornings and deep rest.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Explore Heirloom Quilts</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "ComfortIsTheKey", "SlowLiving", "AntiHustle", "MindfulBalance", "RestIsProductive"]
  },
  {
    id: "blog-15-luxury-convenience",
    title: "Is luxury all about convenience?",
    category: "Slow Luxury & Living",
    date: "Dec 24, 2026",
    publishAt: "2026-12-24T04:45:00+05:30",
    readTime: "2 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog15_luxury_convenience.jpg",
    url: "journal-15-is-luxury-all-about-convenience.html",
    excerpt: "True luxury is the freedom to choose between convenience and experience—sweating a bit to harvest carrots from the soil, or ordering them on a grocery app.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">True luxury is about freedom to choose between convenience and experience. You could spend time, money and sweat a bit to harvest a bunch of carrots, or you could just get it off of a grocery app.</p>
      <p class="mb-4">Choosing to spend time, money, and sweat out whilst harvesting a bunch of the food, gives one an experience of daily farm routine, but this also doesn’t need one to commit to the routine and do it daily, when the affordability of getting it from the grocery app exists.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“So it is as much about experience as it is about convenience.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Honest farmstead craft—choose the experience when you want it.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["SlowLuxury", "IntentionalLiving", "FarmToTable", "QuietLuxury", "SlowLiving", "PurreinsFrequency"]
  },
  {
    id: "blog-14-long-lasting-quality",
    title: "Why choose a long lasting product when you can switch according to trend?",
    category: "Conscious Parenting & Craft",
    date: "Dec 23, 2026",
    publishAt: "2026-12-23T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog14_long_lasting_quality.jpg",
    url: "journal-14-why-choose-a-long-lasting-product-when-you-can-switch-according-to-trend.html",
    excerpt: "Trend doesn’t sit on the same bench as quality all the time. Protecting your baby’s breathing skin while they sleep is just as important as the food that goes inside them.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">When it comes to quality, trend doesn’t sit on the same bench all the time—sometimes it does and sometimes it doesn’t. However, when it comes to health and being healthy parents, it is necessary to sit on the same bench as quality always.</p>
      <p class="mb-4">As per being healthy, it not only includes food—it includes also the clothing worn, content consumed, behaviour pattern recognition and correction, ground and so on. Here, at UP Purreins, we try to cover the clothing part of the charts whilst your baby is fast asleep. So health is given priority even when asleep and dozy. We also try to take you to the clouds and within, so your lil one’s dreams can fly as high as ever without worrying about microplastics or toxic chemical washings.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Skin also happens to be one of the breathing organs of the body, and most sensitive in babies and kids, so protecting that would be primary—just as important as the food that goes inside them.”</p>
      </div>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>Does that mean you don’t follow trend? Well, not exactly—but rather don’t follow every trend, and before you do follow the ones, check with the materials and care instructions.</span></div>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Heirloom organic cotton quilts—free of microplastics and toxic chemical washings.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Explore Heirloom Quilts</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "QualityOverTrend", "HealthyParenting", "MicroplasticFree", "OrganicBabyQuilts", "BreathingSkin"]
  },
  {
    id: "blog-13-consistency-is-rort",
    title: "Consistency is rort",
    category: "Farmstead Lore & Rhythm",
    date: "Dec 22, 2026",
    publishAt: "2026-12-22T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog13_consistency_is_rort.jpg",
    url: "journal-13-consistency-is-rort.html",
    excerpt: "Even nature isn’t consistent with its doings. Real growth means staying solid to your ground and shifting practices as your stage changes—rather than following consistency just to tick it on paper.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Everyone’s talking about consistency like it’s the only way to hit the milestone. But the thing about consistency is that it’s highly unnatural—even nature isn’t consistent with its doings. The way to a milestone according to nature is to stay solid to your ground with all the changes happening around.</p>
      <p class="mb-4">Now think of a small seed growing: the seed grows every day, but it’s not all physically visible. Sometimes it grows underground making its roots and foundation strong, and it even changes according to the stage of growth it’s in—when the plant is ready to bear fruits, it doesn’t continue sending out new leaves as usual, instead it sends the energy to sweeten the fruit.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“The same way, a set of practices must be strictly followed until it’s necessary, and then you must change the set of practices to keep real growth happening in real time, rather than trying to follow consistency just to make it tick on paper.”</p>
      </div>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>Here at Purreins Frequency, we continue to make a single-flavoured soap until the leaves are dried and readily available, and then we switch to the next available flavour until it grows, and so on with the others.</span></div>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Seasonal batches, crafted strictly in rhythm with what the farm yields.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "ConsistencyIsRort", "SeasonalRhythm", "RealGrowth", "NaturalCycles", "SmallBatchSoaps"]
  },
  {
    id: "blog-12-ai-replacement",
    title: "AI replacement is a good thing?",
    category: "Sustainable AI & Homesteading",
    date: "Dec 21, 2026",
    publishAt: "2026-12-21T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog12_ai_replacement.jpg",
    url: "journal-12-ai-replacement-is-a-good-thing.html",
    excerpt: "When your body needs healing time, AI replacement is a good thing—handling plant watering, harvest tracking, warehouse inventory, and basic healthcare coordination while you supervise its limits.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Being a farmer and running a production line of Organically sourced and hand crafted products, coming from us, would probably sound appropriate as it should be.</p>
      <p class="mb-4">Yes, AI replacement is a very good thing, because remember when I said misalignment in body needs its healing time? Yes, those are the times you’d wish you had AI doing your work, and that’s available now, easy as ever. Think about not having to worry about watering the plants? Keeping track of ripened produce and harvest time from right within your couch?</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm space-y-2.5 font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>Along with physical replacement, it can also do your inventory management of the warehouse, feed, bedding change, seed timeline and many other tiny details without you having to keep a calendar reminder and alerts.</span></div>
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>And it can also assist you with basic healthcare had you put in your very detailed health conditions and your needs. It can also contact your healthcare providers on your behalf and pull off some more cool tasks if you assign it right.</span></div>
      </div>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Word of caution is that though you give it all these tasks, you need to supervise its actions like you would with a kid going to school—that’s one way you can protect your privacy and keep it within limits of using your data.”</p>
      </div>
      <p class="font-serif italic text-xl sm:text-2xl text-[#E2C9A5] mb-6">Happy AI-ing, do check out our AI powered farm store for premium fresh produce products.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Explore our AI-assisted, organically sourced farmstead creations.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "AIReplacement", "SustainableAI", "OrganicHomestead", "HealingTime", "DataPrivacy"]
  },
  {
    id: "blog-11-productivity-pace",
    title: "How much productivity is productive?",
    category: "Farmstead Lore & Rhythm",
    date: "Dec 20, 2026",
    publishAt: "2026-12-20T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog11_productivity_pace.jpg",
    url: "journal-11-how-much-productivity-is-productive.html",
    excerpt: "Whatever you do needs consistency, but too much consistency is toxic and backfires into destruction. At Purreins Frequency, we prioritize health, quality, and products—strictly in that order.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Whatever you do and aim for it to be productive needs consistency—but too much consistency is actually toxic and can backfire on productivity, making it more of a force than a want.</p>
      <p class="mb-4">So how productive should you be to make it effective productivity?</p>
      <p class="mb-4">Let’s say, we at Purreins Frequency need to water all the farm plants once a day, every day. So what happens when we fall sick? We have another one of us doing it on our behalf, and other work—such as shipment, delivery, or manufacturing—is pushed to the next day.</p>
      <p class="mb-4">We are honest about this, because in reality forced consistency doesn’t actually lead to productivity, but rather destruction—causing damage to health and hence multiple departments henceforth.</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>At Purreins Frequency, we prioritise health, quality, and products—strictly in that order. Whichever serves the immediate need is provided. At the end of the day, we want to provide our users with the best quality products at the expected time range.</span></div>
      </div>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“One message for the day we’d like to put out there is that misalignment in body, plant, or quality can only be aligned with extra time and not instantly, because we strictly forbid the use of chemicals and antibiotics.”</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Honest farming, living soil, and handcrafted rhythms.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "EffectiveProductivity", "ToxicConsistency", "HealthFirst", "NaturalAlignment", "ExtraTimeOverShortcuts", "ChemicalFreeFarm"]
  },
  {
    id: "blog-10-banana-leaf-soap",
    title: "Why do we make banana soaps from leaf not the fruit?",
    category: "Artisan Craft & Science",
    date: "Dec 19, 2026",
    publishAt: "2026-12-19T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog10_banana_leaf_soap.jpg",
    url: "journal-10-why-do-we-make-banana-soaps-from-leaf-not-the-fruit.html",
    excerpt: "Yes, our banana soaps are made from freshly harvested banana leaves from our farm. With natural antimicrobial detox properties, green-tea-level anti-inflammatory compounds, and natural UV shielding, they heal from the root.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Yes, our banana soaps are made from the banana leaves, freshly harvested from our farm. It focuses on cleansing and evening skin texture.</p>
      <p class="mb-4">The banana leaf is known for its antimicrobial properties, acting as a natural detox on your skin. It also has the same anti-inflammatory presence found in green tea—this strips away any acne or redness from the surface, and regular use can cure it from the root too. One other cool factor is that banana leaves are natural shielders, protecting your skin from intense sun exposure and artificial UV indoor light exposure.</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>If initial usage causes burning or irritation on skin, please give a break of a few days before using it again. As the antimicrobial effect starts working, it may cause burning on some sensitive skin types—this just means that the soap is doing good on you and is healing something from underneath.</span></div>
      </div>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">We take full responsibility in saying this: “Nothing in nature is allergic—especially nothing that is edible is ever allergic—until you have antibiotics inside that are killing your good bacterias inside and confusing your body on the natural digestive process,” hence our soaps are safe naturally.</p>
      </div>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Detox, shield, and heal from the root with our farm-harvested soaps.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store &amp; Explore Soaps</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "BananaLeafSoap", "NaturalUVShield", "AntimicrobialDetox", "NothingInNatureIsAllergic", "RootHealing"]
  },
  {
    id: "blog-09-swaddle-is-addictive",
    title: "Swaddle is addictive.",
    category: "Conscious Parenting & Rhythm",
    date: "Dec 18, 2026",
    publishAt: "2026-12-18T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog9_swaddle_quilt.jpg?v=4",
    url: "journal-09-swaddle-is-addictive.html",
    excerpt: "Swaddling helps babies sleep, they say—but only till they mature into their bodies. Once they show the first signs of rolling over, keeping them swaddled stops them from exploring their limbs and syncing with nature.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Swaddle your baby and that helps them relax and sleep better; they say.</p>
      <p class="mb-4">Well, yes—swaddling your baby helps them sleep better and probably relax too, <strong class="text-[#E2C9A5] font-medium">but only till they mature.</strong> Babies mature? Yes, babies mature into their bodies and try learning to use their body parts, move around, and even try talking. So to facilitate these movements, you stop swaddling your baby when they show the first signs of rolling over onto their tummy.</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>Disclaimer: If you keep them swaddled and simulating the feeling of still being in the womb, it prevents them from trying to move anything at all.</span></div>
      </div>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“Does that mean you should completely stop swaddling your baby, even when rocking them to sleep? YES, because babies haven't yet synced with the circadian rhythm of nature—they will try to explore their body anytime they're awake. This can be early in the morning, middle of the day, or even middle of the night.”</p>
      </div>
      <p class="mb-4">Your role as a parent is to give them the feeling of being secure and safe, and the space to grow up into a fully developed little human to big human.</p>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] font-bold pt-4 mt-4 border-t border-[#E2C9A5]/15 mb-6">You can cover them gently with a <span class="text-[#D6AB66]">throw blanket or even a quilt</span>, while keeping the temperature just right—this will help them relax and rock them to sleep naturally.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Wrap them in breathable, hand-stitched organic cotton quilts &amp; throws.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Explore Heirloom Quilt Rolls</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "ConsciousParenting", "CircadianRhythm", "LetBabiesMove", "HeirloomQuilts", "NaturalGrowth"]
  },
  {
    id: "blog-07-lactose-intolerant",
    title: "We are all naturally Lactose intolerant?",
    category: "Nutrition & Intuition",
    date: "Dec 17, 2026",
    publishAt: "2026-12-17T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog7_lactose_intolerant.jpg",
    url: "journal-07-we-are-all-naturally-lactose-intolerant.html",
    excerpt: "Yep, we are all naturally lactose intolerant. But this fact hides behind the chemicals in commercial pasteurization. Stopping dairy early gives your body time to make space for good bacteria.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Yep, we are all naturally lactose intolerant. But this fact hides behind the many chemicals added to the commercial pasteurization process that makes digestion more suitable for the short term. Continued intake of this eventually trains your body to digest it as normal food over time.</p>
      <p class="mb-4">The true effect of dairy products flares up either when you are too sensitive to it as a baby, or when you give it a long break and come back to it. First one, is as good as very good reflex and high presence of good bacteria. The second one, is where your body heals and clears away the bad bacteria and the natural effect shows.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“So does that mean you should stop taking in dairy and never have it again? Not quite, but yeah, because it is not doing anything but stocking up a set of illnesses that will show when your body gets old and doesn't have the young strength to keep producing new good bacteria.”</p>
      </div>
      <p class="mb-4">Stopping it early will give your body time to clear it out and make space for new good bacteria that will stay healthy and multiply through your old age and more.</p>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] font-bold pt-4 mt-4 border-t border-[#E2C9A5]/15">Well, you still need some kind of “milk” to take in your Matcha and Tea and Coffee, yes, and you have various options to choose from: Coconut milk. Cashew milk. Almond milk. Rice milk. Groundnut milk. La la la.</p>
    `,
    tags: ["PurreinsFrequency", "LactoseIntolerance", "DairyTruth", "PlantMilks", "GutBacteria", "RealNutrition"]
  },
  {
    id: "blog-06-soaps-made-of",
    title: "What are soaps made of?",
    category: "Artisan Craft & Science",
    date: "Dec 16, 2026",
    publishAt: "2026-12-16T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog6_soap_ingredients.jpg",
    url: "journal-06-what-are-soaps-made-of.html",
    excerpt: "At Purreins Frequency, we use all farm produced ingredients with one “chemical agent” called Sodium Hydroxide NaOH, the breakdown of Sea Salt using electricity. Simple and heavy is the way to squishy skin.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">At Purreins Frequency, we use all farm-produced ingredients with one “chemical agent” called Sodium Hydroxide (NaOH), which is the breakdown of Sea Salt using electricity. This in real language is not a chemical—it's a byproduct of nature.</p>
      <p class="mb-4">So our soaps are, oh so gently, blessed by Sea Breeze, and we add to that our freshly sourced products from cows and soil. We wouldn't claim to be 100% natural, because the process of turning Sea Salt into NaOH crystals is not natural, BUT we will claim and stand by being the brand that makes use of this byproduct crystal in the most ORGANIC WAY possible.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“We obviously cannot disclose the exact components for trademark reasons, but we assure you that when you use our soaps, the rich mixture of cleansing and nourishing will make your skin feel healthy and hungry for more ^_^”</p>
      </div>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] mb-6">Simple and heavy is the way to squishy skin.</p>
      <div class="my-6 p-6 bg-[#4E693B]/20 border border-[#8EB264]/30 rounded-sm text-center">
        <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] italic mb-3">Click here to experience luxurious showering with our organic soaps.</p>
        <a href="shop.html" class="inline-flex items-center gap-2 px-6 py-3 bg-[#4E693B] hover:bg-[#688450] text-[#E2C9A5] text-xs uppercase tracking-widest font-semibold rounded-sm transition">
          <span>Visit Farm Store</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    `,
    tags: ["PurreinsFrequency", "WhatAreSoapsMadeOf", "SeaBreezeSoap", "ColdProcessTruth", "SodiumHydroxide", "SquishySkin", "FarmsteadStore"]
  },
  {
    id: "blog-05-ai-speed",
    title: "How fast should your AI agent be?",
    category: "Technology & Mindset",
    date: "Dec 15, 2026",
    publishAt: "2026-12-15T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog5_ai_agent_speed.jpg",
    url: "journal-05-how-fast-should-your-ai-agent-be.html",
    excerpt: "AI is not a person, but hey it is kind of a person, right? Be nice to AI, give it time, let it cook. We eat heavy breakfast, heavy lunch and heavy dinner everyday, but we eat 3 times, not all at once.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">AI is not a person, but hey it is kind of a person, right?</p>
      <p class="mb-4">Let’s be realistic about our expectation from AI just because it's AI. It is a tool that is here to make our lives easier, but not jetfast, we don't even need that.</p>
      <p class="mb-4">One, it's going to crash the damn agent for loading it with so much task within an unrealistic timeframe. Think about it: asking your Mac to run 5 YouTube videos in the background, while asking it to export 6 keys as PDFs, while asking it to install 7 softwares, while asking it to update the existing 8 apps, while trying to ask it to also edit your photos. Your computer is going to heat up so much, you could start cooking on it.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“THAT is exact, rather more happens when you ask your AI agents to do all these tasks together and be insanely fast at it. It's burning tokens, data, and internet at an insane rate that's not even comparable, qualifying for a big downtime. For days. Yes.”</p>
      </div>
      <p class="mb-4 font-serif text-xl sm:text-2xl text-[#E2C9A5] italic">Be nice to AI, give it time, let it cook.</p>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] font-bold pt-4 mt-4 border-t border-[#E2C9A5]/15">We here at Purreins Frequency, eat heavy breakfast, heavy lunch and heavy dinner everyday, but we eat 3 times, not all at once.</p>
    `,
    tags: ["PurreinsFrequency", "AINotJetFast", "LetItCook", "AgentMindset", "HeavyBreakfast", "RhythmOverSpeed"]
  },
  {
    id: "blog-04-sustainable-ai",
    title: "Sustainable AI?",
    category: "Technology & Ecology",
    date: "Dec 14, 2026",
    publishAt: "2026-12-14T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog4_sustainable_ai.jpg",
    url: "journal-04-sustainable-ai.html",
    excerpt: "In the world of AI skyrocketing every second and sustainability figuring out a way to conclude itself, AI by itself can be or already is sustainable. When AI does technical things for me, I can give my human hours to the farm.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">Yes, you read that right. In the world of AI skyrocketing every second and sustainability figuring out a way to conclude itself, AI by itself can be or already is sustainable.</p>
      <p class="mb-4">Being a farmer, I say this because when AI does technical things for me on the computers, on the machines, and on my phones, I can give my human time and working hours into the farm harvesting, nurturing my seeds, and meditating with the sun.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“AI is actually making our life sustainable in a way that the human race has not yet fully understood its capabilities. If you tap into the mechanics of AI and configure it to work for you, then you can work on yourself and spiritually take yourself to a level where the world actually feels like bliss.”</p>
      </div>
      <p class="mb-4">You can start by giving more time to learning what AI is and what your everyday is, and connecting the two to each other so the automatics are done by the AI, and the thinking, creativity, and manufacturing are done by you.</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm space-y-2.5 font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>Automatics, technical maintenance, and data routing belong to algorithms.</span></div>
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>Soil tending, craftsmanship, sensory feeling, and presence belong to humans.</span></div>
      </div>
      <p class="font-serif text-lg sm:text-xl text-[#E2C9A5] pt-4 mt-4 border-t border-[#E2C9A5]/15">This might seem like a techie dev statement, but <strong class="text-[#D6AB66] font-semibold">AI is the essential ground for sustainability.</strong></p>
    `,
    tags: ["PurreinsFrequency", "SustainableAI", "FarmsteadTech", "NatureAndCode", "ConsciousAutomation", "HumanHours"]
  },
  {
    id: "blog-03-rushing",
    title: "What’re we all rushing towards?",
    category: "Slow Living & Philosophy",
    date: "Dec 13, 2026",
    publishAt: "2026-12-13T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog3_rushing.jpg",
    url: "journal-03-what-are-we-all-rushing-towards.html",
    excerpt: "AI is good - Assistance is good - Speed is good. But none of that can equal nature, the process of nature, the sequence of nature. The only way to get healthy, is to slow down.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">AI is good - Assistance is good - Speed is good.</p>
      <p class="mb-4">But none of that can equal nature, the process of nature, the sequence of nature.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic leading-relaxed">“The only way to get healthy, is to slow down. Not shut down, just slow down, take a moment, question yourself, run through your goals, prioritise them, realise them, balance them, with your self existence.”</p>
      </div>
      <p class="mb-4">Yes, achieving is important, but you need to be there to achieve it. You are as much important as the goals you have. And the way to do is the be alive, be healthy, be active.</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm space-y-2.5 font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>There is a race, one that we made for ourselves, nothing that nature made against us, except the food chain (which some of us aren’t even aware of).</span></div>
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>To be part of the human race, you need to be aligned with the nature’s race at the least.</span></div>
      </div>
      <p class="font-serif text-lg sm:text-xl text-[#E2C9A5] pt-4 mt-4 border-t border-[#E2C9A5]/15">There’s no time, you might say, yes, there is no time, for yourself, you are giving away all your time to the race and others in the race. <strong class="text-[#D6AB66] font-semibold">The rushing will stop when you get this context.</strong></p>
    `,
    tags: ["PurreinsFrequency", "SlowDown", "SequenceOfNature", "StopTheRush", "MindfulPace", "HumanExistence"]
  },
  {
    id: "blog-02-hard-way",
    title: "Why’re we doing everything the hard way?",
    category: "Farmstead Lore",
    date: "Dec 12, 2026",
    publishAt: "2026-12-12T04:45:00+05:30",
    readTime: "3 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog2_hard_way.jpg?v=2",
    url: "journal-02-why-are-we-doing-everything-the-hard-way.html",
    excerpt: "In the world of AI and ultrafast moving times, why is Purreins Frequency going into the forests and living a convenience-free life? Convenience and speed isn’t the way towards getting healthy.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">In the world of AI and ultrafast moving times, why is Purreins Frequency going into the forests and living a holistic, convenience-free life?</p>
      <p class="mb-4">Well, turns out, that convenience and speed isn’t the way towards getting healthy.</p>
      <p class="mb-4">All our plants and all our soaps are made Organically, as in made By Nature, not by intimidating the process of nature. The time needed to do that is the time we use to focus on our human instincts and soul purpose of being on planet earth.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60 space-y-1.5">
        <p class="font-serif text-xl sm:text-2xl text-[#D6AB66] italic">Sounds spiritual?</p>
        <p class="text-xs sm:text-sm text-[#CBB89D]/80 leading-relaxed">Not quite, not everything that is about Nature and holistic living, has to do with spirituality, most has to do with just existing and being in sync with the elements.</p>
      </div>
      <div class="space-y-2.5 bg-[#4E693B]/10 border border-[#8EB264]/20 p-5 rounded-sm my-6 text-xs sm:text-sm">
        <div class="flex items-start gap-2.5"><span class="text-[#8EB264] font-mono">✦</span><p>Waking up with sun, falling asleep with the sun, using the rain, <strong class="text-[#D6AB66] font-semibold uppercase tracking-wide">IS the EXERCISE.</strong></p></div>
        <div class="flex items-start gap-2.5"><span class="text-[#8EB264] font-mono">✦</span><p>Tilling the soil, harvesting produce, making food, <strong class="text-[#D6AB66] font-semibold uppercase tracking-wide">IS the GYM.</strong></p></div>
        <div class="flex items-start gap-2.5"><span class="text-[#8EB264] font-mono">✦</span><p>Keeping it healthy, watching it grow, multiplying it, <strong class="text-[#D6AB66] font-semibold uppercase tracking-wide">IS the TASK.</strong></p></div>
      </div>
      <p class="mb-4">Get through all this, in the day, and the time you have remaining, is what you will need to start being spiritual.</p>
      <p class="font-serif text-xl sm:text-2xl text-[#E2C9A5] font-bold pt-4 mt-4 border-t border-[#E2C9A5]/15">It’s not the hard way, it’s the only way.</p>
    `,
    tags: ["PurreinsFrequency", "ConvenienceFree", "NatureIsTheGym", "ForestLiving", "OrganicallyMade", "FarmsteadRhythm"]
  },
  {
    id: "blog-01-eating-healthy",
    title: "Is eating healthy, healthy?",
    category: "Nutrition & Intuition",
    date: "Dec 11, 2026",
    publishAt: "2026-12-11T04:45:00+05:30",
    readTime: "4 min read",
    author: "Purreins Frequency",
    image: "assets/images/blog1_eating_healthy.jpg?v=2",
    url: "journal-01-is-eating-healthy-healthy.html",
    excerpt: "In the world of AI crafting us diet charts, what does eating healthy look like? Eating what is right for your body and your metabolism. Forget the charts, forget the supplements.",
    content: `
      <p class="text-base sm:text-lg text-[#E2C9A5] font-normal leading-relaxed mb-4">In the world of AI crafting us diet charts, what does eating healthy look like? It looks vegan? Organic? Fresh?</p>
      <p class="mb-4">Eating healthy in simple means, eating what is right for your body and for your metabolism. It means giving your body exactly what it is asking for. It is feeling satisfied with what you've eaten. It is what builds your body for you. Forget the charts, forget the supplements, forget the timing. Just curate your diet for the first few days to ‘eating all the things that you crave for’.</p>
      <div class="my-6 p-5 bg-[#4E693B]/10 border border-[#8EB264]/20 rounded-sm space-y-2.5 font-mono text-xs sm:text-sm tracking-wide">
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>This first step will take you to a clean transition from unorganized to organic eating.</span></div>
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>This step will give you a balanced diet between cravings and nutrition.</span></div>
        <div class="flex items-start gap-2.5 text-[#E2C9A5]"><span class="text-[#D6AB66] font-bold">✦</span><span>This will eventually set tone for daily food and festive food.</span></div>
      </div>
      <p class="mb-4">Only thing to keep on mind is that, feeding your mind is the only way to quiet it and focus on what your body needs. In traditional plans, this probably sounds unhealthy, but its actually the opposite of that. When you push away to noise, the underlying problem shows up, for instance, craving sugar is a result of missing glucose in your diet, sugar may temporarily mask that away, but the glucose is still lacking.</p>
      <div class="py-3 my-6 pl-5 border-l-2 border-[#D6AB66]/60">
        <p class="font-serif text-lg sm:text-xl text-[#D6AB66] italic leading-relaxed">“On our first chat, we are obviously taking sugar as the topic, because everyone flags it as unhealthy, the truth however is that sugar disguises itself in many forms; some that are healthy; some that are unhealthy. You need to find the forms of sugar that are healthy for you.”</p>
      </div>
      <div class="space-y-1.5 py-2 font-serif text-lg sm:text-xl text-[#E2C9A5]">
        <p class="text-[#CBB89D]/75">Not because the Internet said so.</p>
        <p class="text-[#CBB89D]/75">Not because the video said so.</p>
        <p class="text-[#D6AB66] font-bold italic">But because your body is saying so.</p>
      </div>
      <p class="font-serif italic text-xl sm:text-2xl text-[#E2C9A5] pt-5 mt-5 border-t border-[#E2C9A5]/15">Take time, give yourself the time and feeding that it needs to identify these, have a sugary day ^-^</p>
    `,
    tags: ["PurreinsFrequency", "IntuitiveEating", "BodyWisdom", "RealFoodNutrition", "EatWhatYouCrave", "NaturalSugars"]
  }
];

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
    a: "Yes! Every single bar of UP Purreins soap is cold-processed using only fresh cold-pressed coconut oil as the nourishing base, and the pure farm-harvested flavor in the soap's name itself. No fillers, no castor oil, no shea butter, no artificial dyes, and completely free of synthetics."
  },
  {
    q: "Can we place bespoke or corporate gifting orders for individual artisanal goods?",
    a: "Yes! We curate individual bespoke gift selections of our 120g 3D soaps and heirloom silk-cotton quilts in plastic-free packaging for discerning individuals, weddings, and boutique hospitality."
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
    category: "Handcrafted 3D Soaps",
    category_de: "Handgefertigte 3D-Seifen",
    minOrder: "50–90 Bars (Assorted 120g varieties: Coconut, Banana Leaf, Bamboo Leaf, Moringa Leaf, Papaya Leaf, Tulsi Leaf, Turmeric)",
    minOrder_de: "50–90 Seifenstücke (gemischte 120-g-Sorten: Kokos, Bananenblatt, Bambusblatt, Moringablatt, Papayablatt, Tulsiblatt, Kurkuma)",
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
    focus: "3D Soaps, GOTS Quilt Rolls, Farm Leaves",
    highlight: "Kerala's premier youth & conscious lifestyle flea market",
    status: "Upcoming Edition"
  },
  {
    id: "mkt-kochi-naattunanma",
    name: "Naattunanma Organic Farmers Market",
    city: "Kochi",
    venue: "Govt LP School Grounds, Kakkanad",
    timing: "Every Sunday Morning (8:00 AM – 11:00 AM)",
    focus: "3D Soaps & Heirloom Quilts",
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
  "The 7 3D Bubble Cubes": "Die 7 3D-Bubble-Cube-Seifen",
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
  "3D Soaps": "3D-Seifen",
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
    cart_empty_msg: "Browse our heirloom quilts, throws, and handcrafted 3D soaps.",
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
    cart_empty_msg: "Entdecken Sie unsere Erbstück-Steppdecken, Plaids und handgefertigten 3D-Seifen.",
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
      if (!el.querySelector('img') && !el.querySelector('svg, i[data-lucide]') && !el.classList.contains('header-logo-link') && el.textContent.trim().length > 0) {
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
