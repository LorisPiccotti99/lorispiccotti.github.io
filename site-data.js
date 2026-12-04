// ============================================================
// This is the file you edit for routine updates.
// Leave a value empty ("") and it simply won't appear on the site.
// The bio, research interests and education are in index.html.
// ============================================================

const SITE = {
  name: "Loris Piccotti",

  // Put a photo file next to index.html and write its name here, e.g. "photo.jpg"
  photo: "photo.jpg",

  // Put your CV (PDF) next to index.html and write its name here, e.g. "cv.pdf"
  cv: "cv.pdf",

  // true = also list Education, Presentations etc. (CV_SECTIONS below) on the CV page
  cvSections: false,

  email: "loris.piccotti@uni.lu",

  // Link to your page at the University of Luxembourg
  institutionUrl: "https://www.uni.lu/fhse-en/people/loris-piccotti/",

  // Shown under your name on the homepage, one line per entry
  // (add the street address if you want it shown)
  address: [
    "Department of Behavioural and Cognitive Sciences",
    "University of Luxembourg"
  ],

  // Shown under the address on the homepage
  links: [
    { label: "Google Scholar", url: "" },
    { label: "ORCID",          url: "https://orcid.org/0009-0009-6291-8654" },
    { label: "LinkedIn",       url: "https://www.linkedin.com/in/loris-piccotti" }
  ],

  // The menu at the top of every page
  nav: [
    { label: "Home",     url: "index.html",    page: "home" },
    { label: "Research", url: "research.html", page: "research" },
    { label: "Policy",   url: "policy.html",   page: "policy" },
    { label: "CV",       url: "cv.html",       page: "cv" },
  ]
};

//{ label: "GitHub",   url: "https://github.com/LorisPiccotti99", page: "github" }
// ============================================================
// Papers on the Research page. status is one of:
//   "published" = Publications
//   "working"   = Working Papers
//   "wip"       = Selected Work in Progress (title and co-authors are enough)
// Set show: false to keep an entry in the file but hide it on the site.
// Copy the example block below for each new paper.
//
// Fields (leave any of them "" to hide it):
//   title     the paper's title
//   authors   co-authors, e.g. "With Anthony Lepinteur"
//   journal   journal name for published papers, or e.g. "Working paper"
//   year      e.g. "2026"
//   abstract  shown when visitors click the "Abstract" button
//   figure    an image of the main graph or table, e.g. "figures/paper1.png"
//             (put the image in a "figures" folder next to index.html);
//             visitors click "Main figure" to open it; while empty the box
//             says "coming soon". Set figure: null to hide the button.
//   figureCaption  one line under the figure
//   figures   instead of figure: several images, shown one under another, e.g.
//             figures: [ { src: "figures/a.png", caption: "..." },
//                        { src: "figures/b.png", caption: "..." } ],
//   NOTE: every line inside { } needs a comma at the end, except the last one.
//   links     buttons, e.g. PDF, journal page, replication files
// ============================================================

const PAPERS = [
  {
    status: "working",
    title: "Permanent Contracts, Permanent Gains? Job Security and Social Norms in Australia and Germany",
    authors: "With Anthony Lepinteur",
    journal: "Working paper",
    year: "2026",
    abstract: "We estimate the causal effect of moving from fixed-term to permanent employment on perceived job security using longitudinal data from Australia and Germany. Permanent contracts substantially increase perceived security, and these gains persist throughout the five years we observe, contrasting with the adaptation typically observed after favourable life events. The gain is immediate and does not fade, but it does not grow either: once all converters are followed, whatever happens to their contract afterwards, the effect five years after conversion is no larger than in the year of conversion. The effect is not driven by workers changing employers, and is mirrored in alternative measures of perceived employment risk, while observable job characteristics change little. The security gain does not carry over to job or life satisfaction. Nor does it vary systematically with the share of permanent contracts among comparable workers.",
    figure: "figures/Fig_Combined_EventStudy_HILDA_SOEP.png",                        // e.g. "figures/paper1.png"
    figureCaption: "",
    links: [
      { label: "PDF", url: "" }
    ]
  },
  {
    status: "working",
    title: "What Happens, Not Where: An Atlas of Hedonic Adaptation to Life Events",
    authors: "With Andrew Clark and Anthony Lepinteur",
    journal: "Working paper",
    year: "2026",
    abstract: "Set-point theory holds that people adapt to major life events and return to a baseline level of well-being. The evidence on adaptation comes mostly from single countries and single events, so we do not know whether adaptation is universal or depends on the event or on the country. We harmonise household panels from thirteen countries and study ten life and economic events in three steps. First, cross-sectional gaps in life satisfaction overstate the within-person effect of almost every event, reflecting selection into the events. Second, event studies on the six panels that follow individuals long enough show that adaptation does not follow the sign of the event: life satisfaction returns to its baseline after marriage, childbirth and divorce, and largely after widowhood, but not after the start of a relationship, unemployment, poverty or durable income losses. Third, a Shapley decomposition attributes more than four-fifths of the variation in anticipation, impact and adaptation to the event, and little to the country, the sample, the controls or the estimator. The exception is adaptation to economic events, where the country matters most. Adaptation depends on what happens, far more than on where.",
    figures: [
      { src: "figures/Fig3c_life.png",             caption: "" },
      { src: "figures/Fig3c_economic.png",         caption: "" },
      { src: "figures/Fig7_bydomain_SF.png", caption: "" }
    ],
    links: [
      { label: "PDF", url: "" }
    ]
  }
];

