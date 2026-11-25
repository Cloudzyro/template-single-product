// Everything on the page comes from this file: the product, its finishes and sizes,
// prices, checkout links, features, specs, reviews and FAQ.

export const store = {
  name: "Tolle",
  description:
    "The Tolle pour-over kettle: a gooseneck electric kettle you set to the degree, in three enamel finishes. Free shipping in the US and a two-year warranty.",
  contactEmail: "help@tolle.example.com",
  shippingNote: "Free US shipping. Ships in 1 to 2 business days.",
  returnsNote: "30-day returns. Two-year warranty.",
};

export const product = {
  name: "Tolle Pour-Over Kettle",
  short: "Pour-Over Kettle",
  tagline: "A gooseneck kettle you set to the degree",
  summary:
    "Heats to any temperature from 104 to 212°F, holds it for an hour, and pours in a thin, steady stream for pour-over coffee and tea. Steel body with an enamel finish, walnut handle.",
};

// Finishes. The colors draw the kettle in the gallery.
export const finishes = [
  { id: "graphite", name: "Graphite", body: "#2b2d31", shade: "#17181b", light: "#4a4d54" },
  { id: "stone", name: "Stone", body: "#d9d3c7", shade: "#b5ad9e", light: "#f1ede5" },
  { id: "sage", name: "Sage", body: "#7d8f78", shade: "#5e6f5a", light: "#a3b39e" },
] as const;

export const sizes = [
  { id: "0.9", name: "0.9 L", note: "Two to three cups", price: 149 },
  { id: "1.2", name: "1.2 L", note: "Four to five cups", price: 169 },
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
  { view: "dial", alt: "The base's dial and display set to 205 degrees Fahrenheit" },
  { view: "top", alt: "The kettle from above, showing the lid and walnut knob" },
] as const;

export const features = [
  {
    title: "Set it to the degree",
    text: "Turn the dial to any temperature from 104 to 212°F. Green tea at 175, a light roast at 205. The display shows the water's real temperature as it heats.",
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
  ["Capacity", "0.9 L (30 fl oz) or 1.2 L (40 fl oz)"],
  ["Temperature", "104 to 212°F, in 1-degree steps; Celsius on request"],
  ["Heat-up", "About 4 minutes to boil, 0.9 L"],
  ["Hold", "Up to 60 minutes"],
  ["Power", "1200 W, 120 V, US plug"],
  ["Body", "Stainless steel with an enamel finish, inside unfinished steel"],
  ["Handle and knob", "Oiled walnut"],
  ["Cord", "30 in, stores under the base"],
  ["Size", "11.4 x 6.3 x 7.9 in (0.9 L)"],
  ["Warranty", "Two years"],
] as const;

export const inTheBox = ["Kettle", "Heating base with dial", "Quick start card", "Care cloth"];

// Sample reviews for the template. Replace with real reviews from your customers.
export const reviewsNote = "Sample reviews for this template";
export const reviews = [
  {
    name: "Marisol T.",
    place: "Tucson, AZ",
    finish: "Sage, 0.9 L",
    rating: 5,
    title: "My pour-over finally tastes the same every day",
    text: "I used to guess with a stovetop kettle. Now it's 203 every morning and the coffee doesn't swing from sour to bitter.",
  },
  {
    name: "Owen R.",
    place: "Burlington, VT",
    finish: "Graphite, 1.2 L",
    rating: 5,
    title: "Hold is the feature I didn't know I needed",
    text: "Second cup of tea an hour later and the water is still at 180. The walnut handle is a nice touch and stays cool.",
  },
  {
    name: "Priyanka D.",
    place: "Columbus, OH",
    finish: "Stone, 0.9 L",
    rating: 4,
    title: "Beautiful, a little slow to boil",
    text: "Takes about four minutes to a full boil, slower than my old plastic kettle. Worth it for the control, and it looks great on the counter.",
  },
];

export const faq = [
  { q: "Can I use it for tea as well as coffee?", a: "Yes. Most people set it lower for green and white teas, around 170 to 185°F, and to a boil for black tea." },
  { q: "Does the inside have a coating?", a: "No. The inside is plain stainless steel; the enamel is only on the outside." },
  { q: "How do I descale it?", a: "Fill halfway with equal parts water and white vinegar, heat to 160°F, leave it for an hour, then rinse twice." },
  { q: "Do you ship outside the US?", a: "Not yet. The base is made for 120 V outlets." },
  { q: "What if it breaks?", a: "Everything is covered for two years. Email us a photo and we'll send a replacement part or a new kettle." },
];
