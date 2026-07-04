import { Service, Offer, GalleryItem, Testimonial } from './types';

export const BUSINESS_INFO = {
  name: "Attraction Beauty Saloon North Karachi",
  address: "Plot R-261, Sector 11-C, North Karachi, Karachi, Pakistan",
  phone: "+92 332 3332790",
  whatsapp: "923323332790",
  googleRating: "5.0",
  reviewsCount: "10 Reviews",
  openingHours: "Daily: Opens at 1:00 PM",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: "https://wa.me/923323332790"
  },
  coordinates: {
    lat: 25.0112,
    lng: 67.0628
  }
};

export const SERVICES: Service[] = [
  {
    id: "bridal-makeup",
    title: "Signature Bridal Makeup",
    description: "Flawless, long-lasting luxury bridal makeover customized for your special day. Includes professional contouring, premium lash extensions, and expert draping.",
    price: "Rs. 25,000",
    duration: "180 Mins",
    category: "Makeup",
    image: "/src/assets/images/bride_royal_blue_grey_1783153856522.jpg",
    features: ["HD Airbrush Finish Option", "Premium Designer Lashes", "Long-Wear Shield", "Dupatta & Jewelry Setting"]
  },
  {
    id: "mayun-makeup",
    title: "Mayun / Mehndi Special",
    description: "Traditional vibrant makeup look with yellow floral jewelry and elegant dupatta settings for your festive pre-wedding events.",
    price: "Rs. 15,000",
    duration: "150 Mins",
    category: "Makeup",
    image: "/src/assets/images/bride_mayun_yellow_1783153834652.jpg",
    features: ["Dewy Radiant Skin", "Classic Gold Eyeshadow", "Floral Gajari Integration", "Dupatta Pinning & Styling"]
  },
  {
    id: "glam-party-makeup",
    title: "Glitter Party Makeup",
    description: "Glamorous party makeover featuring dramatic gold-glitter eye artistry, bold matte red lips, and highly defined contours.",
    price: "Rs. 6,000",
    duration: "90 Mins",
    category: "Makeup",
    image: "/src/assets/images/makeup_gold_glitter_1783153795139.jpg",
    features: ["Dazzling Gold Glitter Base", "Fierce Winged Eyeliner", "Bold Defined Lips", "Rosy Premium Blush"]
  },
  {
    id: "soft-glam",
    title: "Soft Glam Makeup & Curls",
    description: "A sophisticated, fresh soft-glam makeover with clean dewy skin, soft peach-nude glossy lips, paired with luxurious wavy curls.",
    price: "Rs. 8,500",
    duration: "120 Mins",
    category: "Hair",
    image: "/src/assets/images/makeup_soft_glam_1783153815159.jpg",
    features: ["Dewy Flawless Finish", "Peach-Nude Glossy Lip", "Mesmerizing Soft Liner", "Voluminous Hair Waves"]
  },
  {
    id: "manicure-spa",
    title: "Deluxe Manicure & Spa",
    description: "A professional spa therapy session including natural nail shaping, professional cuticle correction, and deeply nourishing warm lotion massage.",
    price: "Rs. 3,500",
    duration: "60 Mins",
    category: "Other",
    image: "/src/assets/images/manicure_spa_treatment_1783153758157.jpg",
    features: ["Precision Nail Shaping", "Cuticle Care & Correction", "Nourishing Lotion Massage", "Sterilized Premium Tools"]
  },
  {
    id: "gel-nail-art",
    title: "Maroon & Gold Gel Nail Art",
    description: "Showcase luxury hand aesthetics with premium stiletto-shaped acrylic nails in a rich maroon-burgundy gradient and delicate metallic gold veins.",
    price: "Rs. 2,500",
    duration: "45 Mins",
    category: "Other",
    image: "/src/assets/images/nails_maroon_gold_1783153775758.jpg",
    features: ["Deep Glossy Maroon Ombre", "Intricate Metallic Gold Swirls", "Premium Gel Overlay", "Nourishing Cuticle Protection"]
  },
  {
    id: "traditional-gajra-mehndi",
    title: "Traditional Rose Gajra Mehndi",
    description: "Exquisite bridal henna featuring the timeless, neat round tikki mandala on your palms, completed with fresh rose flower bracelets (gajras).",
    price: "Rs. 5,000",
    duration: "120 Mins",
    category: "Other",
    image: "/src/assets/images/mehndi_traditional_gajras_1783153697005.jpg",
    features: ["Timeless Tikki Mandala Palm Design", "Matching Detailed Finger Work", "Fresh Rose & Pearl Gajras", "Premium Organic Red Henna Color"]
  },
  {
    id: "wristband-mehndi",
    title: "Modern Wristband Mehndi Art",
    description: "Contemporary, elegant henna art incorporating a gorgeous floral bracelet pattern around the wrist and leaf structures down your fingers.",
    price: "Rs. 3,500",
    duration: "60 Mins",
    category: "Other",
    image: "/src/assets/images/mehndi_modern_floral_1783153725245.jpg",
    features: ["Floral Wrist-band Henna Border", "Matching Leafy Finger Accent", "Premium Organic Henna Base", "Clean Minimalist Style"]
  },
  {
    id: "black-mandala-henna",
    title: "Classic Black Mandala Henna",
    description: "Stunning top-down dark black-brown circular henna mandala perfectly centered, completed with horizontal bands of detailed finger patterns.",
    price: "Rs. 4,000",
    duration: "90 Mins",
    category: "Other",
    image: "/src/assets/images/mehndi_black_mandala_1783153741248.jpg",
    features: ["High-Contrast Deep Black-Brown Hue", "Perfectly Balanced Center Circle", "Symmetrical Finger Pattern Bands", "Quick Dry Gel Protection"]
  }
];

