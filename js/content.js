/* =============================================================
   SITE CONTENT
   This is the one file you'll edit most. Every project, logo and
   section intro lives here. Add a project = add one { } block.

   Project fields:
     id        short unique name, no spaces (used for links later)
     section   "design" or "film"
     title     project name
     client    client or subtitle line under the title
     year      number, used for chronological sorting
     tags      which filter tabs it shows under (must match a tab id)
     featured  true = shown first when sorted by "Featured"
     order     position among featured projects (1 = first)
     image     path to thumbnail, e.g. "images/asics.jpg" (blank = grey box)
   ============================================================= */

window.SITE = {
  email: "alex@alexdelano.co",

  // Logos for the scrolling banner. Files live in images/logos/ (one color, no background).
  // ratio = width / height, used to size each logo so they look balanced.
  logos: [
    { name: "ASICS", file: "images/logos/asics.svg", ratio: 3.003 },
    { name: "GORE-TEX", file: "images/logos/goretex.svg", ratio: 5.912 },
    { name: "CBS", file: "images/logos/cbs.svg", ratio: 3.472 },
    { name: "HGTV", file: "images/logos/hgtv.svg", ratio: 1.981 },
    { name: "Goslings Rum", file: "images/logos/goslings.svg", ratio: 3.726 },
    { name: "Parlor Skis", file: "images/logos/parlor.svg", ratio: 3.905 },
    { name: "FIS Global", file: "images/logos/fis.svg", ratio: 2.394 },
    { name: "The Annie Selke Companies", file: "images/logos/selke.svg", ratio: 5.926 },
    { name: "ASTEK", file: "images/logos/astek.svg", ratio: 4.157 }
  ],

  sections: {
    design: {
      title: "Design",
      intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      tabs: [
        { id: "all", label: "All" },
        { id: "branding", label: "Branding" },
        { id: "illustration", label: "Illustration" },
        { id: "uiux", label: "UI/UX" }
      ]
    },
    film: {
      title: "Art + Film",
      intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      tabs: [
        { id: "all", label: "All" },
        { id: "documentary", label: "Documentary" },
        { id: "commercial", label: "Commercial" },
        { id: "art", label: "Art" }
      ]
    }
  },

  // PLACEHOLDER PROJECTS: titles from the current site, years and tags are guesses.
  projects: [
    { id: "design-days",  section: "design", title: "Design Days",   client: "FIS Global",               year: 2023, tags: ["branding"],            featured: true,  order: 1, image: "" },
    { id: "meko",         section: "design", title: "MEKO",          client: "Pandion Creative",         year: 2025, tags: ["branding", "uiux"],    featured: true,  order: 2, image: "" },
    { id: "asics",        section: "design", title: "ASICS",         client: "Brand campaign",           year: 2021, tags: ["branding"],            featured: true,  order: 3, image: "" },
    { id: "gore-tex",     section: "design", title: "GORE-TEX",      client: "Brand campaign",           year: 2020, tags: ["branding"],            featured: true,  order: 4, image: "" },
    { id: "goslings",     section: "design", title: "Goslings Rum",  client: "Packaging + brand",        year: 2019, tags: ["branding"],            featured: false, image: "" },
    { id: "parlor",       section: "design", title: "Parlor Skis",   client: "Brand identity",           year: 2018, tags: ["branding", "illustration"], featured: false, image: "" },
    { id: "annie-selke",  section: "design", title: "Annie Selke",   client: "The Annie Selke Companies", year: 2019, tags: ["uiux"],               featured: false, image: "" },
    { id: "31-days",      section: "design", title: "31 Days of Design", client: "Personal project",     year: 2022, tags: ["illustration"],        featured: false, image: "" },
    { id: "this-site",    section: "design", title: "alexdelano.co", client: "Product design case study", year: 2026, tags: ["uiux"],               featured: true,  order: 5, image: "" },

    { id: "pandion",      section: "film",   title: "Pandion Creative", client: "Production",            year: 2025, tags: ["documentary"],         featured: true,  order: 1, image: "" },
    { id: "wuthering",    section: "film",   title: "Wuthering Hormones", client: "Film",                year: 2024, tags: ["documentary"],         featured: true,  order: 2, image: "" },
    { id: "cbs",          section: "film",   title: "CBS",           client: "Broadcast",                year: 2020, tags: ["commercial"],          featured: false, image: "" },
    { id: "astek-hgtv",   section: "film",   title: "ASTEK x HGTV",  client: "Branded content",          year: 2021, tags: ["commercial"],          featured: false, image: "" },
    { id: "fine-art",     section: "film",   title: "Fine Art",      client: "Painting",                 year: 2024, tags: ["art"],                 featured: true,  order: 3, image: "" }
  ]
};
