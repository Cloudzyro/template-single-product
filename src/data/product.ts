// Everything on the page comes from this file: the product, its finishes and sizes,
// prices, checkout links, features, specs, reviews and FAQ.

export const store = {
  name: "Tolle",
  description:
    "The Tolle pour-over kettle: a gooseneck electric kettle you set to the degree, in three enamel finishes. Free UK delivery and a two-year guarantee.",
  contactEmail: "help@tolle.example.com",
  shippingNote: "Free UK delivery. Dispatched in 1 to 2 working days.",
  returnsNote: "30-day returns. Two-year guarantee.",
};

export const product = {
  name: "Tolle Pour-Over Kettle",
  short: "Pour-Over Kettle",
  tagline: "A gooseneck kettle you set to the degree",
  summary:
    "Heats to any temperature from 40 to 100°C, holds it for an hour, and pours in a thin, steady stream for pour-over coffee and tea. Steel body with an enamel finish, walnut handle.",
};

// Finishes. The colours draw the kettle in the gallery.
export const finishes = [
  { id: "graphite", name: "Graphite", body: "#2b2d31", shade: "#17181b", light: "#4a4d54" },
  { id: "stone", name: "Stone", body: "#d9d3c7", shade: "#b5ad9e", light: "#f1ede5" },
  { id: "sage", name: "Sage", body: "#7d8f78", shade: "#5e6f5a", light: "#a3b39e" },
] as const;

export const sizes = [
  { id: "0.9", name: "0.9 L", note: "Two to three cups", price: 129 },
  { id: "1.2", name: "1.2 L", note: "Four to five cups", price: 149 },
] as const;

// Where "Buy now" goes for each finish and size: a Stripe or Paddle payment link,
// a Shopify checkout link, a Lemon Squeezy product... Any URL works.
// Keys are "<finish>-<size>". A missing key falls back to `defaultCheckoutUrl`.
export const defaultCheckoutUrl = "https://checkout.example.com/tolle-kettle";
export const checkoutUrls: Record<string, string> = {
  "graphite-0.9": "https://checkout.example.com/tolle-kettle-graphite-09",
  "graphite-1.2": "https://checkout.example.com/tolle-kettle-graphite-12",
  "stone-0.9": "https://checkout.example.com/tolle-kettle-stone-09",
  "stone-1.2": "https://checkout.example.com/tolle-kettle-stone-12",
  "sage-0.9": "https://checkout.example.com/tolle-kettle-sage-09",
  "sage-1.2": "https://checkout.example.com/tolle-kettle-sage-12",
};

export const gallery = [
  { view: "side", alt: "The kettle from the side, on its base" },
  { view: "pour", alt: "The kettle pouring a thin stream into a pour-over dripper" },
  { view: "dial", alt: "The base's dial and display set to 96 degrees Celsius" },
  { view: "top", alt: "The kettle from above, showing the lid and walnut knob" },
] as const;

export const features = [
  {
    title: "Set it to the degree",
    text: "Turn the dial to any temperature from 40 to 100°C. Green tea at 80, a light roast at 96. The display shows the water's real temperature as it heats.",
  },
  {
    title: "A stream you can steer",
    text: "The narrow gooseneck and counterweighted handle give a slow, even pour, so you can wet the grounds in circles without flooding the filter.",
  },
  {
    title: "Holds for an hour",
    text: "Press hold and the kettle keeps its temperature for 60 minutes, then switches itself off. It also turns off when lifted from the base.",
  },
];

export const specs = [
  ["Capacity", "0.9 L or 1.2 L"],
  ["Temperature", "40 to 100°C, in 1-degree steps"],
  ["Heat-up", "About 3 minutes to boil, 0.9 L"],
  ["Hold", "Up to 60 minutes"],
  ["Power", "2200 W, 230 V, UK plug"],
  ["Body", "Stainless steel with an enamel finish, inside unfinished steel"],
  ["Handle and knob", "Oiled walnut"],
  ["Cable", "75 cm, stores under the base"],
  ["Size", "29 x 16 x 20 cm (0.9 L)"],
  ["Guarantee", "Two years"],
] as const;

export const inTheBox = ["Kettle", "Heating base with dial", "Quick start card", "Care cloth"];

// Sample reviews for the template. Replace with real reviews from your customers.
export const reviewsNote = "Sample reviews for this template";
export const reviews = [
  {
    name: "Harriet W.",
    place: "Leeds",
    finish: "Sage, 0.9 L",
    rating: 5,
    title: "My pour-over finally tastes the same every day",
    text: "I used to guess with a stovetop kettle. Now it's 95 every morning and the coffee doesn't swing from sour to bitter.",
  },
  {
    name: "Owen R.",
    place: "Cardiff",
    finish: "Graphite, 1.2 L",
    rating: 5,
    title: "Hold is the feature I didn't know I needed",
    text: "Second cup of tea an hour later and the water is still at 82. The walnut handle is a nice touch and stays cool.",
  },
  {
    name: "Priyanka D.",
    place: "Leicester",
    finish: "Stone, 0.9 L",
    rating: 4,
    title: "Beautiful, a little slow to boil",
    text: "Takes about three minutes to a full boil, slower than my old plastic kettle. Worth it for the control, and it looks great on the worktop.",
  },
];

export const faq = [
  { q: "Can I use it for tea as well as coffee?", a: "Yes. Most people set it lower for green and white teas, around 75 to 85°C, and to a boil for black tea." },
  { q: "Does the inside have a coating?", a: "No. The inside is plain stainless steel; the enamel is only on the outside." },
  { q: "How do I descale it?", a: "Fill halfway with equal parts water and white vinegar, heat to 70°C, leave it for an hour, then rinse twice." },
  { q: "Do you deliver outside the UK?", a: "To Ireland, yes, for £9. The base has a UK plug and is made for 230 V sockets." },
  { q: "What if it breaks?", a: "Everything is covered for two years. Email us a photo and we'll send a replacement part or a new kettle." },
];
