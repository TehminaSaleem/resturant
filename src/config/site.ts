export interface NavItem { label: string; href: string }
export interface MenuItem { name: string; description: string; price: string; image?: string; tags?: string[] }
export interface MenuCategory { name: string; description: string; items: MenuItem[] }
export interface GalleryImage { src: string; alt: string; caption: string }
export interface Testimonial { quote: string; name: string; detail: string }
export interface OpeningHour { days: string; hours: string }
export interface SiteConfig {
  name: string; monogram: string; tagline: string; description: string; phone: string; email: string;
  address: string; mapUrl: string; navigation: NavItem[]; hero: { eyebrow: string; title: string; subtitle: string; image: string };
  about: { eyebrow: string; title: string; paragraphs: string[]; image: string; stats: { value: string; label: string }[] };
  menu: { intro: string; categories: MenuCategory[] }; gallery: GalleryImage[]; testimonials: Testimonial[];
  openingHours: OpeningHour[]; reservation: { eyebrow: string; title: string; description: string; note: string };
  socials: { label: string; href: string }[]; seo: { title: string; description: string };
}

export const siteConfig: SiteConfig = {
  name: "Velora",
  monogram: "V&E",
  tagline: "A table worth lingering at",
  description: "A contemporary neighbourhood restaurant shaped by Mediterranean generosity, seasonal ingredients, and the warmth of an open kitchen.",
  phone: "+92 300 123 4567",
  email: "hello@veloracafe.com",
  address: "24 Garden Avenue, Gulberg, Lahore",
  mapUrl: "https://maps.google.com/?q=Gulberg+Lahore",
  navigation: [
    { label: "Home", href: "/" }, { label: "Menu", href: "/menu" }, { label: "Our Story", href: "/about" },
    { label: "Gallery", href: "/gallery" }, { label: "Contact", href: "/contact" },
  ],
  hero: { eyebrow: "Season-led · Fire-kissed · Generous", title: "Good food.\nBeautifully unhurried.", subtitle: "All-day plates, honest ingredients, and the kind of hospitality that makes an hour become an afternoon.", image: "/images/restaurant-hero.jpg" },
  about: {
    eyebrow: "Our table", title: "Rooted in season, made for sharing",
    paragraphs: ["Velora Café began with a simple belief: the best meals feel both considered and effortless. Our menu moves with the market, pairing Mediterranean technique with ingredients from growers we know.", "From bread baked each morning to pasta rolled by hand, every plate is made here. Come for coffee, stay for dinner, and always leave room for something sweet."],
    image: "/images/pistachio-dessert.jpg", stats: [{ value: "2018", label: "Our first service" }, { value: "14", label: "Local suppliers" }, { value: "Daily", label: "Bread baked fresh" }],
  },
  menu: {
    intro: "Our menu follows the market. A few house favourites remain, while the rest changes with what is best that week.",
    categories: [
      { name: "Morning", description: "Served until 12:30", items: [
        { name: "Ember Shakshuka", description: "Roasted tomato, smoked pepper, eggs, whipped feta, sourdough", price: "Rs 1,850", image: "/images/signature-brunch.jpg", tags: ["House favourite"] },
        { name: "Fig & Ricotta Toast", description: "Cultured ricotta, roasted figs, pistachio, wildflower honey", price: "Rs 1,450" },
        { name: "Soft Herb Omelette", description: "Chèvre, chives, garden leaves, crisp potatoes", price: "Rs 1,650" },
      ]},
      { name: "All Day", description: "From noon", items: [
        { name: "Truffle Tagliolini", description: "Hand-cut pasta, brown butter, black truffle, hazelnut", price: "Rs 2,950", image: "/images/truffle-pasta.jpg", tags: ["Signature"] },
        { name: "Charred Sea Bass", description: "Braised fennel, preserved lemon, green olive", price: "Rs 3,400" },
        { name: "Wood-fired Chicken", description: "Sumac, toum, blistered grapes, soft herbs", price: "Rs 2,650" },
        { name: "Garden Risotto", description: "Spring vegetables, pecorino, herb oil", price: "Rs 2,250", tags: ["Vegetarian"] },
      ]},
      { name: "Sweet", description: "Save a little room", items: [
        { name: "Pistachio Semifreddo", description: "Orange blossom, olive oil crumb, sea salt", price: "Rs 1,250", image: "/images/pistachio-dessert.jpg" },
        { name: "Burnt Honey Tart", description: "Crème fraîche, seasonal citrus", price: "Rs 1,150" },
      ]},
      { name: "Drinks", description: "Coffee, coolers & more", items: [
        { name: "House Espresso", description: "Single-origin, rotating seasonally", price: "Rs 550" },
        { name: "Sage Lemonade", description: "Fresh lemon, garden sage, sparkling water", price: "Rs 750" },
        { name: "Blood Orange Spritz", description: "Citrus, rosemary, tonic", price: "Rs 850" },
      ]},
    ],
  },
  gallery: [
    { src: "/images/restaurant-hero.jpg", alt: "Warm, sunlit dining room", caption: "The dining room" },
    { src: "/images/signature-brunch.jpg", alt: "Shakshuka and café brunch spread", caption: "Slow mornings" },
    { src: "/images/truffle-pasta.jpg", alt: "Handmade truffle pasta", caption: "From the kitchen" },
    { src: "/images/pistachio-dessert.jpg", alt: "Pistachio dessert by the window", caption: "A sweet finish" },
  ],
  testimonials: [
    { quote: "The rare kind of place that feels special without ever trying too hard.", name: "Maha R.", detail: "Local Guide" },
    { quote: "Beautiful cooking, thoughtful service, and a room you simply don't want to leave.", name: "Daniyal A.", detail: "Regular guest" },
    { quote: "Our anniversary dinner was warm, generous, and memorable from the first plate to the last.", name: "Sara & Omar", detail: "Celebration dinner" },
  ],
  openingHours: [
    { days: "Monday – Thursday", hours: "8:00 am – 10:30 pm" }, { days: "Friday", hours: "8:00 am – 11:30 pm" },
    { days: "Saturday", hours: "9:00 am – 11:30 pm" }, { days: "Sunday", hours: "9:00 am – 10:00 pm" },
  ],
  reservation: { eyebrow: "Your table awaits", title: "Make an evening of it", description: "Join us for a leisurely lunch, an intimate dinner, or a celebration around the table.", note: "For parties of eight or more, please call us directly." },
  socials: [{ label: "Instagram", href: "https://instagram.com" }, { label: "Facebook", href: "https://facebook.com" }],
  seo: { title: "Velora — Restaurant & Café", description: "Seasonal Mediterranean dining, all-day café favourites, and warm hospitality in the heart of Lahore." },
};
