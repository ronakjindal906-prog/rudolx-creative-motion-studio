export type Service = {
  title: string;
  line: string;
  body: string;
  tags: string[];
  media: string[];
};

export const services: Service[] = [
  {
    title: "Online Store Growth",
    line: "Listings, pages and ads that pull in the same direction, so browsers turn into buyers.",
    body: "Your store is your loudest salesperson. We design product pages, brand stores and landing pages that load fast, read easily and make the next tap obvious.",
    tags: [
      "Performance Ads",
      "Store Design",
      "Marketplaces",
      "Quick Commerce",
      "A+ Content",
      "Product Images",
      "Landing Pages",
      "Email Flows",
    ],
    media: ["g9", "g10", "g8", "g2"],
  },
  {
    title: "Film & Content",
    line: "Every second on screen has a job to do.",
    body: "From the first scribbled script to the final cut, we make films, reels and photos built for the feeds they will live in.",
    tags: ["Ad Films", "Reels", "Product Shoots", "Scripts", "Casting", "Motion Design", "Editing"],
    media: ["g11", "g5", "c3", "c1"],
  },
  {
    title: "Creator Campaigns",
    line: "The right voices, in front of the right people.",
    body: "We match your brand with creators who would genuinely use it, brief them properly and keep the content true to both of you.",
    tags: ["Creator Search", "Briefing", "Content Rights", "Seeding", "Live Launches", "Reporting"],
    media: ["g4", "g6", "g5", "g10"],
  },
  {
    title: "Brand Identity",
    line: "How you look, sound and show up, written down in one place.",
    body: "A logo is only the start. We build the colours, type, voice and rules that keep you recognisable from a shipping box to a story post.",
    tags: ["Naming", "Logo Design", "Tone of Voice", "Packaging", "Brand Book", "Templates", "Rollout"],
    media: ["g7", "g1", "g8", "g3"],
  },
];

export type CaseStudy = {
  slug: string;
  name: string;
  kind: string;
  headline: string;
  headlineAccent: string;
  sticker: string;
  intro: string;
  backdrop: string;
  idea: string;
  mediaTitle: string;
  media: { image: string; title: string; line: string }[];
  steps: { title: string; line: string; body: string }[];
  /** Tailwind background token class for the scroll scene. */
  tone: string;
};

