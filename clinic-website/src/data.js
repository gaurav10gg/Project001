// Central content for the site — easy to update later.

export const CLINIC = {
  name: "Dr. Hema's",
  fullName: "Dr. Hema's Dental & Cosmetic Clinic",
  tagline: "Dental · Skin · Hair · Laser · Slimming",
  doctor: "Dr. V. Hema",
  creds: "BDS, FMC (Germany) — Aesthetic Dental Surgeon & Cosmetologist",
  phoneDisplay: "095002 33910",
  phoneHref: "tel:+919500233910",
  address:
    "100, 1st floor, New Shopping Mall, Jawaharlal Nehru St, opp. Indian Coffee House, Heritage Town, Puducherry 605001",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=Dr+Hema%27s+Dental+and+Cosmetic+Clinic%2C+New+Shopping+Mall%2C+Jawaharlal+Nehru+St%2C+Heritage+Town%2C+Puducherry+605001",
  mapEmbed:
    "https://www.google.com/maps?q=New+Shopping+Mall%2C+Jawaharlal+Nehru+St%2C+Heritage+Town%2C+Puducherry+605001&output=embed",
  hours: [
    { day: "Monday – Saturday", time: "10:00 am – 8:00 pm" },
    { day: "Sunday", time: "Closed", closed: true },
  ],
};

export const NAV = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Cosmetic & Skin", href: "#cosmetic" },
  { label: "Results", href: "#results" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { num: "15+", label: "Years of care" },
  { num: "40+", label: "Treatments offered" },
  { num: "3-in-1", label: "Dental · Cosmetic · Wellness" },
];

export const TRUST = [
  { icon: "shield", title: "Strict hygiene", sub: "Sterile, single-use protocols" },
  { icon: "feather", title: "Painless care", sub: "Gentle, unhurried treatment" },
  { icon: "certificate", title: "Qualified team", sub: "Germany-trained surgeon" },
  { icon: "heart", title: "Patient-first", sub: "Comfort for every age" },
];

export const PILLARS = [
  {
    tone: "teal",
    icon: "tooth",
    title: "Dentistry",
    text: "From routine check-ups to full-mouth rehabilitation — done gently and explained at every step.",
    items: ["Root canals & fillings", "Braces, aligners & Invisalign", "Crowns, bridges & implants"],
    href: "#services",
  },
  {
    tone: "coral",
    icon: "sparkle",
    title: "Cosmetic & Skin",
    text: "Aesthetic treatments for skin, hair and body, led by an experienced cosmetologist.",
    items: ["PRP for hair & face", "Chemical peels & laser", "Botox, fillers & slimming"],
    href: "#cosmetic",
  },
  {
    tone: "mustard",
    icon: "leaf",
    title: "Ayurveda & Wellness",
    text: "Time-tested ayurvedic and wellness therapies to balance care from the inside out.",
    items: ["Wellness consultations", "Detox & rejuvenation", "Holistic skin & hair care"],
    href: "#services",
  },
];

// Dental treatment cards (with images)
import cosmeticImg from "./assets/img/Cosmetic-Dentistry.webp";
import implantImg from "./assets/img/Dental-Implant.webp";
import bracesImg from "./assets/img/Invisible-Braces.webp";
import rctImg from "./assets/img/Root-Canal-Treatment.webp";
import whiteningImg from "./assets/img/Teeth-Whitening-4.webp";
import extractionImg from "./assets/img/Wisdom-tooth-extraction.webp";

export const DENTAL_CARDS = [
  {
    img: rctImg,
    tag: "Endodontics",
    title: "Painless Root Canal",
    text: "Single-sitting, comfortable root canal treatment to save your natural tooth.",
  },
  {
    img: bracesImg,
    tag: "Orthodontics",
    title: "Braces & Invisalign",
    text: "Ceramic braces and clear aligners for straighter teeth, discreetly.",
  },
  {
    img: cosmeticImg,
    tag: "Aesthetic",
    title: "Smile Design",
    text: "Veneers, bonding and pre-bridal makeovers tailored to your face.",
  },
  {
    img: whiteningImg,
    tag: "Cosmetic",
    title: "Teeth Whitening",
    text: "Safe, in-clinic whitening for a brighter, natural-looking smile.",
  },
  {
    img: implantImg,
    tag: "Restorative",
    title: "Crowns, Bridges & Dentures",
    text: "Durable restorations and full-mouth rehabilitation that fit and last.",
  },
  {
    img: extractionImg,
    tag: "Surgical",
    title: "Painless Extraction",
    text: "Gentle removal, including wisdom teeth, with careful aftercare.",
  },
];

// The full dental list (secondary, text chips)
export const DENTAL_MORE = [
  "Dental checkup & X-ray",
  "Scaling & polishing",
  "Tooth-coloured fillings",
  "Child & family dentistry",
  "Inlays, onlays & vonlays",
  "Teeth jewel",
  "Splinting",
  "Cosmetic dentistry",
];

export const COSMETIC = [
  "PRP for hair, beard & face",
  "Chemical peels",
  "Slimming",
  "Botox & fillers",
  "Derma roller & derma pen",
  "Laser hair removal",
  "Thread lifts",
  "Mesotherapy",
  "Microdermabrasion",
  "Acne treatment",
  "Dandruff treatment",
  "Carbon laser facial",
];

export const WHY = [
  {
    title: "One clinic, every need",
    text: "Dental, cosmetic, skin, hair and wellness care under a single trusted roof — no running between specialists.",
  },
  {
    title: "Genuinely painless",
    text: "Modern techniques and a calm, patient-led pace so treatments stay comfortable, even for children.",
  },
  {
    title: "Hygienic & organised",
    text: "A clean, well-run clinic with strict sterilisation — a point our patients mention again and again.",
  },
  {
    title: "Experienced hands",
    text: "Care led by a Germany-trained aesthetic dental surgeon and cosmetologist you can rely on.",
  },
];

export const PRICING = [
  { name: "Teeth Whitening", note: "In-clinic session", price: "₹5,000" },
  { name: "Scaling & Polishing", note: "Per sitting", price: "₹800" },
  { name: "Consultation", note: "Dental or skin", price: "On request" },
  { name: "PRP Therapy", note: "Hair / face", price: "On request" },
];

export const REVIEWS = [
  {
    name: "Dharanidevi",
    treat: "Carbon Laser",
    text: "My first carbon laser session was so comfortable. The team was professional and explained the whole procedure clearly before starting.",
  },
  {
    name: "Suruthi",
    treat: "PRP & Chemical Peel",
    text: "The PRP was completely painless — honestly felt like a head massage. My hairfall reduced and the peel left my skin glowing for a family event.",
  },
  {
    name: "Uma",
    treat: "Dental Filling",
    text: "The dentist explained everything clearly and the filling was painless — my daughter was completely at ease throughout.",
  },
  {
    name: "Thiru",
    treat: "Laser Hair Removal",
    text: "Visible results in just two sessions and my skin looked glowing afterwards. Clean clinic and a caring team.",
  },
  {
    name: "Uma",
    treat: "Root Canal",
    text: "My family member's root canal was excellent. We felt supported and well looked after through the whole treatment.",
  },
  {
    name: "Neil",
    treat: "Peel & IV Glutathione",
    text: "An experienced doctor and a very organised, hygienic clinic. Everything went smoothly from start to finish.",
  },
];
