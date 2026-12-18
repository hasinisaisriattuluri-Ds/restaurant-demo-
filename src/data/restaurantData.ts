export interface SignatureDish {
  id: string;
  name: string;
  region: string;
  price: number;
  dietary: string[];
  description: string;
  pairingNote: string;
  image: string;
  imageAlt: string;
}

export type MenuCategoryId =
  | 'starters'
  | 'tandoor'
  | 'curries'
  | 'biryani'
  | 'desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  region: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isChefSpecial?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  alt: string;
  spanWide?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  occasion: string;
}

export interface OpeningHour {
  days: string;
  service: string;
  hours: string;
}

export const RESTAURANT_INFO = {
  name: 'The Spice Garden',
  tagline: 'Open-Fire Indian Kitchen & Botanical Dining Room',
  addressLine1: '142 Botanical Row, West End',
  addressLine2: 'London W1K 4QT',
  phoneDisplay: '+1 (555) 019-2834',
  whatsappNumberRaw: '15550192834', // Clearly marked placeholder WhatsApp number
  whatsappPlaceholderNote: 'Placeholder reservation number — replace with your live WhatsApp Business line before launch.',
  email: 'concierge@thespicegarden.example',
  mapsQueryUrl: 'https://maps.google.com/?q=Mayfair+Botanical+Garden+London',
};

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_spice_garden_table_1797574069078.jpg',
  spiceCraft: '/src/assets/images/about_spice_craft_1797574069211.jpg',
  roganJosh: '/src/assets/images/dish_lamb_rogan_josh_1797574069917.jpg',
  tandooriPrawns: '/src/assets/images/dish_tandoori_prawns_1797574070570.jpg',
  awadhiBiryani: '/src/assets/images/dish_awadhi_biryani_1797574082406.jpg',
  diningRoom: '/src/assets/images/gallery_dining_ambiance_1797574079006.jpg',
};

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'kashmiri-rogan-josh',
    name: 'Kashmiri Lamb Shank Rogan Josh',
    region: 'Srinagar Heritage',
    price: 34,
    dietary: ['Gluten-Free', 'Slow-Braised'],
    description:
      'Eight-hour braised Welsh lamb shank simmered in Kashmiri red chili infusion, caramelized shallot jus, saffron threads, and roasted almond slivers.',
    pairingNote: 'Best paired with Smoked Butter Naan or aged Syrah',
    image: IMAGES.roganJosh,
    imageAlt: 'Hammered copper bowl of Kashmiri Lamb Shank Rogan Josh garnished with saffron and toasted almonds',
  },
  {
    id: 'malabar-tandoori-prawns',
    name: 'Charred Malabar Tiger Prawns',
    region: 'Kerala Coast',
    price: 31,
    dietary: ['Gluten-Free', 'Clay Tandoor'],
    description:
      'Wild-caught tiger prawns marinated in Tellicherry black pepper, Kashmiri chili, and saffron yogurt, blistered over white-hot binchotan charcoal.',
    pairingNote: 'Served with emerald mint-coriander emulsion and charred lime',
    image: IMAGES.tandooriPrawns,
    imageAlt: 'Tandoori Jumbo Tiger Prawns on dark ceramic stoneware with emerald mint sauce and charred lime',
  },
  {
    id: 'awadhi-parda-biryani',
    name: 'Awadhi Parda Handi Biryani',
    region: 'Lucknow Royal Kitchen',
    price: 29,
    dietary: ['Vegetarian Option', 'Tableside Unsealed'],
    description:
      'Two-year aged Dehraduni basmati steamed under a golden pastry dome with Kashmiri saffron, rosewater, crispy shallots, and winter jackfruit or spiced lamb.',
    pairingNote: 'Accompanied by chilled pomegranate and roasted cumin raita',
    image: IMAGES.awadhiBiryani,
    imageAlt: 'Earthenware clay handi of Awadhi Dum Biryani with golden pastry crust and pomegranate raita',
  },
  {
    id: 'grand-maharaja-feast',
    name: 'Old Delhi Murgh Makhani & 24-Hour Dal',
    region: 'Delhi & Punjab',
    price: 38,
    dietary: ['Sharing Feast', 'Chef’s Signature'],
    description:
      'Char-grilled free-range chicken simmered in heirloom vine tomato and fenugreek velvet gravy alongside black urad lentils slow-cooked overnight on embers.',
    pairingNote: 'Served for the table with flaky garlic-nigella naan',
    image: IMAGES.heroFeast,
    imageAlt: 'Copper bowls of Murgh Makhani, 24-hour Dal Makhani, saffron rice, and blistered garlic naan',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    label: 'Starters & Chaat',
    subtitle: 'Crisp street-inspired plates balanced with tamarind, yogurt, and garden herbs',
  },
  {
    id: 'tandoor',
    label: 'Tandoor & Charcoal',
    subtitle: 'Skewered meats, coastal seafood, and artisan paneer roasted over glowing embers',
  },
  {
    id: 'curries',
    label: 'Regional Curries',
    subtitle: 'Copper-pot sauces built from whole spices ground fresh each morning',
  },
  {
    id: 'biryani',
    label: 'Biryani & Breads',
    subtitle: 'Saffron-layered aged basmati and hand-stretched clay-oven flatbreads',
  },
  {
    id: 'desserts',
    label: 'Desserts & Chai',
    subtitle: 'Cardamom-infused confections and single-estate Assam masala infusions',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters & Chaat
  {
    id: 'palak-patta-chaat',
    name: 'Crisp Baby Spinach Chaat',
    category: 'starters',
    price: 15,
    region: 'Old Delhi',
    description: 'Gram-flour battered baby spinach leaves, whipped yogurt, aged date-tamarind glaze, ruby pomegranate, and crisp sev.',
    isVegetarian: true,
    isGlutenFree: true,
    isChefSpecial: true,
  },
  {
    id: 'scallops-moilee',
    name: 'Pan-Seared Scallops in Coconut Moilee',
    category: 'starters',
    price: 22,
    region: 'Alleppey',
    description: 'Hand-dived scallops over golden turmeric coconut broth, tempered mustard seeds, ginger julienne, and curry leaf oil.',
    isGlutenFree: true,
  },
  {
    id: 'samosa-tart',
    name: 'Heirloom Potato & Green Pea Samosa',
    category: 'starters',
    price: 14,
    region: 'Jaipur',
    description: 'Flaky ajwain pastry filled with crushed coriander-spiced Yukon potatoes, green peas, and roasted fennel chutney.',
    isVegetarian: true,
    isVegan: true,
  },
  {
    id: 'lamb-galouti',
    name: 'Saffron Lamb Galouti Kebab',
    category: 'starters',
    price: 21,
    region: 'Lucknow',
    description: 'Velvety minced lamb smoked with clove and rose petal, seared on cast iron and served atop flaky saffron ulte tawe ka paratha.',
    isChefSpecial: true,
  },
  {
    id: 'aloo-tikki',
    name: 'Spiced Chickpea & Aloo Tikki',
    category: 'starters',
    price: 14,
    region: 'Amritsar',
    description: 'Crisp heritage potato medallions with spiced kabuli chana, roasted cumin curd, and green chili mint relish.',
    isVegetarian: true,
    isGlutenFree: true,
  },
  {
    id: 'crispy-bhindi',
    name: 'Kurkuri Bhindi & Amchur Salt',
    category: 'starters',
    price: 13,
    region: 'Rajasthan',
    description: 'Shaved crispy okra ribbons dusted with sun-dried mango powder, black salt, and roasted cumin.',
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true,
  },

  // Tandoor & Charcoal
  {
    id: 'malabar-prawns-menu',
    name: 'Charred Malabar Tiger Prawns',
    category: 'tandoor',
    price: 31,
    region: 'Kerala',
    description: 'Tellicherry peppercorn, Kashmiri chili, and saffron yogurt marinade finished over oak charcoal with mint emulsion.',
    isGlutenFree: true,
    isChefSpecial: true,
  },
  {
    id: 'chicken-malai-tikka',
    name: 'Cardamom Chicken Malai Tikka',
    category: 'tandoor',
    price: 24,
    region: 'Punjab',
    description: 'Free-range chicken thighs steeped in aged cheddar, cashew cream, green cardamom, and white pepper.',
    isGlutenFree: true,
  },
  {
    id: 'paneer-angara',
    name: 'Smoked Cottage Cheese & Bell Pepper Tikka',
    category: 'tandoor',
    price: 22,
    region: 'North India',
    description: 'House-pressed paneer marinated in roasted gram flour, Kashmiri chili, kasuri methi, and cold-pressed mustard oil.',
    isVegetarian: true,
    isGlutenFree: true,
  },
  {
    id: 'rack-of-lamb',
    name: 'Tandoori Herb-Crusted Rack of Lamb',
    category: 'tandoor',
    price: 36,
    region: 'Frontier',
    description: 'Double-cut pasture-raised lamb chops glazed with crushed coriander seed, raw papaya, ginger, and charred mint chutney.',
    isGlutenFree: true,
    isChefSpecial: true,
  },
  {
    id: 'tandoori-broccoli',
    name: 'Charred Tenderstem Broccoli & Sesame',
    category: 'tandoor',
    price: 19,
    region: 'Modern Kitchen',
    description: 'Blistered florets coated in spiced cashew-yogurt marinade, toasted white sesame, and pickled shallots.',
    isVegetarian: true,
    isGlutenFree: true,
  },

  // Regional Curries
  {
    id: 'lamb-rogan-josh-menu',
    name: 'Kashmiri Lamb Shank Rogan Josh',
    category: 'curries',
    price: 34,
    region: 'Kashmir',
    description: 'Slow-braised lamb shank in Kashmiri chili, fennel, dry ginger, and saffron-scented marrow jus.',
    isGlutenFree: true,
    isChefSpecial: true,
  },
  {
    id: 'murgh-makhani',
    name: 'Old Delhi Murgh Makhani',
    category: 'curries',
    price: 27,
    region: 'Delhi',
    description: 'Tandoor-roasted chicken tikka folded into smoky heirloom tomato reduction, cultured butter, and toasted fenugreek leaves.',
    isGlutenFree: true,
  },
  {
    id: 'dal-spice-garden',
    name: '24-Hour Charcoal Dal Makhani',
    category: 'curries',
    price: 21,
    region: 'Punjab',
    description: 'Whole black urad lentils simmered overnight over dying embers with vine tomatoes, ginger, and hand-churned butter.',
    isVegetarian: true,
    isGlutenFree: true,
    isChefSpecial: true,
  },
  {
    id: 'goan-fish-curry',
    name: 'Goan Halibut & Kokum Curry',
    category: 'curries',
    price: 32,
    region: 'Goa',
    description: 'Wild Atlantic halibut poached gently in stone-ground coconut, roasted coriander, Byadgi chili, and tangy sun-dried kokum.',
    isGlutenFree: true,
  },
  {
    id: 'saag-paneer',
    name: 'Heirloom Mustard Greens & Paneer',
    category: 'curries',
    price: 23,
    region: 'Punjab',
    description: 'Slow-wilted winter spinach and mustard greens tempered with burnt garlic, ginger julienne, and soft house paneer.',
    isVegetarian: true,
    isGlutenFree: true,
  },
  {
    id: 'baingan-bharta',
    name: 'Charcoal-Roasted Smoked Aubergine',
    category: 'curries',
    price: 20,
    region: 'Awadh',
    description: 'Whole aubergines blistered directly in the tandoor, mashed with sweet red onions, plum tomatoes, green chili, and fresh cilantro.',
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true,
  },

  // Biryani & Breads
  {
    id: 'awadhi-lamb-biryani',
    name: 'Awadhi Dum Lamb Biryani',
    category: 'biryani',
    price: 31,
    region: 'Lucknow',
    description: 'Sealed earthenware pot of aged basmati, tender spiced lamb shoulder, saffron milk, caramelized shallots, and mint raita.',
    isChefSpecial: true,
  },
  {
    id: 'jackfruit-subz-biryani',
    name: 'Kathal & Wild Mushroom Parda Biryani',
    category: 'biryani',
    price: 26,
    region: 'Hyderabad',
    description: 'Young tender jackfruit, seasonal chanterelles, and rosewater-infused basmati baked under crisp wheat pastry.',
    isVegetarian: true,
  },
  {
    id: 'truffle-garlic-naan',
    name: 'Black Garlic & Coriander Naan',
    category: 'biryani',
    price: 7,
    region: 'Tandoor',
    description: 'Hand-stretched fermented sourdough flatbread blistered on clay walls, brushed with cultured ghee and roasted garlic.',
    isVegetarian: true,
  },
  {
    id: 'lachha-paratha',
    name: 'Flaky Whole-Wheat Lachha Paratha',
    category: 'biryani',
    price: 7,
    region: 'Punjab',
    description: 'Multi-layered crisp whole-wheat flatbread dusted with toasted carom seeds and sea salt flakes.',
    isVegetarian: true,
    isVegan: true,
  },
  {
    id: 'peshwari-naan',
    name: 'Saffron Pistachio & Coconut Naan',
    category: 'biryani',
    price: 8,
    region: 'Peshawar',
    description: 'Stuffed with crushed Iranian pistachios, roasted almonds, golden raisins, and fragrant green cardamom.',
    isVegetarian: true,
  },

  // Desserts & Chai
  {
    id: 'saffron-rasmalai',
    name: 'Pistachio & Saffron Rasmalai',
    category: 'desserts',
    price: 13,
    region: 'Bengal',
    description: 'Delicate poached milk dumplings steeped in chilled Kashmiri saffron cream, crushed pistachios, and dried damask rose.',
    isVegetarian: true,
    isGlutenFree: true,
    isChefSpecial: true,
  },
  {
    id: 'warm-gulab-jamun',
    name: 'Cardamom Gulab Jamun & Vanilla Bean Kulfi',
    category: 'desserts',
    price: 14,
    region: 'Delhi',
    description: 'Golden khoya dumplings glazed in warm rose-cardamom syrup paired with hand-churned Madagascar vanilla kulfi.',
    isVegetarian: true,
  },
  {
    id: 'dark-chocolate-chai-tart',
    name: 'Single-Origin Dark Chocolate & Masala Chai Tart',
    category: 'desserts',
    price: 15,
    region: 'Modern Kitchen',
    description: '70% single-estate cacao ganache infused with ginger, cinnamon, and Assam black tea on crisp almond sablé.',
    isVegetarian: true,
  },
  {
    id: 'kesar-masala-chai',
    name: 'Hand-Pounded Assam Masala Chai',
    category: 'desserts',
    price: 7,
    region: 'Assam',
    description: 'Brewed tableside with whole crushed green cardamom, fresh ginger root, cinnamon bark, and raw jaggery.',
    isVegetarian: true,
    isGlutenFree: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dining-room',
    title: 'The Botanical Dining Room',
    caption: 'Curved forest-green velvet banquettes, carved teak latticework, and hand-pierced brass lanterns at dusk.',
    category: 'Atmosphere',
    image: IMAGES.diningRoom,
    alt: 'Interior of The Spice Garden dining room with green velvet banquettes and brass pendant lanterns',
    spanWide: true,
  },
  {
    id: 'gal-rogan-josh',
    title: 'Kashmiri Lamb Shank Rogan Josh',
    caption: 'Slow-braised in hammered copper vessels and finished with hand-harvested saffron.',
    category: 'Regional Curries',
    image: IMAGES.roganJosh,
    alt: 'Kashmiri Lamb Shank Rogan Josh in hammered copper bowl',
  },
  {
    id: 'gal-spice-craft',
    title: 'Morning Spice Tempering',
    caption: 'Green cardamom, star anise, cinnamon bark, and Kashmiri chilies toasted daily over open embers.',
    category: 'Kitchen Craft',
    image: IMAGES.spiceCraft,
    alt: 'Whole Indian spices roasting in a hammered brass pan',
  },
  {
    id: 'gal-tandoori-prawns',
    title: 'Charred Malabar Tiger Prawns',
    caption: 'Blistered over white-hot binchotan charcoal and plated on emerald mint emulsion.',
    category: 'Clay Tandoor',
    image: IMAGES.tandooriPrawns,
    alt: 'Tandoori tiger prawns plated on dark ceramic with mint sauce',
  },
  {
    id: 'gal-awadhi-biryani',
    title: 'Awadhi Parda Dum Biryani',
    caption: 'Unsealed tableside from its pastry-locked earthenware handi to release saffron and rose steam.',
    category: 'Royal Kitchens',
    image: IMAGES.awadhiBiryani,
    alt: 'Earthenware pot of Awadhi Dum Biryani with pastry crust',
  },
  {
    id: 'gal-evening-feast',
    title: 'Candlelit Table Service',
    caption: 'Shared copper handis, blistered garlic naan, and curated botanical cocktails.',
    category: 'Hospitality',
    image: IMAGES.heroFeast,
    alt: 'Candlelit table spread with Indian curries, biryani, and naan',
    spanWide: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'The aroma of toasted cardamom hits you before you even reach your banquette. Breaking open the pastry seal on the Awadhi Biryani felt theatrical yet deeply comforting—every grain carried saffron and smoke.',
    author: 'Eleanor Vance',
    role: 'Culinary Columnist, The Mayfair Chronicle',
    occasion: 'Tasting Dinner · Autumn Service',
  },
  {
    id: 't2',
    quote:
      'We celebrated our tenth anniversary in the courtyard alcove. The 24-hour Dal Makhani and Malabar Tiger Prawns were remarkable, and the staff timed every course with effortless warmth.',
    author: 'Rohan & Maya Deshmukh',
    role: 'Architect & Interior Stylist',
    occasion: 'Anniversary Dinner · Table for Two',
  },
  {
    id: 't3',
    quote:
      'Rarely does a contemporary Indian kitchen treat spices with such restraint and precision. Nothing is drowned in heat—each regional curry lets the single-origin peppercorns and kokum shine clearly.',
    author: 'Julian Mercer',
    role: 'Sommelier & Hospitality Director',
    occasion: 'Chef’s Counter · Friday Evening',
  },
];

export const OPENING_HOURS: OpeningHour[] = [
  {
    days: 'Tuesday – Thursday',
    service: 'Lunch & Evening Dinner',
    hours: '12:00 – 14:30  ·  17:30 – 22:30',
  },
  {
    days: 'Friday – Saturday',
    service: 'Lunch & Late Supper',
    hours: '12:00 – 15:00  ·  17:30 – 23:30',
  },
  {
    days: 'Sunday',
    service: 'Botanical Sunday Feast',
    hours: '12:30 – 21:30',
  },
  {
    days: 'Monday',
    service: 'Spice Roasting & Prep',
    hours: 'Closed',
  },
];