/** Self-initiated concept projects for invented brands, not client work. */
export const cases: CaseStudy[] = [
  {
    slug: "velora",
    name: "Velora",
    kind: "Fashion label",
    headline: "A wardrobe that walks in",
    headlineAccent: "before you do.",
    sticker: "Launch film",
    intro:
      "A concept launch for an invented fashion label. We asked how a quiet brand could still own the whole street.",
    backdrop: "Clothes that arrive first.",
    idea: "Nobody remembers a hanger. They remember someone crossing the road. So we shot every look in motion and never stopped to pose.",
    mediaTitle: "The looks",
    media: [
      { image: "g5", title: "The Walk", line: "Cobalt, terracotta and one good stride." },
      { image: "g6", title: "The Line-up", line: "Four colours, four characters." },
      { image: "g7", title: "The Rules", line: "A system that keeps up." },
      { image: "g1", title: "The Paper", line: "Print that feels like the cloth." },
    ],
    steps: [
      { title: "Concept & story", line: "One idea: movement.", body: "We wrote a single line every shot had to pass: would you turn around for this?" },
      { title: "Art direction", line: "Real streets, strong walls.", body: "Flat colour backdrops found outdoors, so the clothes carry the contrast." },
      { title: "Identity", line: "A mark that folds.", body: "A simple geometric mark that works on a woven label and a billboard." },
      { title: "Rollout", line: "Cut for every feed.", body: "One shoot, planned from the start for vertical, square and wide." },
    ],
    tone: "bg-soot",
  },
  {
    slug: "dashly",
    name: "Dashly",
    kind: "Home help app",
    headline: "Tiny disasters that feel like",
    headlineAccent: "your Tuesday.",
    sticker: "4 ad films",
    intro:
      "Four concept films for an invented home-help app. Small household panics, played straight, solved fast.",
    backdrop: "Everyday mess, everyday heroes.",
    idea: "Nobody stops scrolling for an advert. They stop for a moment they have lived: the coffee spill, the party after the party, the doorbell you were not ready for.",
    mediaTitle: "The films",
    media: [
      { image: "v1", title: "The Doorbell", line: "Help arrives, and she is smiling." },
      { image: "v2", title: "The Spill", line: "Two minutes to the video call." },
      { image: "v3", title: "The Morning After", line: "The party left. The mess did not." },
      { image: "v4", title: "The Guests", line: "They said seven. It is six." },
    ],
    steps: [
      { title: "Concept & scripts", line: "Four panics every home knows.", body: "Each script starts at the worst second and never explains itself." },
      { title: "Art direction", line: "Lived-in rooms, not showrooms.", body: "Real clutter, real light, one pop of pink in every frame." },
      { title: "Casting", line: "Faces from your own building.", body: "We looked for people who react well, not people who pose well." },
      { title: "Edit", line: "Made for a thumb.", body: "Vertical, readable with the sound off and finished before you can skip." },
    ],
    tone: "bg-hotpink",
  },
  {
    slug: "northgate",
    name: "Northgate",
    kind: "Performing arts school",
    headline: "Give every student",
    headlineAccent: "the good light.",
    sticker: "Script to stage",
    intro: "A concept admissions campaign for an invented arts school, staged like opening night.",
    backdrop: "Places, everyone.",
    idea: "School adverts show buildings. We showed the second before the curtain goes up, because that is the bit students dream about.",
    mediaTitle: "The scenes",
    media: [
      { image: "c1", title: "Curtain", line: "An empty stage, one light." },
      { image: "g11", title: "Behind It", line: "The crew nobody claps for." },
      { image: "g7", title: "Programme", line: "A brochure worth keeping." },
      { image: "g1", title: "Invitation", line: "Admission, in every sense." },
    ],
    steps: [
      { title: "Campaign idea", line: "Sell the nerves.", body: "We swapped facilities for feelings and built everything around one spotlight." },
      { title: "Set design", line: "A theatre in miniature.", body: "A tiny stage gave us total control over light and mood." },
      { title: "Print", line: "Tickets, not leaflets.", body: "Every handout looks like something you would pin above a desk." },
      { title: "Social", line: "A countdown to curtain.", body: "Short daily teasers that build towards open day." },
    ],
    tone: "bg-brand",
  },
  {
    slug: "kova",
    name: "Kova",
    kind: "Drinkware brand",
    headline: "A steel bottle with",
    headlineAccent: "main character energy.",
    sticker: "Made to move",
    intro: "Concept branding and packaging for an invented bottle brand that refuses to sit on a shelf.",
    backdrop: "Drop it. Pick it up. Repeat.",
    idea: "Bottles usually look clean and calm. Real ones get dropped, dented and lent out. We made a brand that likes the dents.",
    mediaTitle: "The system",
    media: [
      { image: "g3", title: "Airborne", line: "No tables were used." },
      { image: "g8", title: "The Box", line: "Orange inside, on purpose." },
      { image: "g1", title: "The Kit", line: "Loud print, quiet type." },
      { image: "g10", title: "The Store", line: "Five taps to hydrated." },
    ],
    steps: [
      { title: "Identity", line: "A wordmark with weight.", body: "Chunky letters that survive engraving, embossing and a sticker." },
      { title: "Packaging", line: "Black out, orange in.", body: "A plain box with a surprise, designed for the unboxing shot." },
      { title: "Product shoot", line: "Bottles in mid-air.", body: "Everything floats, so nothing looks like a catalogue." },
      { title: "Store design", line: "Short path, big buttons.", body: "Pick a size, pick a colour, done." },
    ],
    tone: "bg-signal",
  },
  {
    slug: "aerio",
    name: "Aerio",
    kind: "Smart fans",
    headline: "The coolest thing",
    headlineAccent: "on your ceiling.",
    sticker: "Store pages",
    intro: "Concept product pages for an invented fan brand, because specs alone never cooled anyone down.",
    backdrop: "Look up for once.",
    idea: "People shop for fans in a heatwave, on a phone, in a hurry. So the page answers three questions before the first scroll.",
    mediaTitle: "The pages",
    media: [
      { image: "c2", title: "The Look", line: "Seen from where you sit." },
      { image: "g10", title: "The Page", line: "Answers first, specs after." },
      { image: "g2", title: "The App", line: "Speed, sleep, done." },
      { image: "g7", title: "The Guide", line: "One blue, used well." },
    ],
    steps: [
      { title: "Page strategy", line: "Three questions, one screen.", body: "Will it fit, is it quiet, what does it cost to run." },
      { title: "Images", line: "A view from the sofa.", body: "We shot from below, because that is where people live." },
      { title: "A+ content", line: "Panels that read in seconds.", body: "One claim per panel, one picture per claim." },
      { title: "Ads", line: "Built around the weather.", body: "Different lines for a mild evening and a melting afternoon." },
    ],
    tone: "bg-sky",
  },
  {
    slug: "hushe",
    name: "Hushe",
    kind: "Audio brand",
    headline: "Headphones for people who",
    headlineAccent: "need a minute.",
    sticker: "Creator launch",
    intro: "A concept creator campaign for an invented headphone brand that sells quiet, loudly.",
    backdrop: "Shhh, this is the good part.",
    idea: "Every audio brand shouts about bass. We sold silence instead, and asked creators to share the minute they protect most.",
    mediaTitle: "The campaign",
    media: [
      { image: "c3", title: "The Object", line: "Cream, orange, nothing else." },
      { image: "g11", title: "The Shoot", line: "Quiet on set, for once." },
      { image: "g9", title: "The Site", line: "A store that whispers." },
      { image: "g10", title: "The Drop", line: "Five screens to checkout." },
    ],
    steps: [
      { title: "Campaign line", line: "Need a minute?", body: "A line people already say, turned into a reason to buy." },
      { title: "Creator brief", line: "One page, no scripts.", body: "Creators got a feeling and a time limit, and kept their own voice." },
      { title: "Product film", line: "Silence as the hook.", body: "The film opens with no sound at all." },
      { title: "Launch page", line: "Calm by design.", body: "One product, one colour, one button." },
    ],
    tone: "bg-tangerine",
  },
  {
    slug: "purely",
    name: "Purely",
    kind: "Water care",
    headline: "Making plain water",
    headlineAccent: "a big deal.",
    sticker: "Brand refresh",
    intro: "A concept refresh for an invented water purifier brand that was drowning in diagrams.",
    backdrop: "Clear, for a change.",
    idea: "Purifier adverts are full of filters and arrows. We threw them out and showed the only thing anyone wants: a very good glass of water.",
    mediaTitle: "The refresh",
    media: [
      { image: "c4", title: "The Splash", line: "The product is the hero." },
      { image: "g2", title: "The App", line: "Filter health at a glance." },
      { image: "g4", title: "The Feed", line: "Recipes, not lectures." },
      { image: "g8", title: "The Refill", line: "A box you keep." },
    ],
    steps: [
      { title: "Audit", line: "Cut the diagrams.", body: "We listed everything the brand said, then kept the parts a person would repeat." },
      { title: "Identity", line: "One drop, one colour.", body: "A deep teal that stands out in an aisle of pale blue." },
      { title: "Photography", line: "Frozen splashes.", body: "High-speed shots that make plain water look expensive." },
      { title: "Social", line: "Useful, then funny.", body: "Simple recipes and tips, with the purifier in the background." },
    ],
    tone: "bg-lagoon",
  },
];

