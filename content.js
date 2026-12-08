// THIS IS THE ONLY FILE YOU EDIT.
// Keep the quotes "" and the commas , exactly like the examples.

const SITE = {
  intro: "NatureStones designs and builds with natural stone: wall cladding, pillars, pergolas, Tulasi pots and landscapes made to age beautifully.",
  about: "We believe stone is the most honest building material. It carries its own colour and character, and it only grows richer with time.",
  phone: "",       // example: "+91 XXXXX XXXXX"
  whatsapp: "",    // digits with country code, example: "91XXXXXXXXXX"
  email: "",
  address: "",
  instagram: "",   // full link starting with https://
  facebook: "",
  youtube: "",
  mainPhoto: "photos/hero.jpg",

  services: [
    { title: "Wall Cladding", photo: "photos/cladding.jpg", text: "Dry-stacked and fitted stone facings that give façades and feature walls depth and texture." },
    { title: "Natural Stone Work", photo: "photos/stonework.jpg", text: "Paving, steps, copings and masonry laid to bring out the grain and colour of each stone." },
    { title: "Tulasi Pot Designs", photo: "photos/tulasi.jpg", text: "Carved stone Tulasi pots for courtyards and entrances." },
    { title: "Pergola Sets", photo: "photos/pergola.jpg", text: "Pergolas on stone bases and columns that create shaded places to sit and gather." },
    { title: "Stone Pillars", photo: "photos/pillars.jpg", text: "Plain, fluted and carved pillars for porches, verandas and gateways." },
    { title: "Custom Stone Architecture", photo: "photos/custom.jpg", text: "Arches, water features, seating and other elements made to order." },
    { title: "Outdoor Landscaping", photo: "photos/landscape.jpg", text: "Gardens that combine stone pathways, planting, lighting and water." },
  ],

  // Newest project first. To add one, copy a whole { ... }, block and change it.
  // media: photos, videos, or YouTube links. The FIRST photo is the cover.
  projects: [
    {
      title: "Sample: Courtyard Feature Wall",
      category: "Wall Cladding",
      status: "Completed",      // "Completed" or "Ongoing"
      date: "",                 // example: "20 November 2026"
      description: "Sample project with placeholder artwork. Replace it with your own.",
      media: ["photos/cladding.jpg", "photos/custom.jpg"],
    },
    {
      title: "Sample: Garden Pergola",
      category: "Pergola Sets",
      status: "Ongoing",
      date: "",
      description: "Sample project with placeholder artwork. Replace it with your own.",
      media: ["photos/pergola.jpg", "photos/landscape.jpg"],
    },
  ],

  // Latest Updates. Newest first.
  // Example: { date: "8 December 2026", title: "New work started", text: "Details here." },
  updates: [
  ],
};
