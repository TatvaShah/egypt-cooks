import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Egypt Cooks",
  tagline: "Friday egg roll preorders and soul food and Caribbean style catering trays in Whitby.",
  category: "Soul food and catering",
  schemaType: "FoodEstablishment",
  area: "Whitby, ON",
  siteUrl: "https://egypt-cooks-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#9c626f" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Home kitchen in Whitby",
    headline: "Friday egg rolls and catering trays",
    subhead: "Egypt Cooks is a Whitby home kitchen. Preorders open Monday and are served Friday, with a new menu every week, and catering is available, as listed in the bio. Friday stuffed egg rolls and December catering trays are ordered by DM. Pickup is in Durham Region.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/egyptcooks_" },
    images: [
      { src: "/images/post-2.jpg", alt: "Stuffed egg rolls with dipping sauce from Egypt Cooks", width: 1320, height: 1584 },
      { src: "/images/post-11.jpg", alt: "A tray of jerk chicken from Egypt Cooks", width: 720, height: 720 },
      { src: "/images/post-9.jpg", alt: "Catering trays of oxtail, jerk chicken and fried rice from Egypt Cooks", width: 1216, height: 2160 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Preorders open Monday and served Friday, new menu every week",
    "Friday stuffed egg rolls, three per order",
    "Catering trays, including jerk chicken, oxtail and fried rice",
    "Pickup in Durham Region, Whitby",
  ],

  about: {
    title: "Welcome to Egypt Cooks",
    body: [
      "Egypt Cooks is a Whitby home kitchen. The bio says preorders open Monday and are served Friday, with a new menu every week, and that catering is available.",
      "A December Friday preorder listed Creamy Buffalo Chicken Egg Rolls, Philly Cheesesteak Egg Rolls and BBQ Pulled Pork Egg Rolls, with orders closed after Wednesday and pickup Friday 3 to 7 PM. Each order comes with 3 egg rolls. Catering has included fried chicken, jerk bbq, oxtail, fried rice, Rasta pasta, mac and cheese, potato salad and garden salad. DM to order on Instagram or TikTok.",
    ],
    image: { src: "/images/post-2.jpg", alt: "Stuffed egg rolls with dipping sauce from Egypt Cooks", width: 1320, height: 1584 },
  },

  menu: {
    label: "Menu",
    title: "Egg rolls and catering",
    variant: "list",
    showPrices: true,
    priceNote: "Prices as posted on recent flyers. DM to order. Friday preorders close after Wednesday. Pickup is in Durham Region.",
    groups: [
      {
        title: "Friday preorders",
        items: [
          { name: "Creamy Buffalo Chicken Egg Rolls", description: "Each order comes with 3 egg rolls, as posted.", price: "$20" },
          { name: "Philly Cheesesteak Egg Rolls", description: "Each order comes with 3 egg rolls, as posted.", price: "$25" },
          { name: "BBQ Pulled Pork Egg Rolls", description: "Each order comes with 3 egg rolls, as posted.", price: "$20" },
          { name: "Side of mac and cheese", description: "Listed on the Friday preorder flyer.", price: "$7" },
        ],
      },
      {
        title: "Catering",
        items: [
          { name: "Catering trays", description: "Fried chicken, jerk bbq, oxtail, fried rice, Rasta pasta, mac and cheese, potato salad and garden salad, as posted." },
          { name: "December catering trays", description: "Jerk chicken, vegetable fried rice and baked mac and cheese. Small trays $265, large trays $395, 50% deposit, for December dates. An additional fee applies for December 25.", price: "$265 to $395" },
          { name: "Stuffed egg rolls on the catering menu", description: "Philly Cheesesteak, Creamy Buffalo Chicken and Jerk Chicken, as posted." },
        ],
      },
    ],
    footnote: "Preorders open Monday and are served Friday. Orders close after Wednesday. Pickup in Durham Region.",
  },

  gallery: {
    title: "Recent orders",
    items: [
      { src: "/images/post-2.jpg", width: 1320, height: 1584, alt: "Stuffed egg rolls with dipping sauce from Egypt Cooks", caption: "Stuffed egg rolls", href: "https://www.instagram.com/p/DgnwjzPEYAM/" },
      { src: "/images/post-11.jpg", width: 720, height: 720, alt: "A tray of jerk chicken from Egypt Cooks", caption: "Jerk chicken", href: "https://www.instagram.com/p/DgMPfz8kT_K/" },
      { src: "/images/post-9.jpg", width: 1216, height: 2160, alt: "Catering trays of oxtail, jerk chicken and fried rice from Egypt Cooks", caption: "Catering trays", href: "https://www.instagram.com/p/DgTDEJYNI_P/" },
      { src: "/images/post-15.jpg", width: 1216, height: 2160, alt: "Jerk bbq chicken and vegetable fried rice trays from Egypt Cooks", caption: "Jerk bbq chicken and fried rice", href: "https://www.instagram.com/p/DgBBE52tbha/" },
      { src: "/images/post-4.jpg", width: 1216, height: 2160, alt: "Catering trays of oxtail and fried chicken from Egypt Cooks", caption: "Oxtail and fried chicken", href: "https://www.instagram.com/p/DglH1SJRl9A/" },
      { src: "/images/post-3.jpg", width: 1320, height: 1584, alt: "More stuffed egg rolls from Egypt Cooks", caption: "Egg rolls", href: "https://www.instagram.com/p/DgnwjzPEYAM/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "egyptcooks_",
    embeds: ["https://www.instagram.com/p/DgnwjzPEYAM/", "https://www.instagram.com/p/DgMPfz8kT_K/", "https://www.instagram.com/p/DgTDEJYNI_P/"],
  },

  order: {
    label: "How to order",
    title: "Preorder or book catering",
    intro: "DM to order on Instagram or TikTok. Preorders open Monday and are served Friday, and orders are closed after Wednesday. Pickup is in Durham Region. Egypt Cooks is in Whitby.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Egypt Cooks! I would like to place an order.\nFriday preorder or catering:\nDate:\nQuantity:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/egyptcooks_" },
      { label: "TikTok", href: "https://www.tiktok.com/@egyptcooks_" },
    ],
    note: "Whitby, ON. Pickup in Durham Region.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM to order on Instagram or TikTok. Friday preorders are closed after Wednesday." },
    { q: "When is pickup?", a: "Preorders open Monday and are served Friday. A December flyer listed Friday pickup from 3 to 7 PM. Pickup is in Durham Region." },
    { q: "Do you cater?", a: "Yes. Catering is listed in the bio. Recent trays have included jerk chicken, oxtail, fried rice and mac and cheese." },
  ],

  contact: {
    title: "Contact",
    area: "Whitby, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/egyptcooks_/" },
      { label: "TikTok", href: "https://www.tiktok.com/@egyptcooks_" },
    ],
  },

  seo: {
    title: "Egypt Cooks | Egg rolls and catering in Whitby",
    description: "Whitby home kitchen for Friday egg roll preorders and soul food and Caribbean style catering trays. Preorders open Monday, served Friday. Pickup in Durham Region. DM to order.",
    keywords: ["Egypt Cooks", "Whitby egg rolls", "Durham catering", "jerk chicken Whitby"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
