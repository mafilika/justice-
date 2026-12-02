// Default content. Every value is a PLACEHOLDER the owner replaces in the admin dashboard.
export const DEFAULT_SITE = {
  business: {
    name: "Justice Lekanyane",
    tagline: "Building, plastering, painting, paving and tiling",
    phone: "+27 00 000 0000",
    whatsapp: "27000000000",
    whatsappMessage: "Hello Justice Lekanyane, I found your website and would like to enquire about your construction services. Please assist me with a quotation.",
    email: "info@example.com",
    address: "[Business address - add in admin]",
    areas: ["[Service area 1]", "[Service area 2]", "[Service area 3]"],
    hours: "[Business hours - add in admin]",
  },
  social: { facebook: "", instagram: "", tiktok: "", linkedin: "" },
  home: {
    heroTitle: "Building Quality. Transforming Spaces. Delivering Excellence.",
    heroText: "From building and plastering to painting, paving and tiling, Justice Lekanyane delivers quality workmanship and reliable construction solutions designed to transform your property.",
    heroImage: "",
    why: [
      "Quality workmanship: Careful preparation and a clean, lasting finish on every job.",
      "Clear communication: A straightforward quotation and honest answers before work starts.",
      "Five trades, one contact: Building, plastering, painting, paving and tiling handled together.",
      "Respect for your property: Tidy work areas and attention to the details that matter to you.",
    ],
    ctaTitle: "Ready to start your project?",
    ctaText: "Tell us what you need built, repaired or finished. We will reply with a clear quotation.",
  },
  about: {
    intro: "Justice Lekanyane is a building and construction business offering building, plastering, painting, paving and tiling services to homeowners and property owners. [Add your own company story in the admin dashboard.]",
    mission: "To deliver dependable, quality construction work that gives every customer a result they are proud of.",
    vision: "To be the construction service provider customers trust first and recommend to others.",
    values: [
      "Quality: We take pride in neat, durable workmanship.",
      "Reliability: We do what we say we will do.",
      "Accountability: We stand behind our work and communicate openly.",
      "Attention to detail: The small things decide how a finished job looks and lasts.",
      "Customer satisfaction: A good result for you is the goal of every project.",
    ],
    why: [
      "One team for building, plastering, painting, paving and tiling",
      "Quotation requests by form, phone or WhatsApp",
      "A focus on lasting results rather than quick fixes",
    ],
  },
  seo: {
    analyticsId: "",
    home: { title: "Justice Lekanyane | Building, Plastering, Painting, Paving & Tiling", description: "Building contractor offering building, plastering, painting, paving and tiling services. Request a quotation from Justice Lekanyane today." },
    about: { title: "About Justice Lekanyane | Building & Construction Services", description: "Learn about Justice Lekanyane, a building and construction business focused on quality workmanship, reliability and customer satisfaction." },
    services: { title: "Building, Plastering, Painting, Paving & Tiling Services | Justice Lekanyane", description: "Residential building, plastering, interior and exterior painting, paving and tiling services. Request a quotation or WhatsApp us." },
    projects: { title: "Our Projects | Justice Lekanyane", description: "Browse building, plastering, painting, paving and tiling projects by Justice Lekanyane." },
    contact: { title: "Contact & Request a Quote | Justice Lekanyane", description: "Request a quotation for building, plastering, painting, paving or tiling. Call, WhatsApp or send an enquiry online." },
  },
  settings: { siteUrl: "" },
};

const svc = (slug, title, summary, description, benefits) => ({
  kind: "services",
  data: { slug, title, summary, description, benefits, image: "", whatsappMessage: `Hello Justice Lekanyane, I would like a quotation for ${title.toLowerCase()} services.` },
});

export const DEFAULT_ITEMS = [
  svc("building", "Building", "Residential building, new construction, extensions and renovations.",
    "We handle residential building projects, from new construction and structural work to extensions, additional structures and building improvements. Tell us about your plans and we will provide a clear quotation.",
    ["New residential construction", "Extensions and additional structures", "Structural building work", "Renovations and improvements"]),
  svc("plastering", "Plastering", "Interior and exterior wall plastering with a smooth, even finish.",
    "Good plastering is the base of a good finish. We plaster interior and exterior walls, prepare and repair damaged surfaces and leave smooth walls ready for painting.",
    ["Smooth wall finishing", "Interior and exterior plastering", "Wall preparation and repairs", "Walls ready for painting"]),
  svc("painting", "Painting", "Interior, exterior and repainting for homes and renovations.",
    "We paint interiors and exteriors of residential properties, including repainting and renovation work. Surface preparation comes first so the finish looks good and lasts.",
    ["Interior and exterior painting", "Repainting and renovations", "Careful surface preparation", "Clean, even finishing"]),
  svc("paving", "Paving", "Driveway, walkway and yard paving installations.",
    "We install paving for driveways, walkways and yards, and improve existing paved areas. Share the size and location of the area for a quotation.",
    ["Driveway paving", "Walkways and yards", "Residential paving", "Installations and improvements"]),
  svc("tiling", "Tiling", "Floor and wall tiling for bathrooms, kitchens and living areas.",
    "We tile floors and walls in bathrooms, kitchens and other rooms, and replace damaged tiles as part of renovations. Neat setting-out and clean finishing matter on every job.",
    ["Floor and wall tiling", "Bathroom and kitchen tiling", "Tile replacement", "Renovation tiling"]),
  ...["Building", "Plastering", "Painting", "Paving", "Tiling"].map((c) => ({
    kind: "projects",
    data: { title: `Sample ${c} project (placeholder)`, category: c, description: "Placeholder entry. Replace this with a real completed project and photos in the admin dashboard.", location: "", completed: "", images: [], placeholder: true },
  })),
  ...[
    ["What building services does Justice Lekanyane offer?", "We offer building, plastering, painting, paving and tiling for residential properties, including new construction, extensions, renovations and finishing work."],
    ["Do you offer plastering services?", "Yes. We plaster interior and exterior walls, repair and prepare wall surfaces and provide smooth wall finishing."],
    ["Do you provide interior and exterior painting?", "Yes. We paint interiors and exteriors, including repainting and renovation projects, with proper surface preparation."],
    ["Do you install paving?", "Yes. We install driveway, walkway and yard paving for residential properties."],
    ["Do you offer floor and wall tiling?", "Yes. We tile floors and walls, including bathrooms and kitchens, and replace damaged tiles."],
    ["How can I request a construction quotation?", "Use the quotation form on the Contact page, call us, or send a WhatsApp message describing your project and location. We will reply with next steps."],
    ["Which areas do you service?", "Our service areas are listed on the Contact page. If your location is not listed, send an enquiry and we will confirm whether we can help."],
  ].map(([question, answer]) => ({ kind: "faqs", data: { question, answer } })),
];