export const galleryTop = ["g1", "g2", "g3", "g4", "g8", "c3"];
export const galleryBottom = ["g5", "g6", "g7", "c2", "g9", "c4"];

export const floatingPillRows = [
  ["STRATEGY", "MOTION", "STORYTELLING", "DESIGN", "DIGITAL", "CULTURE"],
  ["BRANDING", "DIRECTION", "FILMS", "EDITING", "CREATIVE", "IDENTITY"],
] as const;

export const industries = [
  "Fashion",
  "Beauty",
  "Food & Drink",
  "Home",
  "Audio",
  "Fitness",
  "Education",
  "Travel",
  "Gadgets",
  "Wellness",
  "Toys",
  "Jewellery",
  "Pets",
  "Finance",
  "Gaming",
  "Events",
] as const;

/** Counted from this file, so the numbers stay true. */
export const numbers = [
  { value: services.length, suffix: "", label: "Core Services" },
  { value: services.reduce((n, s) => n + s.tags.length, 0), suffix: "", label: "Things We Make" },
  { value: industries.length, suffix: "+", label: "Industries We Love" },
  { value: 100, suffix: "%", label: "Original Ideas" },
];

export const theirs = [
  "Copy-paste plans",
  "Buzzword soup",
  "Safe ideas",
  "Vanity numbers",
  "One-off campaigns",
  "Surprise invoices",
  "Last year's playbook",
  "Only one skill",
  "Waits to be told",
  "Client number 47",
];
export const ours = [
  "Plans built around you",
  "Plain words",
  "Brave ideas",
  "Numbers that matter",
  "Here for the long run",
  "Clear pricing",
  "Fresh tools",
  "The whole crew",
  "Brings ideas first",
  "Genuinely cares",
];

/** Typical situations, written by us. Not client testimonials. */
export const briefs = [
  { who: "The founder", image: "t1", text: "Our product is great, people who try it love it, but online we look exactly like everyone else in the category.", start: "We start with: Brand Identity" },
  { who: "The marketer", image: "t2", text: "We post every single day and nothing moves. I need content with an actual idea behind it, not another festive template.", start: "We start with: Film & Content" },
  { who: "The store owner", image: "i7", text: "Lots of people visit the site, add things to the cart, then vanish. I want to know why, and I want it fixed.", start: "We start with: Online Store Growth" },
  { who: "The launch team", image: "t1", text: "We have a launch coming up, a tiny team and forty open tabs. Someone please take the whole thing and run with it.", start: "We start with: Creator Campaigns" },
  { who: "The CEO", image: "t2", text: "Three agencies, three different versions of our brand. I want one team that talks to each other, and to me.", start: "We start with: Brand Identity" },
];

export const faqs = [
  { q: "What do you actually do?", a: "Branding, store design, films, content, ads and creator campaigns. If it needs a good idea and a sharp finish, it is probably for us." },
  { q: "How long does a project take?", a: "It depends on the size. You get a clear timeline with your quote, before any work begins." },
  { q: "How do you make sure it feels like us?", a: "We start by listening. You see early directions first and pick one, so the final work never comes as a shock." },
  { q: "Can I ask for changes?", a: "Of course. Feedback rounds are part of the plan, and we agree on how many before we start." },
  { q: "Can you work with our existing brand guidelines?", a: "Happily. Send them over and we will stay inside the lines, or tell you kindly where a line could move." },
  { q: "How does payment work?", a: "Every quote lists what is included and when payments are due, so there are no surprises." },
  { q: "Do you stay on after the launch?", a: "Yes. We can keep running your content, ads and store after launch for as long as it is useful." },
];
