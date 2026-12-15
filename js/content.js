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
     image     cover image shown on the card (blank = grey box)
     ratio     cover width / height; the card frame follows it (set automatically for images)
     images    every image for the project page, in order
     video     path to the project video, or true if the video is still to come
     credit    collaborator credit to show on the project page
     locked    true = password-protected project (card shows a lock, links to href)
     href      page the card opens (defaults to #id until project pages exist)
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
    { name: "FIS Global", file: "images/logos/fis.svg?v=202612142001", ratio: 2.394 },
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
        { id: "uiux", label: "UI/UX" },
        { id: "illustration", label: "Illustration" },
        { id: "print", label: "Print" },
        { id: "personal", label: "Personal" }
      ]
    },
    film: {
      title: "Art + Film",
      intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      tabs: [
        { id: "all", label: "All" },
        { id: "documentary", label: "Documentary" },
        { id: "digital-art", label: "Digital Art" },
        { id: "art", label: "Art" }
      ]
    }
  },

  // Real projects from the old site. year is null until filled in (null sorts last).
  // video: "videos/x.mp4" = has a video; video: true = video still to come.
  projects: [
    // ---------- DESIGN ----------
    { id: "tempo", section: "design", title: "Tempo Design System", client: "FIS Global", year: 2026, tags: ["branding"], featured: false, image: "images/projects/tempo/cover-blur.webp?v=74f66836", ratio: 1.777, locked: true, href: "tempo.html",
      images: [] },
    { id: "design-days", section: "design", title: "Design Days", client: "FIS Global", year: null, tags: ["branding"], featured: true, order: 1, image: "images/projects/design-days/cover.webp?v=f6ce326a", ratio: 1.778,
      images: ["images/projects/design-days/01.webp", "images/projects/design-days/02.webp", "images/projects/design-days/03.webp", "images/projects/design-days/04.webp", "images/projects/design-days/05.webp", "images/projects/design-days/06.webp", "images/projects/design-days/07.webp"] },
    { id: "spot-illustrations", section: "design", title: "Spot + Hero Illustrations", client: "FIS Global", credit: "Screen designs by Abbey Fitzgerald", year: null, tags: ["uiux"], featured: true, order: 2, image: "images/projects/spot-illustrations/cover.webp?v=dd75e100", ratio: 1.042,
      images: ["images/projects/spot-illustrations/01.webp", "images/projects/spot-illustrations/02.webp", "images/projects/spot-illustrations/03.webp", "images/projects/spot-illustrations/04.webp", "images/projects/spot-illustrations/05.webp", "images/projects/spot-illustrations/06.webp", "images/projects/spot-illustrations/07.webp", "images/projects/spot-illustrations/08.webp", "images/projects/spot-illustrations/09.webp", "images/projects/spot-illustrations/10.webp"] },
    { id: "goslings-com", section: "design", title: "Goslings.com", client: "Goslings Rum", year: null, tags: ["uiux"], featured: true, order: 3, image: "images/projects/goslings-com/cover.webp?v=bb8f6f89", ratio: 1.542, video: "videos/goslings-com.mp4",
      images: ["images/projects/goslings-com/01.webp"] },
    { id: "meko-cover-art", section: "design", title: "MEKO Cover Art", client: "Pandion Creative", year: null, tags: ["branding"], featured: false, image: "images/projects/meko-cover-art/cover.webp?v=49a18dbf", ratio: 0.771,
      images: ["images/projects/meko-cover-art/01.webp", "images/projects/meko-cover-art/02.webp"] },
    { id: "meko-brand-kit", section: "design", title: "MEKO Brand Kit", client: "Pandion Creative", year: null, tags: ["branding"], featured: false, image: "images/projects/meko-brand-kit/cover.webp?v=9d014ec9", ratio: 1.777,
      images: ["images/projects/meko-brand-kit/01.webp", "images/projects/meko-brand-kit/02.webp", "images/projects/meko-brand-kit/03.webp", "images/projects/meko-brand-kit/04.webp", "images/projects/meko-brand-kit/05.webp", "images/projects/meko-brand-kit/06.webp", "images/projects/meko-brand-kit/07.webp", "images/projects/meko-brand-kit/08.webp", "images/projects/meko-brand-kit/09.webp"] },
    { id: "pandion-branding", section: "design", title: "Pandion Branding", client: "Pandion Creative", year: null, tags: ["branding"], featured: false, image: "images/projects/pandion-branding/cover.webp?v=4a59f0c6", ratio: 1.777,
      images: ["images/projects/pandion-branding/01.webp", "images/projects/pandion-branding/02.webp", "images/projects/pandion-branding/03.webp", "images/projects/pandion-branding/04.webp", "images/projects/pandion-branding/05.webp", "images/projects/pandion-branding/06.webp", "images/projects/pandion-branding/07.webp", "images/projects/pandion-branding/08.webp", "images/projects/pandion-branding/09.webp"] },
    { id: "pandion-website", section: "design", title: "Pandion Website", client: "Pandion Creative", year: null, tags: ["uiux"], featured: false, image: "images/projects/pandion-website/cover.webp?v=7ac382e4", ratio: 1.659, video: "videos/pandion-website.mp4?v=6981b277",
      images: ["images/projects/pandion-website/01.webp"] },
    { id: "asics-limited-run-tote-bag", section: "design", title: "Asics Limited Run Tote Bag", client: "ASICS", year: null, tags: ["illustration"], featured: true, order: 4, image: "images/projects/asics-limited-run-tote-bag/cover.webp?v=99eee37e", ratio: 1.000,
      images: ["images/projects/asics-limited-run-tote-bag/01.webp", "images/projects/asics-limited-run-tote-bag/02.webp", "images/projects/asics-limited-run-tote-bag/03.webp"] },
    { id: "hgtv-the-renovator", section: "design", title: "HGTV \"The Renovator\"", client: "ASTEK", year: null, tags: ["print"], featured: false, image: "images/projects/hgtv-the-renovator/cover.webp?v=3e72a985", ratio: 1.480, video: "videos/hgtv-the-renovator.mp4?v=69f66de8",
      images: ["images/projects/hgtv-the-renovator/01.webp"] },
    { id: "nyny-hotel-casino-las-vegas", section: "design", title: "NYNY Hotel & Casino Las Vegas", client: "ASTEK", year: null, tags: ["print"], featured: false, image: "images/projects/nyny-hotel-casino-las-vegas/cover.webp?v=29d029a4", ratio: 1.562,
      images: ["images/projects/nyny-hotel-casino-las-vegas/01.webp", "images/projects/nyny-hotel-casino-las-vegas/02.webp", "images/projects/nyny-hotel-casino-las-vegas/03.webp", "images/projects/nyny-hotel-casino-las-vegas/04.webp", "images/projects/nyny-hotel-casino-las-vegas/05.webp", "images/projects/nyny-hotel-casino-las-vegas/06.webp"] },
    { id: "katsuya-miami", section: "design", title: "Katsuya Miami", client: "ASTEK", year: null, tags: ["print"], featured: false, image: "images/projects/katsuya-miami/cover.webp?v=c37e2c9e", ratio: 1.333,
      images: ["images/projects/katsuya-miami/01.webp", "images/projects/katsuya-miami/02.webp"] },
    { id: "cbs-buddy-games-map", section: "design", title: "CBS \"Buddy Games\" Map", client: "CBS", year: null, tags: ["illustration"], featured: false, image: "images/projects/cbs-buddy-games-map/cover.webp?v=7ccc69f5", ratio: 1.770,
      images: ["images/projects/cbs-buddy-games-map/01.webp", "images/projects/cbs-buddy-games-map/02.webp", "images/projects/cbs-buddy-games-map/03.webp"] },
    { id: "gore-tex-ads", section: "design", title: "GORE-TEX Ads", client: "GORE-TEX", year: null, tags: ["print"], featured: false, image: "images/projects/gore-tex-ads/cover.webp?v=40349c02", ratio: 1.000,
      images: ["images/projects/gore-tex-ads/01.webp", "images/projects/gore-tex-ads/02.webp", "images/projects/gore-tex-ads/03.webp", "images/projects/gore-tex-ads/04.webp"] },
    { id: "gore-tex-poster", section: "design", title: "GORE-TEX Poster", client: "GORE-TEX", year: null, tags: ["print"], featured: false, image: "images/projects/gore-tex-poster/cover.webp?v=c2909178", ratio: 1.000,
      images: ["images/projects/gore-tex-poster/01.webp"] },
    { id: "gore-tex-patch", section: "design", title: "GORE-TEX Patch", client: "GORE-TEX", year: null, tags: ["print"], featured: false, image: "images/projects/gore-tex-patch/cover.webp?v=3139bd6a", ratio: 0.894,
      images: ["images/projects/gore-tex-patch/01.webp", "images/projects/gore-tex-patch/02.webp"] },
    { id: "robe-tag", section: "design", title: "Robe Tag", client: "The Annie Selke Companies", year: null, tags: ["illustration"], featured: false, image: "images/projects/robe-tag/cover.webp?v=3bd64297", ratio: 1.009,
      images: ["images/projects/robe-tag/01.webp", "images/projects/robe-tag/02.webp"] },
    { id: "custom-friends-skis", section: "design", title: "Custom \"Friends\" Skis", client: "Parlor Skis", year: null, tags: ["illustration"], featured: false, image: "images/projects/custom-friends-skis/cover.webp?v=66bf824e", ratio: 0.196,
      images: ["images/projects/custom-friends-skis/01.webp", "images/projects/custom-friends-skis/02.webp", "images/projects/custom-friends-skis/03.webp", "images/projects/custom-friends-skis/04.webp"] },
    { id: "custom-plane-skis", section: "design", title: "Custom \"Plane\" Skis", client: "Parlor Skis", year: null, tags: ["print"], featured: false, image: "images/projects/custom-plane-skis/cover.webp?v=64039a5d", ratio: 0.602,
      images: ["images/projects/custom-plane-skis/01.webp", "images/projects/custom-plane-skis/02.webp", "images/projects/custom-plane-skis/03.webp"] },
    { id: "custom-map-skis", section: "design", title: "Custom \"Map\" Skis", client: "Parlor Skis", year: null, tags: ["print"], featured: false, image: "images/projects/custom-map-skis/cover.webp?v=046b969f", ratio: 0.210,
      images: ["images/projects/custom-map-skis/01.webp", "images/projects/custom-map-skis/02.webp", "images/projects/custom-map-skis/03.webp", "images/projects/custom-map-skis/04.webp"] },
    { id: "custom-glades-skis", section: "design", title: "Custom \"Glades\" Skis", client: "Parlor Skis", year: null, tags: ["print"], featured: false, image: "images/projects/custom-glades-skis/cover.webp?v=74a2322c", ratio: 0.373,
      images: ["images/projects/custom-glades-skis/01.webp", "images/projects/custom-glades-skis/02.webp", "images/projects/custom-glades-skis/03.webp"] },
    { id: "wuthering-hormones", section: "design", title: "Wuthering Hormones", client: "Personal project", year: null, tags: ["personal"], featured: false, image: "images/projects/wuthering-hormones/cover.webp?v=b5332ab0", ratio: 1.389,
      images: ["images/projects/wuthering-hormones/01.webp", "images/projects/wuthering-hormones/02.webp", "images/projects/wuthering-hormones/03.webp", "images/projects/wuthering-hormones/04.webp", "images/projects/wuthering-hormones/05.webp", "images/projects/wuthering-hormones/06.webp", "images/projects/wuthering-hormones/07.webp", "images/projects/wuthering-hormones/08.webp", "images/projects/wuthering-hormones/09.webp", "images/projects/wuthering-hormones/10.webp", "images/projects/wuthering-hormones/11.webp", "images/projects/wuthering-hormones/12.webp", "images/projects/wuthering-hormones/13.webp", "images/projects/wuthering-hormones/14.webp", "images/projects/wuthering-hormones/15.webp", "images/projects/wuthering-hormones/16.webp", "images/projects/wuthering-hormones/17.webp", "images/projects/wuthering-hormones/18.webp", "images/projects/wuthering-hormones/19.webp", "images/projects/wuthering-hormones/20.webp"] },

    // ---------- ART + FILM ----------
    { id: "meko-trailer", section: "film", title: "MEKO Trailer", client: "Pandion Creative", year: null, tags: ["documentary"], featured: false, image: "", ratio: 1.778, video: true,
      images: [] },
    { id: "crete-travel-poster", section: "film", title: "Crete Travel Poster", client: "Personal work", year: null, tags: ["digital-art"], featured: false, image: "images/projects/crete-travel-poster/cover.webp?v=933f4875", ratio: 0.750,
      images: ["images/projects/crete-travel-poster/01.webp"] },
    { id: "illustration", section: "film", title: "Illustration", client: "Personal work", year: null, tags: ["digital-art"], featured: false, image: "images/projects/illustration/cover.webp?v=bf7cddb5", ratio: 0.857,
      images: ["images/projects/illustration/01.webp", "images/projects/illustration/02.webp", "images/projects/illustration/03.webp", "images/projects/illustration/04.webp", "images/projects/illustration/05.webp", "images/projects/illustration/06.webp", "images/projects/illustration/07.webp", "images/projects/illustration/08.webp", "images/projects/illustration/09.webp", "images/projects/illustration/10.webp", "images/projects/illustration/11.webp", "images/projects/illustration/12.webp"] },
    { id: "paintings", section: "film", title: "Paintings", client: "Fine art", year: null, tags: ["art"], featured: false, image: "images/projects/paintings/cover.webp?v=d4cbe7e7", ratio: 1.370,
      images: ["images/projects/paintings/01.webp", "images/projects/paintings/02.webp", "images/projects/paintings/03.webp", "images/projects/paintings/04.webp", "images/projects/paintings/05.webp", "images/projects/paintings/06.webp", "images/projects/paintings/07.webp", "images/projects/paintings/08.webp", "images/projects/paintings/09.webp", "images/projects/paintings/10.webp", "images/projects/paintings/11.webp"] },
    { id: "drawings", section: "film", title: "Drawings", client: "Fine art", year: null, tags: ["art"], featured: false, image: "images/projects/drawings/cover.webp?v=44cc04e5", ratio: 0.931,
      images: ["images/projects/drawings/01.webp", "images/projects/drawings/02.webp", "images/projects/drawings/03.webp", "images/projects/drawings/04.webp", "images/projects/drawings/05.webp"] }
  ]
};
