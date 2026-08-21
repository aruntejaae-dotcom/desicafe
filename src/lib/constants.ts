// ============================================================================
// Desi Cafeteria — shared constants
// Replace image URLs, phone, menu items, offers and reviews in this file.
// ============================================================================

export const BUSINESS = {
  name: "Desi Cafeteria",
  tagline: "Authentic Desi Flavours, Made for Ajman",
  phone: "056 166 6935",
  phoneTel: "+971561666935",
  whatsappUrl:
    "https://wa.me/971561666935?text=Hello%20Desi%20Cafeteria%2C%20I%20would%20like%20to%20view%20the%20menu%20and%20place%20an%20order.",
  whatsappShort: "https://wa.me/971561666935",
  address: "Opposite Falcon Towers, Al Rashidiya 1, Ajman, UAE",
  addressShort: "Opposite Falcon Towers, Al Rashidiya 1, Ajman",
  mapsUrl: "https://maps.app.goo.gl/G7Ny9hmTTKrQfGpT6",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Desi+Cafeteria+Al+Rashidiya+Ajman",
  rating: "4.6",
  reviewCount: 58,
  priceRange: "AED 1–50",
  hours: "Open daily — confirm current hours on Google",
};

// ---- DUMMY IMAGES (replace with restaurant's real photos) ------------------
// Sourced from Unsplash — royalty-free placeholders.
export const IMG = {
  hero:
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1600&q=80", // Biryani platter
  heroAlt: "Aromatic chicken biryani garnished with fried onions and fresh herbs",
  signature: [
    {
      src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
      alt: "Grilled chicken tikka kebab platter with mint chutney",
    },
    {
      src: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
      alt: "Mutton yakhni pulao served with raita",
    },
    {
      src: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
      alt: "Creamy butter chicken in a copper bowl",
    },
    {
      src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80",
      alt: "Paneer butter masala with naan bread",
    },
    {
      src: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
      alt: "Indo-Chinese chicken hakka noodles with vegetables",
    },
    {
      src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
      alt: "Mumbai style vada pav street food",
    },
  ],
  about:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  aboutAlt: "Family enjoying a warm meal together at a restaurant",
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
      alt: "Close-up of steaming chicken biryani",
      label: "Biryani",
    },
    {
      src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
      alt: "Charcoal grilled chicken kebabs",
      label: "Grilled Kebabs",
    },
    {
      src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
      alt: "Rich Indian curry in a clay bowl",
      label: "Rich Curry",
    },
    {
      src: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
      alt: "Indo-Chinese noodles with chilli",
      label: "Indo-Chinese",
    },
    {
      src: "https://images.unsplash.com/photo-1626132647523-67f72b55d1f8?auto=format&fit=crop&w=900&q=80",
      alt: "Flaky paratha with curry",
      label: "Paratha",
    },
    {
      src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
      alt: "Assorted Indian street food snacks",
      label: "Street Food",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
      alt: "Family sharing a meal at a warm restaurant table",
      label: "Family Dining",
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      alt: "Cozy restaurant interior with warm lighting",
      label: "Our Space",
    },
  ],
  cta:
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80",
  ctaAlt: "Charcoal grilled meat with spices and smoke",
  spices:
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  spicesAlt: "Colourful Indian spices in bowls",
};

// ---- Signature Dishes -------------------------------------------------------
// Replace items and prices with approved menu.
export const SIGNATURE_DISHES = [
  {
    name: "Chicken Tikka Kebab Platter",
    desc: "Smoky charcoal-grilled chicken tikka, seekh kebab and mint chutney.",
    price: "From AED 22",
    img: IMG.signature[0],
  },
  {
    name: "Mutton Yakhni Pulao",
    desc: "Slow-cooked mutton with fragrant long-grain rice and whole spices.",
    price: "From AED 28",
    img: IMG.signature[1],
  },
  {
    name: "Butter Chicken",
    desc: "Tender chicken simmered in a velvety tomato and cream gravy.",
    price: "From AED 20",
    img: IMG.signature[2],
  },
  {
    name: "Paneer Butter Masala",
    desc: "Cottage cheese cubes in a rich, mildly sweet butter masala.",
    price: "From AED 18",
    img: IMG.signature[3],
  },
  {
    name: "Chicken Hakka Noodles",
    desc: "Wok-tossed noodles with chicken, vegetables and soy chilli sauce.",
    price: "From AED 17",
    img: IMG.signature[4],
  },
  {
    name: "Vada Pav",
    desc: "Mumbai's iconic spiced potato fritter in a soft pav bun.",
    price: "From AED 6",
    img: IMG.signature[5],
  },
];

// ---- Offers (sample — replace with approved) -------------------------------
export const OFFERS = [
  {
    name: "Family Biryani Combo",
    desc: "Full biryani platter, kebabs, salad and 4 refreshing drinks.",
    price: "Sample AED 69",
    tag: "Family Favourite",
  },
  {
    name: "Kebab & Rice Meal",
    desc: "Chicken tikka, seekh kebab, steamed rice and curry gravy.",
    price: "Sample AED 32",
    tag: "Best Value",
  },
  {
    name: "Weekday Lunch Special",
    desc: "Any main curry with rice or paratha and a soft drink.",
    price: "Sample AED 18",
    tag: "Mon–Fri",
  },
];

// ---- Reviews (sample layout — replace with approved Google reviews) --------
export const REVIEWS = [
  {
    text: "Delicious food, generous portions and a welcoming atmosphere.",
    author: "Sample Reviewer",
    role: "Dine-in guest",
    rating: 5,
  },
  {
    text: "An excellent option for desi food in Ajman — the biryani is a must-try.",
    author: "Sample Reviewer",
    role: "Local customer",
    rating: 5,
  },
  {
    text: "Great variety for families, from biryani and kebabs to Chinese favourites.",
    author: "Sample Reviewer",
    role: "Takeaway customer",
    rating: 4,
  },
];