export const OTHER_SERVICES = [
  { title: "Brow Lamination", price: "Rs. 3,500", category: "Makeup" },
  { title: "Eyebrow Threading & Shaping", price: "Rs. 500", category: "Makeup" },
  { title: "Permanent Lip Blush / Makeup", price: "Rs. 12,000", category: "Makeup" },
  { title: "Luxury Manicure", price: "Rs. 2,000", category: "Other" },
  { title: "Luxury Pedicure", price: "Rs. 2,500", category: "Other" },
  { title: "Fashion Braids & Extensions", price: "Rs. 1,500", category: "Hair" },
  { title: "Hair Wash & Deep Conditioning", price: "Rs. 1,000", category: "Hair" },
  { title: "Olaplex Hair Treatment", price: "Rs. 4,500", category: "Hair" },
  { title: "Straight Trim & Face Framing", price: "Rs. 1,200", category: "Hair" }
];

export const OFFERS: Offer[] = [
  {
    id: "hair-color-deal",
    title: "Mega Hair Styling & Soft Glam Deal",
    description: "Combine our sophisticated soft-glam makeover with premium bouncy styling curls for your party night.",
    originalPrice: "Rs. 12,000",
    offerPrice: "Rs. 8,500",
    features: ["Soft-Glam HD Makeover", "Glossy Nude Lip Layering", "Voluminous Hot Rollers / Curls"],
    freebies: ["Luxury Hair Wash & Steam", "Eyebrow Threading & Shaping"],
    image: "/src/assets/images/makeup_soft_glam_1783153815159.jpg",
    tag: "GLAMOUR DEAL"
  },
  {
    id: "hydra-facial-offer",
    title: "Premium Spa Manicure & Massage",
    description: "Treat your hands to our signature deep-cleansing manicure therapy, cuticle care, and nourishing lotion massage.",
    originalPrice: "Rs. 5,000",
    offerPrice: "Rs. 3,500",
    features: ["Precision Nail Shaping & Buffing", "Warm Essential Oils Cuticle Care", "Hydrating Shea Butter Massage"],
    freebies: ["Premium Hand Bleach / Polish", "White French Tips Nail Polish"],
    image: "/src/assets/images/manicure_spa_treatment_1783153758157.jpg",
    tag: "HAND LUXURY DEAL"
  },
  {
    id: "summer-whitening-deal",
    title: "Royal Maroon & Gold Nail Art Deal",
    description: "Get beautiful stiletto-shaped acrylic extensions with custom maroon-burgundy ombre and metallic gold veins.",
    originalPrice: "Rs. 4,500",
    offerPrice: "Rs. 2,500",
    features: ["Full Set Acrylic Nail Extensions", "Maroon & Burgundy Ombre Swirls", "Handcrafted Metallic Gold Veins"],
    freebies: ["Nourishing Hydrating Cuticle Oil", "Luxury Hand Polish / Whitening Glow"],
    image: "/src/assets/images/nails_maroon_gold_1783153775758.jpg",
    tag: "NAIL ART SPECIAL"
  },
  {
    id: "protein-mask-package",
    title: "Bridal Traditional Mehndi Deal",
    description: "Savor the royal heritage with beautiful round tikki mehndi design on palms, complete with fresh rose flower bracelets.",
    originalPrice: "Rs. 7,000",
    offerPrice: "Rs. 5,000",
    features: ["Detailed Royal Tikki Mandala", "Elegant Symmetrical Finger Bands", "Organic Intense Red Stain Henna"],
    freebies: ["Fresh Rose Flower Gajras (Pair)", "Sparkling Glitter Powder Coat"],
    image: "/src/assets/images/mehndi_traditional_gajras_1783153697005.jpg",
    tag: "BRIDAL MEHNDI DEAL"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Traditional Rose Gajras & Mehndi Art",
    category: "Bridal",
    image: "/src/assets/images/mehndi_traditional_gajras_1783153697005.jpg"
  },
  {
    id: "gal-2",
    title: "Modern Wristband Floral Henna Design",
    category: "Bridal",
    image: "/src/assets/images/mehndi_modern_floral_1783153725245.jpg"
  },
  {
    id: "gal-3",
    title: "Classic Deep Black Mandala Henna",
    category: "Bridal",
    image: "/src/assets/images/mehndi_black_mandala_1783153741248.jpg"
  },
  {
    id: "gal-4",
    title: "Deluxe Spa Manicure Therapy",
    category: "Bridal",
    image: "/src/assets/images/manicure_spa_treatment_1783153758157.jpg"
  },
  {
    id: "gal-5",
    title: "Maroon & Gold Metallic Marble Nails",
    category: "Bridal",
    image: "/src/assets/images/nails_maroon_gold_1783153775758.jpg"
  },
  {
    id: "gal-6",
    title: "Glittery Gold Bridal Eyeshadow",
    category: "Makeup",
    image: "/src/assets/images/makeup_gold_glitter_1783153795139.jpg"
  },
  {
    id: "gal-7",
    title: "Elegant Soft Glam & Styling Curls",
    category: "Hair",
    image: "/src/assets/images/makeup_soft_glam_1783153815159.jpg"
  },
  {
    id: "gal-8",
    title: "Vibrant Traditional Yellow Mayun Bridal Look",
    category: "Bridal",
    image: "/src/assets/images/bride_mayun_yellow_1783153834652.jpg"
  },
  {
    id: "gal-9",
    title: "Royal Ice-Blue Embroidered Bridal Lehenga",
    category: "Bridal",
    image: "/src/assets/images/bride_royal_blue_grey_1783153856522.jpg"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Sobia Khan",
    comment: "I booked Attraction for my Bridal Makeup, and let me tell you, I looked exactly like a royal queen! Every single detail of my contouring, lashes, and hair settings was flawless. The makeup stayed intact and glowing for more than 12 hours. Highly recommended in North Karachi!",
    rating: 5,
    date: "June 25, 2026",
    treatment: "Signature Bridal Makeup"
  },
  {
    id: "t-2",
    name: "Zainab Ahmed",
    comment: "The Mega Hair Color Deal for Rs. 4500 is absolutely magical! I got gorgeous baby lights and hair streaking, and they gave me the protein mask and trim for free. My hair looks unbelievably silky and radiant. Truly certified hair specialists.",
    rating: 5,
    date: "July 01, 2026",
    treatment: "Hair Highlights Deal"
  },
  {
    id: "t-3",
    name: "Nida Fatima",
    comment: "I have been coming here for my skincare routine. Their Hydra Facial for Rs. 3500 Eid offer is superb. They cleaned every blackhead, massaged my face with refreshing ice globes, and left my skin baby-soft and hydrated. Clean, luxury, and professional environment.",
    rating: 5,
    date: "June 18, 2026",
    treatment: "Hydra Facial"
  },
  {
    id: "t-4",
    name: "Ayesha Malik",
    comment: "The Summer Facial package with free hand polish, bleach, and threading was so budget-friendly yet extremely high quality. Attraction Beauty Saloon has set the gold standard in North Karachi. The staff is polite, hygienic, and extremely professional.",
    rating: 5,
    date: "June 10, 2026",
    treatment: "Summer Facial Deal"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Professional Experts",
    description: "Our artists and stylists are highly qualified, certified in elite cosmetic trends, and specialize in personalized face shaping and structural hair coloring."
  },
  {
    title: "Premium Products",
    description: "We use only premium, imported luxury makeup brands (like Huda Beauty, MAC, Estée Lauder) and certified organic skincare acids to ensure 100% skin safety."
  },
  {
    title: "Certified Beauty Specialists",
    description: "Every treatment, from the intricate Hydra Facial to professional brow lamination, is executed by fully licensed experts with years of clinical styling experience."
  },
  {
    title: "Luxury Environment",
    description: "Immerse yourself in a warm, relaxing, climate-controlled luxury space with elegant aesthetics, warm lighting, and complete feminine privacy."
  },
  {
    title: "Latest Equipment",
    description: "We employ the latest advanced hydra-suction, thermal protective styling nodes, and hygienic double-sterilized tools for pristine, state-of-the-art results."
  },
  {
    title: "100% Client Satisfaction",
    description: "Your confidence is our ultimate masterpiece. We dedicate undivided luxury time to consulting with you first, guaranteeing a result that makes you shine."
  }
];
