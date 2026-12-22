import { Apple, BatteryWarning, Cpu, FileText, GlassWater, Milk, Wrench } from "lucide-react";

export const site = {
  name: "EcoCollect",
  tagline: "Smart waste collection and recycling for homes and businesses.",
  email: "hello@ecocollect.example",
  phone: "+880 1700-000000",
  address: "House 12, Road 5, Dhanmondi, Dhaka 1205",
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "X", href: "https://x.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/categories", label: "Categories" },
];

// Keep slugs and points in step with server/src/categories.js
export const categories = [
  { slug: "organic", name: "Organic", points: 2, icon: Apple, summary: "Food scraps and garden waste that can be composted.",
    accepted: ["Fruit and vegetable peels", "Leftover food", "Leaves and grass"], tip: "Drain liquids and keep plastic out." },
  { slug: "plastic", name: "Plastic", points: 10, icon: Milk, summary: "Bottles, containers and clean packaging.",
    accepted: ["PET bottles", "Food containers", "Detergent bottles"], tip: "Rinse and flatten before pickup." },
  { slug: "paper", name: "Paper & Cardboard", points: 6, icon: FileText, summary: "Newspapers, office paper and boxes.",
    accepted: ["Newspapers and magazines", "Office paper", "Cardboard boxes"], tip: "Keep it dry and free of grease." },
  { slug: "glass", name: "Glass", points: 5, icon: GlassWater, summary: "Jars and bottles of any colour.",
    accepted: ["Drink bottles", "Food jars", "Cosmetic jars"], tip: "Wrap broken pieces and label them." },
  { slug: "metal", name: "Metal", points: 12, icon: Wrench, summary: "Cans, foil and small scrap metal.",
    accepted: ["Drink cans", "Food tins", "Small metal parts"], tip: "Empty and rinse cans." },
  { slug: "e-waste", name: "E-Waste", points: 20, icon: Cpu, summary: "Old electronics, cables and appliances.",
    accepted: ["Phones and laptops", "Chargers and cables", "Small appliances"], tip: "Erase personal data first." },
  { slug: "hazardous", name: "Hazardous", points: 0, icon: BatteryWarning, summary: "Batteries, chemicals and other risky items.",
    accepted: ["Batteries", "Paint and solvents", "Expired medicine"], tip: "Keep sealed and never mix with other waste." },
];

export const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name || slug;

export const services = [
  { title: "Household pickup", text: "Book a doorstep collection for sorted household waste at a time that suits you." },
  { title: "Business collection", text: "Collection for offices, shops and restaurants, including larger volumes." },
  { title: "Sorting and recycling", text: "Every load is weighed and sorted so recyclable material goes back into use." },
  { title: "E-waste and hazardous handling", text: "Electronics, batteries and chemicals are collected separately and handled with care." },
  { title: "Dumping reports", text: "Spotted waste dumped on a street or canal? Report it and our team follows up." },
  { title: "Recycling rewards", text: "Earn points for every recycled kilogram and see the difference you make." },
];