// ============================================================
// Projects on the Policy page. Same fields as papers, except:
//   status    "ongoing" = Current Projects, "completed" = Past Projects
//   authors   use it for partners or your role, e.g. "With STATEC and ..."
//   journal   use it for the funder or programme, e.g. "Funded by ..."
//   year      the period, e.g. "2024 – present"
//   abstract  shown when visitors click the "Summary" button
// ============================================================

const POLICY = [
  {
    status: "completed",
    title: "CLEAR: Analysis of Consumer Vulnerability – Benchmark and Operationalisation in Luxembourg",
    authors: "External expert (University of Luxembourg) · With Giorgia Menta (PI), Chiara Corbella, Kun Lee, Nathalie Lorentz and Eugenio Peluso",
    journal: "LISER, commissioned by the Consumer Protection Directorate (DPC)",
    year: "June – November 2026",
    abstract: "CLEAR studies consumer vulnerability in Luxembourg, in a project carried out by LISER at the request of the Consumer Protection Directorate. It aims to deepen understanding of this vulnerability and identify ways to strengthen consumer protection. The study proposes an operational definition, maps the existing actors and mechanisms, compares policies in six countries, and examines how vulnerability and protection measures can be measured and evaluated. As an external expert, I co-authored the report and presented its introduction and first two chapters, on the definition and the mapping of actors, at the final presentation.",
    figure: null,                      // or "figures/clear.png"
    links: [
      { label: "Report", url: "" }     // add the link once the report is public
    ]
  },
  {
    status: "ongoing",
    title: "AI4GOV",
    authors: "",
    journal: "",
    year: "",
    abstract: "",
    figure: null,
    links: [
      { label: "Project website", url: "" }
    ]
  }
];

//show: false,                       // example entry, hidden until you edit it


// ============================================================
// Sections on the CV page, shown under the PDF buttons, in this order.
// Each entry: title (what), place (where, optional), year (shown on the left,
// e.g. "2026", "2022 – present", "Sept. 2026").
// Put the newest entry first. Leave a section's items empty [] to hide it.
// ============================================================

const CV_SECTIONS = [
  {
    heading: "Education",
    items: [
      { title: "Ph.D. in Economics",               place: "University of Luxembourg",  year: "2025 – present" },
      { title: "M.Sc. in Economics",               place: "Uppsala University, Sweden", year: "2022 – 2024" },
      { title: "B.Sc. in Economics and Accounting", place: "University of Luxembourg",  year: "2019 – 2022" }
    ]
  },
  {
    heading: "Positions",
    items: [
      { title: "Doctoral Researcher, Department of Behavioural and Cognitive Sciences", place: "University of Luxembourg", year: "2025 – present" }
    ]
  },
  {
    heading: "Conference Presentations",
    items: [
      { title: "German Society of Psychology (DGP) Congress", place: "Luxembourg", year: "Sept. 2026" },
      { title: "STATEC Measuring Progress Workshop",         place: "Luxembourg", year: "June 2026" },
      { title: "ISQOLS Winter Conference",                   place: "Online",     year: "Jan. 2026" }
    ]
  },
  {
    heading: "Posters",
    items: [
      { title: "IARIW Conference",       place: "Brussels, Belgium", year: "Aug. 2026" },
      { title: "BeWell Meeting",         place: "Halle, Germany",    year: "Feb. 2026" },
      { title: "ISQOLS Conference",      place: "Luxembourg",        year: "July 2025" }
    ]
  },
  {
    heading: "Internal Presentations",
    items: [
      { title: "PhD Days",                         place: "University of Luxembourg", year: "2026" },
      { title: "PhD Poster Session (poster)",      place: "University of Luxembourg", year: "2026" },
      { title: "PhD Conference in Social Science", place: "University of Luxembourg", year: "" },
      { title: "PhD Days",                         place: "University of Luxembourg", year: "2025" },
      { title: "Work in Progress Seminar",         place: "University of Luxembourg", year: "May 2025" }
    ]
  },
  {
    heading: "Policy Engagement",
    items: [
      { title: "CLEAR: consumer vulnerability study for the Consumer Protection Directorate, external expert", place: "LISER", year: "2026" },
      { title: "Presentation to government advisers and legal experts", place: "", year: "" }
    ]
  },
  {
    heading: "Training",
    items: [
      { title: "Codechella: Difference-in-Differences Workshop",      place: "Madrid",     year: "May 2026" },
      { title: "LIS Summer School on Inequality and Poverty Measurement", place: "Luxembourg", year: "July 2025" }
    ]
  },
  {
    heading: "Service",
    items: [
      { title: "Swedish Health Economics Association (SHEA) Conference, organising team", place: "Uppsala, Sweden", year: "April 2024" }
    ]
  }
];
