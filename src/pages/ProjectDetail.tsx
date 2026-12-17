import { motion, useReducedMotion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Fragment, useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from 'react';
import { TaxonomyQueue, CisoMini, CisoPlugin } from '../components/SocEmbeds';
import { MuseonApp } from '../components/MuseonApp';
import { createPortal } from 'react-dom';

const projectsData: Record<string, any> = {
  "museon": {
    id: "museon",
    sitemap: { title: "Information architecture", src: "images/museon-ia.png", zoomWidth: 1500, alt: "Information architecture of Museon: dashboard, calendar, projects, staff and profile", caption: "Five main pages after log-in. Dashboard widgets link straight into the calendar, projects and staff pages." },
    title: "MUSE*ON",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/988251ade7a50360d870b2b630818e7291a7d458/images/museon_hero.jpg?raw=true",
    overview: "Developing an all-in-one software for small museum staff that aims to streamline the workflow and improve the management of different areas of the institution, in order to optimize current museum resources.",
    scope: "End-to-End App",
    role: "UX Research, Branding, UX/UI Design",
    timeline:"4 months",
    team: "Lucia Medina, Martina Braidotti, Ilario Pedone, Agnese Rosselli, Mark Waisara",
    prototypeLink: "https://www.figma.com/proto/16viMWZsHOU9SkmpbSpTd5/FINAL-UI-spaced?node-id=2248-9671&starting-point-node-id=703%3A8427&scaling=scale-down&content-scaling=fixed&t=aO2g8BW8sOtXyiVT-1",
    problem: "Staff at small museums often face fragmented workflows. \n\n Four full-time staff run 59 events and exhibitions a year across 6 different tools.",
    problemImage: "https://github.com/Lumystik/PortfolioLucia/blob/e26793d1c7a5be6de4360cc29f526af2d89a09e6/images/museon_problem.png?raw=true",
    processMap: [
      { phase: "Research", steps: ["Desk research", "On-site research", "Ecosystem map", "Research key findings"] },
      { phase: "Define", steps: ["Design brief", "Personas & scenarios", "Hero flow & wireflow", "User test results"] },
      { phase: "Develop", steps: ["Design system", "Prototype"] }
    ],
    howMightWe: [ "make the work of small museum staff simpler and smoother?", "streamline the workflow across the institution's different areas?", "use existing resources to give visitors a better experience?" ],
    ideation: {
      question: "How can we build a seamless workflow that maximizes museum staff efficiency? How can the platform adapt to different roles while maintaining a unified database?",
      heroFlow: "https://github.com/Lumystik/PortfolioLucia/blob/f8b832c9f326ed2f6d2fd32515316ec56fb143fa/images/workflow_museon.png?raw=true",
      heroFlowCaption: "Heroflow: Organizing a new temporary exhibition.",
      wireframes: [
        { image: "https://github.com/Lumystik/PortfolioLucia/blob/78d82c3bb5eae3c9be12ddde7b066b62a51cc24a/images/Dashboard_mobile_wireframe.png?raw=true", caption: "Dashboard" },
        { image: "https://github.com/Lumystik/PortfolioLucia/blob/78d82c3bb5eae3c9be12ddde7b066b62a51cc24a/images/Calendar_mobile_wireframe%20(1).png?raw=true", caption: "Calendar" },
        { image: "https://github.com/Lumystik/PortfolioLucia/blob/78d82c3bb5eae3c9be12ddde7b066b62a51cc24a/images/smart%20notes%20pop%20up%20mobile.png?raw=true", caption: "Smart Notes" }
      ]
    },
    testingObjectives: [
      { title: "VALIDATE CONCEPT", description: "Check the features match what staff expect, and gather suggestions to tailor the app." },
      { title: "OBSERVE USER FLOW", description: "Watch first-time users on the dashboard: did onboarding help, and could they finish tasks without errors?" },
      { title: "BENCHMARK BRANDING", description: "See how users respond to a new brand: the name, the palette and the overall look." }
    ],
    usabilityResults: {
      title: "USABILITY RESULTS",
      description: "Staff and interns reacted very positively. Staff asked to connect their own calendars and databases, a sign of real use, and it all went onto the roadmap."
    },
    conversionRate: {
      title: "CONVERSION RATE SIMULATION",
      description: "Results simulated from a 20-user testing group, including current museum staff and interns.",
      metrics: [
        { label: "Task Completion", value: "95%" },
        { label: "Staff Adoption", value: "18/20" },
        { label: "Workflow Speed", value: "+40%" }
      ]
    },
    iterations: {
      title: "ITERATIONS + REFINEMENT",
      description: "While navigating their dashboard, users all had very similar behavior on the constraints page. This led me to implement a couple of changes:",
      items: [
        { title: "ADDING CLARIFICATION TO SETTINGS", description: "Users found themselves guessing what each input meant, and even though 100% of users correctly interpreted the title, I added a brief description to further clarify.", image: "https://github.com/Lumystik/PortfolioLucia/blob/be1755ca40682fbb1c571d38f3aa37d18cc7ada8/images/calendar_museo1.png?raw=true" },
        { title: "UPDATING PRESET VIEWS", description: "4 of the 5 staff members found the default monthly view too broad and preferred a weekly view, so I made weekly the preset.", image: "https://github.com/Lumystik/PortfolioLucia/blob/465f291d0d01afb736e1502a28db9b14b236e818/images/collection_museon1.png?raw=true" }
      ]
    },
    niceToHaves: {
      title: "NICE TO HAVES",
      description: "These ideas are not reflected in the prototype, but I believe would positively improve the user experience based on their feedback.",
      items: [
        { title: "START OF SHIFT NOTIFICATION", description: "Notifications alert staff when priority tasks are due, wherever they are in the museum." },
        { title: "LIVE TRACKING", description: "Big museums track foot traffic in separate apps; bringing it into the app would help floor staff." },
        { title: "INSTANT NOTES", description: "Once a tour begins, staff can send voice-transcribed notes for instant documentation." }
      ]
    },
    userInsightsCards: [
      { title: "INTEGRATION IS ESSENTIAL", description: "10 of 11 users wanted one connected system." },
      { title: "SHORTCUTS DRIVE EFFICIENCY", description: "9 of 11 users wanted quicker task creation." },
      { title: "VISIBILITY REDUCES FRICTION", description: "10 of 11 users checked the calendar before planning." }
    ],
    targetUsers: {
      description: "We identified two primary user archetypes within the museum staff ecosystem, each with distinct drivers and needs.",
      personas: [
        { title: "ALEX: THE CURATOR & MANAGER", description: "ROLE: Curator, Education, Office of the President, Guide, Ticket and Relations.\nDRIVERS: Contributing to cultural education, personal interest in the subject matter.\nENVIRONMENT: Museum office.\nNEEDS: Planning, team collaboration, task management.", image: "https://github.com/Lumystik/PortfolioLucia/blob/ef20cf53e7c6dffb9f6b8a4408721a8fd6cb4d60/images/curator.png?raw=true" },
        { title: "MARK: THE INTERN", description: "ROLE: Intern.\nDRIVERS: Learning and gaining experience in museum operations, impressing supervisors, contributing effectively during the visit.\nENVIRONMENT: Home/On-site.\nNEEDS: Clear task assignment, accessibility, collection lists.", image: "https://github.com/Lumystik/PortfolioLucia/blob/ef20cf53e7c6dffb9f6b8a4408721a8fd6cb4d60/images/intern.png?raw=true" }
      ],
      conclusion: "Both roles require a centralized dashboard, shared calendar, project tracking, and collection management to reduce switching costs."
    },
    branding: {
      description: "A clean, accessible design system built for data visualization and task management: standard colors, buttons, dropdowns and calendar components.",
      logoDescription: "We chose the asterisk as a symbol of connection: a radiating mark that points toward information, people and the institution.",
      logoImage: "https://github.com/Lumystik/PortfolioLucia/blob/ac040a0ff68481a4ef9745568ded5b5c9b484a5b/images/museonlogo.png?raw=true",
      featuresImage: "https://github.com/Lumystik/PortfolioLucia/blob/dfc97077f6303fd7953feeb6d4e1a8efdce42b2e/images/button.png?raw=true",
      shapes: [
        { color: "#000000", size: 120, x: "20%", y: "10%" },
        { color: "#6B6A6A", size: 100, x: "50%", y: "10%"},
        { color: "#D9D9D9", size: 90, x: "75%", y: "10%" },
        { color: "#1600FF", size: 110, x: "35%", y: "10%"},
        { color: "#EE4904", size: 110, x: "0%", y: "10%"}
      ]
    },
    keyFunctions: {
      description: "An all-in-one platform designed to reduce switching costs and improve team collaboration.",
      functions: [
        { title: "TASK & SHARED CALENDAR OVERVIEW", description: "See the busy and available times of people you have shared your calendar with and plan events accordingly.", image: "https://github.com/Lumystik/PortfolioLucia/blob/be1755ca40682fbb1c571d38f3aa37d18cc7ada8/images/calendar_museo1.png?raw=true" },
        { title: "COLLECTION MANAGEMENT", description: "A dedicated collection page to easily check contents, export them, and manage items for specific exhibitions.", image: "https://github.com/Lumystik/PortfolioLucia/blob/465f291d0d01afb736e1502a28db9b14b236e818/images/collection_museon1.png?raw=true" },
        { title: "AI INTEGRATION", description: "AI transcribes conversations, detects tasks in one click and takes users to the right page.", image: "https://github.com/Lumystik/PortfolioLucia/blob/ccd5a596d938ff18c9cd80558a2f7d7f2df76b5e/images/smartnotes_museon1.png?raw=true" }
      ]
    },
    bannerImage: "https://github.com/Lumystik/PortfolioLucia/blob/988251ade7a50360d870b2b630818e7291a7d458/images/museon_finalinterface%20(10).gif?raw=true",
    finalPrototype: {
      link: "https://www.figma.com/proto/16viMWZsHOU9SkmpbSpTd5/FINAL-UI-spaced?node-id=2248-9671&starting-point-node-id=703%3A8427&scaling=scale-down&content-scaling=fixed&t=aO2g8BW8sOtXyiVT-1",
    },
    takeaways: "Research came first. A month of staff interviews and organisational mapping let us define the problem top-down before designing.",
    nextProject: {
      title: "ART BEYOND DIMENSION",
      link: "/project/art-beyond-dimension",
      image: "https://github.com/Lumystik/PortfolioLucia/blob/c39ead2c3b7c47add54a5363ffb7b42cb35b1adf/images/wall.jpg?raw=true"
    }
  },

  "art-beyond-dimension": {
    id: "art-beyond-dimension",
    title: "Art Beyond Dimension",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/0e95408be9b5b18ff336921926c7889c41d95380/images/hero_dimension.jpg?raw=true",
    overview: "An immersive museum experience that helps young adults engage with art through interaction, AI integration, and playful learning.",
    scope: "Digital Experience & Totem Interface",
    role: "Digital and Interaction Design",
    timeline: "6 months · Master’s studio project",
    team: "Razieh Soleimani, Lucia Medina, Marjan Mehrabi, Fatemeh Khoshbazan",
    prototypeLink: "https://www.figma.com/proto/FnFqrWBxyChSOdL3aVzV9A/Prototype?node-id=616-1965&starting-point-node-id=564%3A1942&t=bIX74fMjWA7kTArF-1",
    problem: "Young visitors tune out static displays and need active ways to connect with art.",
    problemImage: "https://github.com/Lumystik/PortfolioLucia/blob/ffb517c91a1b42a32e021413db4899eddbdbe05f/images/problem_dimensionn.png?raw=true",
    researchObjectives: [
      "Understand how young adults engage with art in museums.",
      "Explore how digital interaction can support learning.",
      "Test whether creative participation increases interest."
    ],
    howMightWe2: [
      "How might we make museum learning more interactive and personal for young visitors?"
    ],
    userTesting: {
      title: "User Testing & Validation",
      description: "Testing focused on clarity, voice guidance, and whether the print reward felt intuitive.",
      images: [
        "https://github.com/Lumystik/PortfolioLucia/blob/dd95a5f2ca9291229e663073fe9e1c8365466209/images/usertesting_dimension.jpg?raw=true"
      ]
    },
    userInsightsCards: [
      { title: "CURIOSITY", description: "Users were interested in the concept, but needed clearer onboarding." },
      { title: "VOICE INTERACTION", description: "Voice commands felt more natural than typing or touch." },
      { title: "SIMPLICITY", description: "The interface needed to stay simple in a busy museum setting." }
    ],
    keyFunctions: {
      description: "A dual-screen experience combining museum artworks, motion graphics, AI generation, and a printed takeaway.",
      functions: [
        { title: "INTERACTIVE LEARNING", description: "Users explore paintings and unlock the generator after selecting two artworks.", image: "https://github.com/Lumystik/PortfolioLucia/blob/5a21c692a5ce09da24b54267b421feeee842d5f6/images/learning_dimension.gif?raw=true" },
        { title: "AI VOICE PROMPT", description: "Users modify the generated artwork through spoken prompts.", image: "https://github.com/Lumystik/PortfolioLucia/blob/1b024e88bc55015091152250c65c8c7255d83730/images/questioning_dimension.gif?raw=true" },
        { title: "GAMIFIED PRINTING", description: "A short trivia question unlocks a printed version of the final artwork.", image: "https://github.com/Lumystik/PortfolioLucia/blob/8e602f1e3767619ff568eeb83699dded7863d840/images/gamified_dimension.gif?raw=true" }
      ]
    },
    targetUsers: {
      description: "Young adults seeking visual, social, and interactive cultural experiences.",
      personas: [
        { title: "Sara: The Explorer", description: "Milan student who loves visual discovery, sharing and memorable cultural moments.", image: "https://github.com/Lumystik/PortfolioLucia/blob/45a4994bc6796acff20cf10557be4895111209d5/images/user_dimension.png?raw=true" }
      ]
    },
    pillars: [
      { title: "Scenario 1: Art Discovery", description: "Visitors explore artworks with audio guidance and visual interaction.", image: "https://github.com/Lumystik/PortfolioLucia/blob/8d6557cb60be6d6c688474d132989b0a8bec9580/images/scenario_1.png?raw=true" },
      { title: "Scenario 2: Art Print", description: "Users answer trivia to receive a printed version of their generated artwork.", image: "https://github.com/Lumystik/PortfolioLucia/blob/7f099807a3f294985b4812c48bad188f22b5a349/images/scenario_2.png?raw=true" },
      { title: "Scenario 3: Voice Generation", description: "Users create personalized artwork through spoken prompts.", image: "https://github.com/Lumystik/PortfolioLucia/blob/2bf3def01ee15c268265d1090683a06785465d18/images/scenario_3.png?raw=true" }
    ],
    bannerImage: "https://github.com/Lumystik/PortfolioLucia/blob/0182dd8ebc2b79c3b2d70c12906039a138c2ca8b/images/Untitled%20design%20(2).gif?raw=true",
    finalPrototype: {
      link: "https://www.figma.com/proto/FnFqrWBxyChSOdL3aVzV9A/Prototype?node-id=564-1942&starting-point-node-id=564%3A1942&t=qxU8emggwdYKJFm1-1",
    },
    takeaways: "Information Architecture is the core of projects; the skeleton where design takes place as an intuitive experience.",
    nextProject: {
      title: "FILMS FOUNDATION",
      link: "/project/films-foundation"
    }
  },

  "films-foundation": {
    id: "films-foundation",
    title: "Films Foundation",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/7cf2bd97f7815c8ba8a5a94d05606596cb94f9a9/images/hero_films.jpg?raw=true",
    interfaceImage: "https://github.com/Lumystik/PortfolioLucia/blob/111391b1702b61b5aaa76ef9f87035cffd4873b5/images/Minimalist%20Website%20Launch%20Computer%20Mockup%20Instagram%20Post.gif?raw=true",
    overview: "A comprehensive UX/UI redesign for Cineteca Milano, an Italian film archive and cultural center. The project focuses on improving usability, accessibility, and the overall digital experience for booking tickets, exploring events, and accessing the film archive.",
    scope: "Web & Mobile UX/UI Redesign",
    role: "UX/UI Designer",
    timeline: "Academic Year 2024-25",
    team: "Kadam Tanishka, Lucia Medina Galan, Dilara Tanrıöven, Wang Xinyu, Wu Junxi",
    prototypeLink: "https://www.figma.com/design/MWvYkF7ybuKjE7SPnGi8po/Assignment?node-id=689-5581&p=f&t=Iu5EfBOZk9ZYcJA2-0",
    pillars2: [
      { title: "Streamlined Architecture", description: "A clear Home, In Theaters vs Archives, and simpler navigation.", image: "https://github.com/Lumystik/PortfolioLucia/blob/480139cc265caba04a43d21ff472ecb4824be7ea/images/ia.png?raw=true" },
      { title: "Timeless Rebranding", description: "Warm, earthy tones and contemporary type, true to its history.", image: "https://github.com/Lumystik/PortfolioLucia/blob/472122f8a272fe070e22e2dfd8f160e41befbb0f/images/timeless_rebrandingfilms.png?raw=true" },
      { title: "Accessible Design", description: "Passes colour-blindness tests, with highly legible components.", image: "https://github.com/Lumystik/PortfolioLucia/blob/a6aa894fecb0c8e5cf48a6cb9971194b453a3e30/images/accessibility_test.gif?raw=true" }
    ],
    processMap: [
      { phase: "Analysis Phase", items: [
        { title: "Website", description: "Summarise the site's purpose, content and the services it offers." },
        { title: "Users", description: "Use personas to analyse users' needs and challenges." },
        { title: "Tasks", description: "Map the main tasks and run a heuristic evaluation to find issues." },
        { title: "Competitors", description: "Compare similar sites' strengths, weaknesses and key features." }
      ]},
      { phase: "Redesign Phase", items: [
        { title: "Information Architecture", description: "Audit the current IA, test it, and design the new one." },
        { title: "Wireframes", description: "Sketch the structure, navigation and key interactions." },
        { title: "Design System", description: "Design patterns and components ensure consistency in branding and user interface." },
        { title: "High Fidelity", description: "Final desktop and mobile UI, with the interactions prototyped." }
      ]}
    ],
    benchmarking: {
      title: "Benchmarking",
      subtitle: "Competitive Analysis",
      description: "We analyzed cultural and archive-based platforms to identify common patterns in film discovery, event exploration, and ticket booking.",
      competitors: [
        { name: "TATE", strengths: ["Filterable events with multiple navigation routes.", "Clear visual hierarchy and strong event highlighting.", "Suggested content supports continued exploration."], weaknesses: ["Booking redirects to another site.", "Some flows require many clicks.", "Menu overlay can feel repetitive on mobile."] },
        { name: "Getty", strengths: ["Clean content presentation.", "Clear step-by-step ticket purchase process.", "Strong digital archive and educational resources."], weaknesses: ["Inconsistent navigation styles across pages.", "Fragmented journeys for tickets and planning.", "No clear back button in some flows."] },
        { name: "Cineteca Bologna", strengths: ["Color-coded categories support navigation.", "Flexible film search by title or director.", "Clear ticket interface with seat selection."], weaknesses: ["No multilingual options.", "Content organization can feel fragmented.", "Some functions are redundant or unclear."] }
      ],
      taskMatrix: [
        { task: "View Film Details", cineteca: "2 pages / 1 click", tate: "5 pages / 4 clicks", getty: "5 pages / 3 clicks", bologna: "6 pages / 5 clicks" },
        { task: "Explore Events", cineteca: "3 pages / 2 clicks", tate: "3 pages / 10 clicks", getty: "12 pages / 11 clicks", bologna: "6 pages / 8 clicks" },
        { task: "Book Tickets", cineteca: "4 pages / 7 clicks", tate: "10 pages / 11 clicks", getty: "9 pages / 12 clicks", bologna: "7 pages / 11 clicks" }
      ],
      findings: [
        "Event filtering and clear categories were common strengths.",
        "Booking broke down when users were redirected or pushed through long flows.",
        "Search, filters, suggestions and clear CTAs carried over."
      ]
    },
    ideation: {
      question: "How can we restructure Cineteca Milano into a clearer, more usable experience for discovering films, exploring events, and booking tickets?",
      heroFlow: "https://github.com/Lumystik/PortfolioLucia/blob/480139cc265caba04a43d21ff472ecb4824be7ea/images/ia.png?raw=true",
      heroFlowCaption: "Redesigned IA and core user flows: discovering films, exploring events, and booking tickets.",
      wireframes: [
        { image: "https://github.com/Lumystik/PortfolioLucia/blob/4823c9e1d3a9abfd4b02520efa9105a9551424c8/images/image.png?raw=true", caption: "Discover: Home Page" },
        { image: "https://github.com/Lumystik/PortfolioLucia/blob/4823c9e1d3a9abfd4b02520efa9105a9551424c8/images/image%20(2).png?raw=true", caption: "Explore: All Films" },
        { image: "https://github.com/Lumystik/PortfolioLucia/blob/4823c9e1d3a9abfd4b02520efa9105a9551424c8/images/image%20(1).png?raw=true", caption: "Book: Ticket Flow" }
      ]
    },
    targetUsers2: {
      persona: {
        name: "Marco",
        role: "Painter",
        age: "27 years old",
        archetype: "The Enthusiast",
        bio: "Marco draws on sci-fi worlds for his artwork and on documentaries for his curiosity. He wants to bridge art and cinema.",
        image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=800&q=80",
        personality: [
          { left: "Introvert", right: "Extrovert", value: 40 },
          { left: "Analytical", right: "Creative", value: 90 },
          { left: "Passive", right: "Active", value: 60 },
        ],
        empathyMap: { say: "I need more content that combines art and film.", think: "Will this film spark my creativity?", does: "Notes ideas after watching; shares insights with art communities.", feel: "Frustrated by cluttered interfaces and limited content." },
        interests: ["Sci-fi films", "Documentaries", "Art galleries", "Concept art"],
        goals: ["Host a sci-fi inspired exhibition", "Collaborate with filmmakers"],
        painPoints: ["Hard to navigate huge archives", "Too many clicks to book tickets"]
      }
    },
    howMightWe: [
      "simplify the ticket booking process to reduce clicks and user frustration?",
      "make the film archive and current events easy to discover?",
      "modernize the brand while honouring Cineteca Milano's history?"
    ],
    branding2: {
      sectionLabel: "Design System",
      title: "Building the Brand",
      intro: "Warm earthy tones, restrained typography, and refined iconography were chosen to reflect the institution’s cultural and historical significance. ",
      rebranding: { title: "Rebranding", description: "From Bold to Timeless: The redesign moves away from a bold and playful identity to one that is timeless, mature, and elegant." },
      colorPalette: { title: "Color Palette", description: "Warm tones and a clean visual language resonate with the institution’s cultural significance.", colors: ["#B65929", "#762C06", "#2A1002", "#6F5548", "#A4948C", "#CDC5C0", "#F5F5F7"] },
      typography: [
        { name: "New Spirit", role: "Display Typeface", sample: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ?!”:;.,$#%&@*()", description: "Used for headings and key moments, New Spirit adds a timeless, cultural tone." },
        { name: "Satoshi", role: "Body Typeface", sample: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ?!”:;.,$#%&@*()", description: "For body copy and UI labels: understated curves that keep the interface readable." }
      ],
      iconSet: { title: "Icon Set", description: "Rounded edges give a soft, welcoming feel that fits the brand while staying legible.", image: "https://github.com/Lumystik/PortfolioLucia/blob/90447a2f7ee111e8353ee9c4b73e1a751b76556a/images/logo_set.png?raw=true" },
      logo: { title: "Logo Design", description: "The new logo introduces a distinctive symbol that is abstract yet clear, suggesting an archive.", image: "https://github.com/Lumystik/PortfolioLucia/blob/6217c5f1edc51584a17ffed9f0a84e2d957e8d24/images/logo_cineteca.png?raw=true" }
    },
    keyFunctions: {
      description: "The redesigned platform focuses on three core tasks: Viewing Film Details, Exploring Events, and Booking Tickets across both Web and Mobile.",
      functions: [
        { title: "CENTRALIZED FILM DISCOVERY", description: "A newly added 'All Films' page categorizes content into 'In Theaters' and 'Our Archives'.", image: "https://github.com/Lumystik/PortfolioLucia/blob/985c14161b727e75b350483da732b98d222fb4db/images/keyfunction_filmpage.png?raw=true" },
        { title: "STREAMLINED EVENT EXPLORATION", description: "Events are categorized using a sticky filter bar. ", image: "https://github.com/Lumystik/PortfolioLucia/blob/44bc54f167d5ef916b175ef981126accbc704003/images/keyfunction__events.png?raw=true" },
        { title: "FRICTIONLESS TICKET BOOKING", description: "A step-by-step flow with a clean 'Select Date and Cinema' section. ", image: "https://github.com/Lumystik/PortfolioLucia/blob/b64c5d8fa1db8781e593ab48479a5bda00e94823/images/keyfunction_tickets.png?raw=true" }
      ]
    },
    niceToHaves: {
      title: "NICE TO HAVES",
      description: "These features were not fully developed in the prototype, but could further improve personalization and discovery.",
      items: [
        { title: "PERSONALIZED RECOMMENDATIONS", description: "Suggest films and events based on previous browsing, saved interests, or favorite genres." },
        { title: "SCREENING REMINDERS", description: "Allow users to save screenings and receive reminders before tickets sell out or events begin." },
        { title: "MULTILINGUAL SUPPORT", description: "Improve accessibility for international visitors by offering clearer language switching across the site." }
      ]
    },
    bannerImage: "https://github.com/Lumystik/PortfolioLucia/blob/11d3fa9ee9136bb0c7e859de3eadc6867282e25b/images/finalinterface_films.png?raw=true",
    finalPrototype: { link: "https://www.figma.com/design/MWvYkF7ybuKjE7SPnGi8po/Assignment?node-id=689-5581&p=f&t=u3MsALKiA01A94Ii-0" },
    takeaways: "Ergonomic principles turned a cluttered, confusing site into a usable, accessible one: lower cognitive load, a shorter booking flow and a responsive layout.",
    nextProject: { title: "SEEDTAG", link: "/project/seedtag" }
  },

  "seedtag": {
    id: "seedtag",
    title: "Seedtag Interactive Ads",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/875f29a845d8d4c9b924b22af2bd821846e5eeae/images/hero_seedtag.png?raw=true",
    overview: "At Seedtag, I designed interactive rich media campaigns for multiple global brands across automotive, food, beverage, and lifestyle sectors, combining visual design, animation, and digital storytelling.",
    scope: "Ad Tech (HTML5/JS)",
    role: "Digital Designer / Frontend Dev (AI Tools)",
    timeline: "150+ Campaigns",
    responsibilities: [
      { title: "Creative Development", desc: "Designing interactive, high-impact ad formats (rich media) that are tailored to the context of the content, moving beyond static ads.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/car2.gif?raw=true" },
      { title: "AI Integration", desc: "Modifying and enhancing creatives utilizing proprietary Neuro-Contextual AI ('Liz') to optimize, rather than replace, human design.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/car3.gif?raw=true" },
      { title: "Animation & Interactivity", desc: "Adding captivating animations to boost user attention and engagement, turning assets into interactive experiences.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/car4.gif?raw=true" },
      { title: "Collaboration", desc: "Working with sales teams and CSMs to align creatives with client objectives and campaign strategies.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" },
      { title: "Quality Assurance", desc: "Ensuring high-quality visual standards across all digital assets produced for global publishers.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/starbucks5.gif?raw=true" }
    ],
    takeaways: "Working with global brands taught me adaptability and a strong feel for attention: what makes people stop scrolling.",
    nextProject: { title: "AGENTIC SOC", link: "/project/soc" }
  },

  "pixela": {
    id: "pixela",
    title: "Pixela",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/pixela.png?raw=true",
    overview: "Pixela is an immersive first-person survival game where you play as an AI named Pixela, who is an unexpected anomaly in a scientific project designed to decode the minds of history's greatest artists. As Pixela, your primary objective is to escape from the scientists who have captured you, using your unique abilities to travel through the worlds of Dalí, Van Gogh and Escher.",
    scope: "Unity3D / C# Videogame Demo",
    role: "Game Designer & Developer (AI Integration)",
    timeline: "150 hours",
    keyFunctions: {
      description: "GAME MECHANICS: Travel through the minds of history's greatest artists, each with unique challenges and environments.",
      functions: [
        { title: "VINCENT VAN GOGH", description: "Find the exit in Van Gogh's bedroom to reach the portal while he chases you, threatening your ear.", image: "https://images.unsplash.com/photo-1580136608260-4eb11f4b24fe?w=800&q=80" },
        { title: "SALVADOR DALÍ", description: "Correctly navigate through the maze to find the portal and try to find an object from Dalí's paintings to escape.", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80" },
        { title: "M. C. ESCHER", description: "Find the portal along a path of altered reality, with stairs on walls and ceilings and villains on your heels.", image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80" }
      ]
    },
    takeaways: "Integrating AI into game mechanics opened up new possibilities for dynamic art generation, creating a unique experience for every player.",
    nextProject: { title: "MUSE*ON", link: "/project/museon" }
  },

  "soc": {
    id: "soc",
    title: "Agentic SOC",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/Screenshot%202026-10-12%20at%2016.39.17.png?raw=true",
    overview: "I'm designing the end-to-end UX and the design system for AmagisTech's Agentic SOC, developed with Google Cloud Security: a full operations console for analysts and a lightweight browser extension for CISOs, where people and AI agents work the same incident queue side by side.",
    scope: "Cybersecurity Design System, CISO Interface & Conversational Agent",
    role: "UX/UI Designer (Design System, CISO Interface, Prototyping, Handoff)",
    timeline: "Ongoing",
    cisoInterface: {
      label: "CISO & Executive Interface",
      title: "The big picture, on request",
      description: "I designed a dedicated interface for CISOs and executives, who need the overall picture rather than analyst detail.",
      image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_ciso_interface.jpg?raw=true",
      features: [
        { title: "Quarterly milestones", description: "Losses avoided, analyst hours reclaimed, mean time to contain and the share of alerts handled without a human." },
        { title: "Suggested questions", description: "Recent, frequent and recommended questions to start from instead of a blank page." },
        { title: "One-tap reports", description: "Quick reports such as MTTR, weekly ROI and threat status." },
        { title: "Ask and it's built", description: "Executives ask for any report in plain language and the agent builds it." },
        { title: "Autonomy always visible", description: "A status line always shows the agents' current autonomy level." }
      ],
      note: "Figures shown are illustrative."
    },
    conversationalAgent: {
      label: "Conversational Agent",
      title: "A persistent workspace, not a chat log",
      description: "As a team, we designed the agent around a persistent workspace, so context, steps and reasoning stay visible while analyst and agent work together.",
      panel: {
        src: "images/soc-agent-panel.jpg",
        alt: "The agent panel answering why a host was isolated: two numbered steps, then a card with the case, verdict, confidence, reasons and runner-up, and a Challenge verdict button.",
        pins: [
          { n: 1, label: "Knows where you are", text: "Answers start from the page you asked on, here Cases.", x: 79, y: 7.9 },
          { n: 2, label: "Every step on show", text: "What the agent searched and picked, numbered and expandable.", x: 21, y: 16.3 },
          { n: 3, label: "Reasons, not just answers", text: "Verdict, confidence, why, and the runner-up it ruled out.", x: 64, y: 31.5 },
          { n: 4, label: "The analyst decides", text: "Challenge the verdict, or follow up in one tap.", x: 35.5, y: 67.1 }
        ]
      },
      image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_agent_workspace.png?raw=true",
      features: [
        { title: "Session state rail", description: "Keeps the active goal, target host and timeframe in view." },
        { title: "Conversation feed", description: "Every tool call the agent makes is shown as it happens." },
        { title: "Visual canvas", description: "Network topology and other diagrams, tied to the conversation." },
        { title: "Ghost layer", description: "What the agent assumed, for the analyst to check." }
      ]
    },
    system: {
      title: "Built for dense, high-trust work",
      intro: "One dark token set and component library behind both the analyst console and the CISO extension.",
      surfaces: [{ name: "Ground", hex: "#0c0c11" }, { name: "Surface", hex: "#13121a" }, { name: "Tile", hex: "#191821" }, { name: "Raised", hex: "#1b1f30" }],
      status: [{ name: "Critical", hex: "#ff3d71" }, { name: "High", hex: "#ec835a" }, { name: "Attention", hex: "#f2b23f" }, { name: "OK", hex: "#4ff5dc" }, { name: "Accent", hex: "#a48cf2" }],
      fonts: [{ name: "Archivo", use: "Titles", css: "'Archivo', sans-serif" }, { name: "Geist", use: "Interface", css: "'Geist', sans-serif" }, { name: "JetBrains Mono", use: "IDs, labels, numbers", css: "'JetBrains Mono', ui-monospace, monospace" }],
      scale: [11, 12, 13, 14, 16, 20, 24, 32],
      spacing: [4, 8, 12, 16, 24, 32],
      motion: "160 · 280 · 420 ms"
    },
    disclosure: "Developed during my internship at AmagisTech Italia. Figures and case data are illustrative; internal product details are omitted under my confidentiality agreement.",
    contribution: [
      { title: "Design System", description: "The design system, from tokens to page templates, plus clean handoff files for engineering." },
      { title: "CISO Interface", description: "A dedicated CISO interface with milestones, suggested questions and on-demand reports." },
      { title: "Research & Prototyping", description: "Ran card sorting with CISOs and analysts, then built interactive Figma prototypes." }
    ],
    team: "AmagisTech. Andrea Curcio (senior designer), Antonio Cervadoro (developer)",
    problem: "Security tools don't talk to each other, so skilled analysts lose their day to manual work.",
    problemIntro: "Managed security providers watch over other companies' environments. Their analysts jump between separate tools, each with its own login and its own way of working.",
    problems: [
      { n: "01", title: "Scattered tools", text: "Endpoint protection, threat intelligence, security information and ticketing all live apart." },
      { n: "02", title: "Manual, repetitive work", text: "Analysts copy data between tools and repeat the same onboarding and triage steps by hand." },
      { n: "03", title: "It doesn't scale", text: "Every new customer adds more of the same work for the same analysts." },
      { n: "04", title: "AI that asks for trust", text: "In security, “trust me” isn't enough. Analysts need to see what the AI does while it does it." },
      { n: "05", title: "The CISO is left out", text: "SOC tools are built for analysts. CISOs need the risk removed and the value delivered, without analyst detail." }
    ],
    roleLogin: { src: "videos/soc-roles.mp4", poster: "videos/soc-roles-poster.jpg", caption: "One entry, two ways in. The CISO lands in a browser extension with reports; the analyst lands in the full operations console." },
    // First workshop, from the transcript: translated from Italian and shortened. Roles only, no names or companies.
    feedback1: [
      { who: "CISO", quote: "Many vendors sell me people who watch tickets. I don't like that at all.", change: "Agents take the repetitive triage; people make the calls." },
      { who: "Head of security operations", quote: "Next to that 94% confidence, give me an arrow to see what it's based on.", change: "Every agent decision shows the evidence behind it." },
      { who: "CISO", quote: "I don't open consoles. I want a brief of what the agent did overnight.", change: "A separate CISO way in: a browser extension and a morning brief." },
      { who: "Security leader", quote: "Dashboards for executives never worked. Build it for the people who work in it.", change: "The console was designed for analysts first." },
      { who: "CISO", quote: "If it makes the slides for the board, then it gets interesting.", change: "One-click reports as PDF or slides." },
      { who: "CISO", quote: "Show the incidents we avoided and what we spent. That story works with the board.", change: "Impact this quarter: losses avoided and hours reclaimed." }
    ],
    // Second workshop, paraphrased and translated from the session notes. No names or companies, roles only.
    feedback: [
      { area: "Reports in the CISO plugin", who: "Security leader", quote: "There's no single report that fits everyone, or every quarter. Let me save my own structure, not a static deck.", change: "Reports start by asking who they are for." },
      { area: "Reports in the CISO plugin", who: "Security analyst", quote: "Let me filter by asset type or site, and right-click a widget to send it to the prompt.", change: "Report filters and a right-click menu on every widget." },
      { area: "Reports in the CISO plugin", who: "Security analyst", quote: "I shouldn't need the chatbot to fix one word. Let me edit the text by hand.", change: "Widgets and report text are editable in place." },
      { area: "Agents and the analyst console", who: "Security leader", quote: "An expired token once wiped a staging environment. No agent should hold every permission.", change: "A pool of narrow agents, each with per-action guardrails." },
      { area: "Agents and the analyst console", who: "Security leader", quote: "Treat it like a new antivirus: log only first, then let it block.", change: "Autonomy grows per asset group, starting from logs only." },
      { area: "Agents and the analyst console", who: "Security analyst", quote: "When I log in, I want my open cases first.", change: "Open cases became the analyst's default home." }
    ],
    goal: "Automate repetitive triage and reporting across tools, keeping every AI action visible.",
    question: "How might we take the repetitive work off analysts without asking them to trust a black box?",
    solution: "An AI layer across the tools takes on the repetitive work: specialist agents handle each request, and analysts keep the judgment calls.",
    // Workshop participants, anonymised: names changed, no employer or organisation named.
    personas: [
      {
        name: "Davide",
        role: "Security Operations Manager, retail",
        techLiterate: "High",
        quote: "If your detection happens after the user reports the issue, it's not detection. It's confirmation.",
        bio: "His perspective puts detection ahead of user-reported incidents, alongside an interest in how retail fraud is evolving.",
        needs: [
          "Spot threats such as brand impersonation and phishing while they happen in the customer's session, not days later.",
          "Extend a Zero Trust mindset to customer sessions.",
          "Correlate attack infrastructure, attacker activity and exposed customers into one coherent, real-time picture."
        ],
        frustrations: [
          "Detection that only happens after a customer reports an issue.",
          "How quickly attackers can spin up highly convincing, polished scam sites.",
          "Loyalty programs and gift cards increasingly being targeted."
        ],
        traits: ["Pragmatic and hands-on", "Protective (the guardian)"],
        short: "SecOps Manager",
        pronoun: "he",
        about: "Davide runs security operations at a retailer hit by scam sites and gift card fraud. He's tired of hearing about attacks from shoppers first.",
        wants: [
          { lead: "Catch attacks mid-session", text: "Spot brand impersonation and phishing while the customer is still on the site, not days later." },
          { lead: "One connected picture", text: "See attacker activity, threat intel and exposed customer accounts together, instead of switching between tools." },
          { lead: "Transparent AI help", text: "Let AI handle the repetitive triage, as long as every step and tool call stays visible to his team." }
        ],
        tools: ["Threat intelligence & defense", "API security platforms", "Enterprise SOC tools"]
      },
      {
        name: "Stefano",
        role: "Head of ICT Security",
        techLiterate: "High",
        quote: "AI agents are the real challenge ahead: great opportunities, but also great risks.",
        bio: "He sees AI agents as the next big challenge, bringing both significant opportunities and significant risks.",
        needs: [
          "A wizard to build, format and narrate the data step by step.",
          "A pool of narrow agents (one only triggers EDR, one only runs antivirus), each with strict permissions to limit the blast radius.",
          "Tools that map directly to regulatory frameworks such as NIS2 and ISO 27001 and support business continuity and disaster recovery plans."
        ],
        frustrations: [
          "Tools that put speed ahead of safety limits: the blast radius of the 1% of times an AI goes rogue.",
          "Vendors who assume a single reporting template or automated workflow works for every company.",
          "Recovery plans that do not match real disruption."
        ],
        traits: ["The pragmatic skeptic (highly risk-aware)", "Methodical", "Strategic"],
        short: "Head of ICT Security",
        pronoun: "he",
        about: "Stefano heads ICT security and answers for every risk the company takes. He sees AI agents as the next big challenge, and he's wary of tools that put speed ahead of safety.",
        wants: [
          { lead: "A small blast radius", text: "Narrow agents with strict permissions, so one going wrong can't do much damage." },
          { lead: "Frameworks built in", text: "Labels and reports that map to NIS2 and ISO 27001, and support continuity and recovery plans." },
          { lead: "Room to fit the company", text: "A step-by-step way to build and narrate the data, not one template for everyone." }
        ],
        tools: ["Vulnerability management", "SIEM & data analytics", "Enterprise networking", "Cloud infrastructure", "Identity & access management", "Python and Excel"]
      },
      {
        name: "Elena",
        role: "CISO, retail",
        age: "30",
        techLiterate: "High",
        quote: "There's a time for strict rules and a time for an attacker's mindset, but doing it all well also takes creativity, grace and a lot of talking.",
        bio: "A former ethical hacker turned tech leader, more interested in people than systems. She leads with empathy and open communication.",
        needs: [
          "Patch and vulnerability management data in reports.",
          "Reports customised by audience, with text and widgets she can edit directly.",
          "Scheduled, automated reports.",
          "An agent that says explicitly which information is missing.",
          "Post-incident lessons learned in the case view.",
          "Incident classification aligned with industry standards."
        ],
        frustrations: [
          "A tool or service that stops an analysis because data is missing.",
          "No granular filtering, such as filtering a report by company site or asset type."
        ],
        traits: ["Deeply curious (the why seeker)", "Straight-shooting and proactive", "Assertive"],
        short: "CISO",
        pronoun: "she",
        about: "Elena is a CISO in retail and a former ethical hacker who cares more about people than systems. She leads with empathy, and loses patience with tools that stop because data is missing.",
        wants: [
          { lead: "Reports for each audience", text: "Text and widgets she can edit directly, with filters by site or asset type." },
          { lead: "No dead ends", text: "An agent that says which information is missing, instead of stopping the analysis." },
          { lead: "Lessons that stick", text: "Post-incident lessons in the case view, and reports that run on a schedule." }
        ],
        tools: ["AI ethics", "Human-centric work environments", "MSSPs"]
      }
    ],
    audiences: [
      { title: "Analysts", description: "Decide what happens to each case: close it, escalate it, or approve the agent's action." },
      { title: "CISOs", description: "Decide what the board hears, and how far the agents may act alone." }
    ],
    testing: {
      title: "First Iteration: User Testing",
      description: "It started with card sorting: before seeing any screen, security leaders chose the building blocks they rely on.",
      deck: {
        caption: "Try it: the 16 cards every participant saw, drawn with sample data. Swipe, click or use the arrow keys.",
        cards: [
          { name: "Why the Agent Decided", src: "images/deck/deck-02.jpg" },
          { name: "Riskiest Misconfigured Assets", src: "images/deck/deck-01.jpg" },
          { name: "Undo Agent Actions", src: "images/deck/deck-14.jpg" },
          { name: "What This File Is", src: "images/deck/deck-16.jpg" },
          { name: "Shared Root Cause", src: "images/deck/deck-03.jpg" },
          { name: "Alert Verdict Breakdown", src: "images/deck/deck-04.jpg" },
          { name: "What You Achieved", src: "images/deck/deck-15.jpg" },
          { name: "CVEs to Patch First", src: "images/deck/deck-05.jpg" },
          { name: "Most Targeted Machines", src: "images/deck/deck-10.jpg" },
          { name: "Who and What Is Involved", src: "images/deck/deck-08.jpg" },
          { name: "Which Model Does the Work", src: "images/deck/deck-13.jpg" },
          { name: "All Exposure Findings", src: "images/deck/deck-06.jpg" },
          { name: "How Fast We Resolve", src: "images/deck/deck-12.jpg" },
          { name: "Overall Risk Score", src: "images/deck/deck-07.jpg" },
          { name: "Exposures Opened vs Fixed", src: "images/deck/deck-11.jpg" },
          { name: "From Events to Actions", src: "images/deck/deck-09.jpg" }
        ]
      },
      findings: [
          { title: "Nothing was thrown out", text: "No card was dismissed outright. The work wasn't cutting features, it was organising them by role." },
          { title: "Trust ranked near the top", text: "Why the Agent Decided was one of the cards kept most often. Seeing the AI's reasoning was a must." },
          { title: "Wanted by all, placed by none", text: "Riskiest Misconfigured Assets was kept by everyone, yet people placed it all over the console. Undo Agent Actions always went to Agents / Actions." }
      ],
      steps: [
        { title: "Card sorting", text: "Security leaders and CISOs sorted a deck of 51 SOC components." },
        { title: "Analysis", text: "We mapped who each component is for: CISOs, analysts, or both." },
        { title: "Build and swap", text: "Each got a console built from their own picks, then tried someone else's." }
      ]
    },
    processMap: [
      { phase: "Research", steps: ["Webinar 1 co-design", "Full SOC component map", "Vendor analysis", "Card sorting & CISO questionnaire (14 executive cybersecurity chiefs, CTF session)"] },
      { phase: "Define", steps: ["Analysis of card sorting & questionnaire data", "Component placement agreement (CISO & Analyst)", "Webinar 2: CISO and Analyst screens"] },
      { phase: "Develop", steps: ["Atomic design system (tokens, atoms, molecules, organisms)", "CISO interface & conversational agent", "UX/UI project scope document with the developer team", "Developer handoff"] }
    ],
    workspace: {
      intro: "Built from five reusable parts, a navigation rail, page header, filter bar, data table and live agent panel, so analysts never have to leave the screen.",
      src: "images/soc-workspace.jpg",
      alt: "The Cases view in action: the alert queue on the left, the agent's approval steps on the right",
      pins: [
        { n: 1, label: "Navigation rail", x: 3.4, y: 25 },
        { n: 2, label: "Page header", x: 39.5, y: 4 },
        { n: 3, label: "Filter bar", x: 60, y: 17.5 },
        { n: 4, label: "Data table", x: 16, y: 23.2 },
        { n: 5, label: "Agent panel", x: 78.5, y: 3.6 }
      ],
      values: [
        { title: "Centralized tools", lead: "One login, every source.", text: "Instead of jumping between EDR, SIEM, threat feeds and ticketing, analysts pull context and act from a single queue." },
        { title: "No black box for analysts", lead: "Every AI step stays visible.", text: "As the agent works an alert, analysts see which tool it called, what it found and why it proposed a decision, as it happens." }
      ]
    },
    keyFunctions: {
      description: "The workspace is built from a small set of reusable parts: a navigation rail, page header, filter bar, data table and an agent panel.",
      functions: [
        { title: "CENTRALIZED TOOLS", description: "One workspace brings the separate security tools together, so analysts no longer log in to and switch between each one.", visual: "chip" },
        { title: "NO BLACK BOX FOR ANALYSTS", description: "Every action the AI takes is visible as it happens: which tool it called, what it found, and what decision it made.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_no_black_box.png?raw=true" }
      ]
    },
    sitemap: { src: "images/soc-sitemap.png", zoomWidth: 1124, caption: "The analyst console: Home, five sections, and the links that cross between them." },
    productMoment: { title: "One case, two people", intro: "The analyst needs to close cases fast and see why the agent decided. The CISO needs a board-ready answer without opening the console." },
    finalVideo: { src: "videos/soc-final.mp4", poster: "videos/soc-final-poster.jpg", caption: "The workspace end to end: an analyst opens a case and its activity, the CISO asks for a report and the agent builds it, then the policies behind the agents." },
    takeaways: "In a dark analyst tool, structure, hierarchy and a restrained palette replace shadows and decoration. Writing the system as tokens, atoms and regions sped up handoff, and the CISO view showed one system can serve very different users.",
    // Lucia's own words; only lightly edited for flow. Keep her phrasing when changing this.
    reflection: [
      "This was a very enriching experience: seeing the project from end to end, from the vendor analysis to discussing with the team how the backend would connect to the interface.",
      "Interviewing people, detecting patterns, embracing uncertainty and still finding the missing piece was one of the most rewarding experiences I've had. I'm deeply thankful for it.",
      "I am very passionate about how far UX and UI can go in solving the mystery behind the lack of trust towards the black box: how AI agents work underneath the surface.",
      "We saw that a one-size-fits-all model is only one foundation out of the many that make up a product. It matters for one section, but it leaves the other aspects out.",
      "Stretched across a whole product, one size fits all becomes one size fits no one."
    ],
    nextProject: { title: "PIXELA", link: "/project/pixela" }
  }
};

// Component styling mapped exactly to seamless black/white requirements
const problemFolderCss = `
.pf-card { position: relative; display: block; width: 100%; max-width: 380px; height: 280px; margin: 0 auto; cursor: pointer; }
.pf-toggle { position: absolute; opacity: 0; pointer-events: none; }
.pf-hint { position: absolute; top: 0; right: 0; color: #000; font: 600 12px/1 Inter, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; transition: opacity 0.3s; }
.pf-toggle:checked ~ .pf-hint { opacity: 0; }
.pf-container { position: absolute; inset: 28px 0 0 0; }
.pf-back { position: absolute; inset: 0; border-radius: 14px; background: #fff; border: 1px solid #000; }
.pf-file { position: absolute; left: 10%; right: 10%; bottom: 16%; height: 130px; display: flex; flex-direction: column; justify-content: space-between; padding: 14px; border-radius: 10px; border: 1px solid #000; background: #fff; color: #000; transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
.pf-file-text { font: 600 14px/1.2 Inter, sans-serif; }
.pf-file-tag { font: 500 11px/1 "JetBrains Mono", monospace; color: #000; letter-spacing: 0.06em; text-transform: uppercase; }
.pf-file-1 { z-index: 1; }
.pf-file-2 { z-index: 2; }
.pf-file-3 { z-index: 3; }
.pf-file-4 { z-index: 4; }
.pf-toggle:checked ~ .pf-container .pf-file-1 { transform: translateY(-70px) rotate(-4deg); }
.pf-toggle:checked ~ .pf-container .pf-file-2 { transform: translateY(-110px) rotate(2deg); }
.pf-toggle:checked ~ .pf-container .pf-file-3 { transform: translateY(-150px) rotate(-2deg); }
.pf-toggle:checked ~ .pf-container .pf-file-4 { transform: translateY(-190px) rotate(3deg); }
.pf-front { position: absolute; left: 0; right: 0; bottom: 0; height: 62%; z-index: 10; border-radius: 14px; background: #fff; border: 1px solid #000; padding: 18px; display: flex; flex-direction: column; justify-content: space-between; transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
.pf-toggle:checked ~ .pf-container .pf-front { transform: translateY(38%); }
.pf-counter { display: flex; align-items: center; gap: 8px; color: #000; font: 600 11px/1 "JetBrains Mono", monospace; letter-spacing: 0.1em; }
.pf-dot { width: 7px; height: 7px; border-radius: 9999px; background: #000; }
.pf-label { color: #000; font: 700 18px/1.2 Inter, sans-serif; }
`;

function ProblemFolder({ tools }: { tools: string[] }) {
  return (
    <>
      <style>{problemFolderCss}</style>
      <label className="pf-card">
        <input type="checkbox" className="pf-toggle" />
        <div className="pf-hint">Click to open</div>
        <div className="pf-container">
          <div className="pf-back" />
          {tools.slice(0, 4).map((tool, i) => (
            <div key={tool} className={`pf-file pf-file-${i + 1}`}>
              <span className="pf-file-text">{tool}</span>
              <span className="pf-file-tag">Tool {String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
          <div className="pf-front">
            <div className="pf-counter">
              <span className="pf-dot" />
              <span>TOOLS</span>
              <span>{String(Math.min(tools.length, 4)).padStart(2, "0")}</span>
            </div>
            <div className="pf-label">Too many tools, one analyst</div>
          </div>
        </div>
      </label>
    </>
  );
}

const stakeholderTerminalCss = `
.st-container { width: 100%; max-width: 440px; height: 232px; margin: 0 auto; }
.st-toolbar { display: flex; height: 30px; align-items: center; padding: 0 8px; box-sizing: border-box; border-top-left-radius: 5px; border-top-right-radius: 5px; background: #fff; border: 1px solid #000; border-bottom: none; justify-content: space-between; }
.st-butt { display: flex; align-items: center; }
.st-btn { display: flex; justify-content: center; align-items: center; padding: 0; margin-right: 5px; font-size: 8px; height: 12px; width: 12px; box-sizing: border-box; border: 1px solid #000; border-radius: 100%; background: #fff; }
.st-btn:hover { cursor: pointer; }
.st-btn:focus { outline: none; }
.st-user { color: #000; margin-left: 6px; font-size: 14px; line-height: 15px; font-family: "JetBrains Mono", ui-monospace, monospace; }
.st-add-tab { border: 1px solid #000; color: #000; padding: 0 6px; border-radius: 4px 4px 0 0; border-bottom: none; cursor: pointer; font-family: ui-monospace, monospace; }
.st-body { background: #fff; border: 1px solid #000; height: calc(100% - 30px); padding: 10px 12px; margin-top: -1px; font-size: 13px; line-height: 1.7; border-bottom-left-radius: 5px; border-bottom-right-radius: 5px; font-family: "JetBrains Mono", ui-monospace, monospace; color: #000; }
.st-prompt { display: flex; align-items: center; flex-wrap: wrap; }
.st-prompt span { margin-left: 4px; }
.st-prompt span:first-child { margin-left: 0; }
.st-user-name { color: #000; }
.st-location { color: #000; }
.st-bling { color: #000; }
.st-out { color: #000; padding-left: 14px; }
.st-missing { color: #000; font-weight: bold; }
.st-cursor { display: block; height: 14px; width: 6px; margin-left: 10px; background: #000; animation: st-curbl 1200ms linear infinite; }
@keyframes st-curbl { 0% { opacity: 1; } 49% { opacity: 1; } 50% { opacity: 0; } 99% { opacity: 0; } 100% { opacity: 1; } }
`;

function StakeholderTerminal() {
  return (
    <>
      <style>{stakeholderTerminalCss}</style>
      <div className="st-container" aria-label="Terminal: the SOC only supports the analyst">
        <div className="st-toolbar">
          <div className="st-butt">
            <button type="button" className="st-btn st-btn--exit" aria-hidden="true" tabIndex={-1} />
            <button type="button" className="st-btn" aria-hidden="true" tabIndex={-1} />
            <button type="button" className="st-btn" aria-hidden="true" tabIndex={-1} />
          </div>
          <p className="st-user">analyst@soc: ~</p>
          <div className="st-add-tab">+</div>
        </div>
        <div className="st-body">
          <div className="st-prompt">
            <span className="st-user-name">analyst@soc:</span>
            <span className="st-location">~</span>
            <span className="st-bling">$ stakeholders --supported</span>
          </div>
          <div className="st-out">→ analyst</div>
          <div className="st-prompt">
            <span className="st-user-name">analyst@soc:</span>
            <span className="st-location">~</span>
            <span className="st-bling">$ stakeholders --missing</span>
          </div>
          <div className="st-out st-missing">→ ciso, executives</div>
          <div className="st-prompt">
            <span className="st-user-name">ciso@soc:</span>
            <span className="st-location">~</span>
            <span className="st-bling">$ show risk overview</span>
          </div>
          <div className="st-out st-missing">→ view not available</div>
          <div className="st-prompt">
            <span className="st-user-name">ciso@soc:</span>
            <span className="st-location">~</span>
            <span className="st-bling">$</span>
            <span className="st-cursor" />
          </div>
        </div>
      </div>
    </>
  );
}

const centralizedChipCss = `
.cc-main-container { display: flex; justify-content: center; align-items: center; height: 100%; width: 100%; }
.cc-loader { width: 100%; height: 100%; }
.cc-loader svg { display: block; width: 100%; height: 100%; }
.cc-trace-bg { stroke: #000; stroke-width: 1.8; fill: none; }
.cc-trace-flow { stroke-width: 1.8; stroke: #000; fill: none; stroke-dasharray: 40 400; stroke-dashoffset: 438; animation: cc-flow 3s cubic-bezier(0.5, 0, 0.9, 1) infinite; }
.cc-chip-text { font-weight: bold; letter-spacing: 1px; fill: #000; }
.cc-chip-pin { stroke: #000; stroke-width: 0.5; fill: #fff; }
.cc-dot { fill: #000; }
@keyframes cc-flow { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .cc-trace-flow { animation: none; stroke-dasharray: none; } }
`;

function CentralizedChip() {
  return (
    <>
      <style>{centralizedChipCss}</style>
      <div className="cc-main-container">
        <div className="cc-loader">
          <svg viewBox="280 -110 300 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Separate security tools connecting into one centralised workspace">
            <g transform="rotate(90 400 250)">
              <g>
                <path d="M100 100 H200 V210 H326" className="cc-trace-bg" />
                <path d="M100 100 H200 V210 H326" className="cc-trace-flow" />
                <path d="M80 180 H180 V230 H326" className="cc-trace-bg" />
                <path d="M80 180 H180 V230 H326" className="cc-trace-flow" />
                <path d="M60 260 H150 V250 H326" className="cc-trace-bg" />
                <path d="M60 260 H150 V250 H326" className="cc-trace-flow" />
                <path d="M100 350 H200 V270 H326" className="cc-trace-bg" />
                <path d="M100 350 H200 V270 H326" className="cc-trace-flow" />
                <path d="M700 90 H560 V210 H474" className="cc-trace-bg" />
                <path d="M700 90 H560 V210 H474" className="cc-trace-flow" />
                <path d="M740 160 H580 V230 H474" className="cc-trace-bg" />
                <path d="M740 160 H580 V230 H474" className="cc-trace-flow" />
                <path d="M720 250 H590 V250 H474" className="cc-trace-bg" />
                <path d="M720 250 H590 V250 H474" className="cc-trace-flow" />
                <path d="M680 340 H570 V270 H474" className="cc-trace-bg" />
                <path d="M680 340 H570 V270 H474" className="cc-trace-flow" />
              </g>
              <rect x="330" y="170" width="140" height="160" rx="20" ry="20" fill="#fff" stroke="#000" strokeWidth="3" />
              <g>
                <rect x="322" y="205" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="322" y="225" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="322" y="245" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="322" y="265" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="470" y="205" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="470" y="225" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="470" y="245" width="8" height="10" rx="2" className="cc-chip-pin" />
                <rect x="470" y="265" width="8" height="10" rx="2" className="cc-chip-pin" />
              </g>
              <circle cx="100" cy="100" r="5" className="cc-dot" />
              <circle cx="80" cy="180" r="5" className="cc-dot" />
              <circle cx="60" cy="260" r="5" className="cc-dot" />
              <circle cx="100" cy="350" r="5" className="cc-dot" />
              <circle cx="700" cy="90" r="5" className="cc-dot" />
              <circle cx="740" cy="160" r="5" className="cc-dot" />
              <circle cx="720" cy="250" r="5" className="cc-dot" />
              <circle cx="680" cy="340" r="5" className="cc-dot" />
            </g>
            <text x="400" y="250" fontFamily="Arial, sans-serif" fontSize="19" textAnchor="middle" dominantBaseline="middle" className="cc-chip-text">
              Centralised
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}

const hoverTitleCss = `
.soc-hover-title { position: relative; display: inline-block; }
.soc-hover-overlay {
  position: absolute; inset: 0; box-sizing: border-box;
  color: #000; width: 0%; overflow: hidden; white-space: nowrap;
  border-right: 6px solid #000;
  -webkit-text-stroke: 1px #000;
  transition: width 0.5s;
}
.soc-hover-title:hover .soc-hover-overlay { width: 100%; }
`;

function HoverTitle({ text }: { text: string }) {
  return (
    <>
      <style>{hoverTitleCss}</style>
      <span className="soc-hover-title" data-text={text}>
        <span>{text}</span>
        <span aria-hidden="true" className="soc-hover-overlay">{text}</span>
      </span>
    </>
  );
}


// =========================================================
// CASE STUDY LAYOUT, below the hero and its details. It follows the reference design (content.pdf): numbered
// sections with a big number and a thick rule, two-column subsections, hairline cards, masonry insight cards,
// accordion pills in dark, red and light blue, framed images, and a closing "Thank you for watching".
// Every class is prefixed rf- so nothing reaches the hero, the info block or the rest of the site.
// =========================================================
const rfCss = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
.rf { --rf-ink: #000; --rf-text: #1d1d1f; --rf-muted: #8a8a8e; --rf-faint: #d9d9dc; --rf-line: #ececee; --rf-dark: #3e4145; --rf-red: #d03535; --rf-blue: #dbe9fb; --rf-panel: #f2f2f3;
  color: var(--rf-ink); background: #fff; padding-bottom: 120px; font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.rf *, .rf *::before, .rf *::after { box-sizing: border-box; }
.rf h2, .rf h3, .rf h4, .rf p, .rf ol, .rf ul, .rf dl, .rf dd, .rf figure { margin: 0; }
.rf-wrap { width: min(1172px, calc(100% - 48px)); margin: 0 auto; }

/* Numbered section: big title, big number, thick rule */
.rf-sec { padding-top: 88px; }
.rf-sec-head { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; padding-bottom: 18px; border-bottom: 6px solid var(--rf-ink); }
.rf-sec-head h2 { font-size: clamp(44px, 5vw, 72px); font-weight: 400; line-height: 1.05; letter-spacing: -.01em; }
.rf-sec-head span { font-size: clamp(22px, 2vw, 28px); font-weight: 400; line-height: 1; font-variant-numeric: tabular-nums; }
.rf-sec-body { padding-top: 72px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 96px; }
.rf-sec-body > *, .rf-sub, .rf-sub-below, .rf-cols > * { min-width: 0; }

/* Subsection: title, then intro on the left and an aside on the right */
.rf-sub h3 { font-size: clamp(30px, 2.8vw, 40px); font-weight: 400; line-height: 1.15; letter-spacing: -.005em; margin-bottom: 26px; }
.rf-cols { display: grid; grid-template-columns: minmax(0, 600px) minmax(0, 462px); justify-content: space-between; gap: 32px 48px; align-items: start; }
.rf-text { font-size: 20px; font-weight: 300; line-height: 1.45; letter-spacing: .005em; color: var(--rf-text); }
.rf-text p + p { margin-top: 28px; }
.rf-sub-below { margin-top: 32px; }
.rf-personas-gap { height: 72px; }
.rf-note { font-size: 17px; font-weight: 300; line-height: 1.5; color: var(--rf-text); align-self: end; }
.rf-num { align-content: start; list-style: decimal; padding-left: 1.3em; font-size: 20px; font-weight: 300; line-height: 1.45; color: var(--rf-text); display: grid; gap: 2px; }
.rf-num li::marker { font-variant-numeric: tabular-nums; }
.rf-num small { display: block; font-size: 16px; color: var(--rf-muted); margin-bottom: 8px; }

/* Cards */
.rf-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; align-items: start; }
.rf-cards--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rf-card { padding: 24px 24px 30px; border: 1px solid var(--rf-line); border-radius: 16px; background: #fff; }
.rf-card h4 { font-size: clamp(22px, 2vw, 26px); font-weight: 400; line-height: 1.25; letter-spacing: -.005em; margin-bottom: 18px; }
.rf-card h4 em { font-style: normal; color: var(--rf-faint); }
.rf-card .rf-text { font-size: 20px; }
.rf-check { list-style: none; padding: 0; display: grid; gap: 22px; font-size: 20px; font-weight: 300; line-height: 1.4; color: var(--rf-text); }
.rf-check li { display: grid; grid-template-columns: 18px minmax(0, 1fr); gap: 8px; }
.rf-check svg { margin-top: 6px; }
.rf-check--dash li::before { content: "–"; }
.rf-ol { list-style: decimal; padding-left: 0; list-style-position: inside; display: grid; gap: 22px; font-size: 20px; font-weight: 300; line-height: 1.4; color: var(--rf-text); }
.rf-big { font-size: clamp(48px, 5vw, 72px); font-weight: 400; line-height: 1; letter-spacing: -.02em; margin-bottom: 14px; }

/* Insight cards: three-column masonry of plain text */
.rf-insights { columns: 3; column-gap: 32px; }
.rf-insights > div { break-inside: avoid; margin-bottom: 18px; padding: 22px 24px; border: 1px solid var(--rf-line); border-radius: 16px; font-size: 22px; font-weight: 300; line-height: 1.35; color: var(--rf-text); }
.rf-insights b { font-weight: 500; }

/* Accordion pills */
.rf-acc { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 56px; align-items: start; }
.rf-acc-col { display: grid; gap: 20px; align-content: start; }
.rf-pill { border-radius: 14px; background: var(--rf-dark); color: #fff; }
.rf-pill--red { background: var(--rf-red); }
.rf-pill--blue { background: var(--rf-blue); color: var(--rf-text); }
.rf-pill button { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; padding: 12px 16px; border: 0; background: none; color: inherit; font: inherit; font-size: 13px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; text-align: left; cursor: pointer; }
.rf-pill button svg { flex: none; opacity: .75; transition: transform .25s ease; }
.rf-pill.is-open button svg { transform: rotate(180deg); }
.rf-pill-body { display: grid; gap: 12px; padding: 0 16px 16px; }
.rf-inner { padding: 20px; border-radius: 14px; background: #fff; color: var(--rf-text); font-size: 15px; line-height: 1.45; }
.rf-inner b { display: block; font-weight: 600; margin-bottom: 4px; }
.rf-inner b + span + b { margin-top: 14px; }
.rf-inner img { display: block; width: 100%; height: auto; margin-top: 14px; border-radius: 8px; }

/* Frames for images, diagrams and screens */
.rf-frame { border: 1px solid var(--rf-line); border-radius: 12px; overflow: hidden; background: #fff; }
.rf-frame img, .rf-frame video { display: block; width: 100%; height: auto; }
.rf-frame--gray img { width: auto; max-width: 100%; max-height: 520px; margin: 0 auto; }
.rf-frame--pad { padding: 24px; }
.rf-frame--gray { background: var(--rf-panel); border-color: var(--rf-panel); }
.rf-frame figcaption, .rf-cap { margin-top: 14px; font-size: 16px; font-weight: 300; color: var(--rf-muted); }
.rf-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; align-items: start; }
.rf-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; align-items: start; }
.rf-swatches { display: flex; flex-wrap: wrap; gap: 12px; }
.rf-swatches div { display: grid; gap: 6px; width: 88px; font-size: 14px; font-weight: 300; color: var(--rf-muted); }
.rf-swatches span { display: block; aspect-ratio: 1; border-radius: 12px; border: 1px solid var(--rf-line); }

/* Buttons */
.rf-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 40px; border-radius: 10px; background: var(--rf-red); color: #fff; font-size: 17px; font-weight: 600; text-decoration: none; box-shadow: 0 6px 16px -8px rgba(208,53,53,.6); transition: filter .2s; }
.rf-btn:hover { filter: brightness(1.08); }

/* Closing */
.rf-end { width: min(720px, calc(100% - 48px)); margin: 160px auto 0; text-align: center; }
.rf-end-title { padding: 90px 0 84px; border-top: 6px solid var(--rf-ink); border-bottom: 6px solid var(--rf-ink); font-size: clamp(40px, 5vw, 72px); font-weight: 400; line-height: 1.05; letter-spacing: -.01em; }
.rf-end-wip { margin-top: 220px; font-size: 26px; font-weight: 300; color: var(--rf-text); }
.rf-end-links { margin-top: 72px; display: grid; justify-items: center; gap: 22px; }
.rf-back { display: inline-block; padding-bottom: 14px; font-size: 28px; font-weight: 400; color: var(--rf-ink); text-decoration: none; border-bottom: 6px solid var(--rf-panel); transition: border-color .2s; }
.rf-back:hover { border-bottom-color: var(--rf-ink); }
.rf-next { font-size: 18px; font-weight: 300; color: var(--rf-muted); text-decoration: none; }
.rf-next:hover { color: var(--rf-ink); }

/* Process diagram: start box, pastel diamonds, dashed connectors */
.rf-dd { overflow-x: auto; }
.rf-dd svg { display: block; width: 100%; min-width: 880px; height: auto; font-family: inherit; }

/* Chart cards and journey-map table */
.rf-chart { padding: 28px 24px 24px; border: 1px solid var(--rf-line); border-radius: 16px; text-align: center; }
.rf-chart h4 { font-size: 22px; font-weight: 400; line-height: 1.25; margin-bottom: 18px; }
.rf-chart svg { display: block; width: 100%; height: auto; font-family: inherit; }
.rf-cjm { overflow-x: auto; border: 1px solid var(--rf-faint); border-radius: 12px; }
.rf-cjm table { width: 100%; min-width: 760px; border-collapse: collapse; font-size: 13px; }
.rf-cjm th, .rf-cjm td { padding: 12px 14px; border-right: 1px solid var(--rf-line); border-bottom: 1px solid var(--rf-line); text-align: left; vertical-align: top; }
.rf-cjm tr > *:last-child { border-right: 0; }
.rf-cjm tr:last-child > * { border-bottom: 0; }
.rf-cjm thead th { font-size: 11px; font-weight: 500; letter-spacing: .04em; text-transform: uppercase; color: var(--rf-text); }
.rf-cjm thead th:first-child, .rf-cjm tbody th { font-size: 11px; font-weight: 500; letter-spacing: .04em; text-transform: uppercase; color: var(--rf-muted); width: 170px; }
.rf-cjm td { color: var(--rf-text); font-weight: 300; }
.rf-cjm td.is-best { font-weight: 500; }
.rf-cjm .rf-dot { display: inline-block; width: 12px; height: 12px; margin-right: 8px; border-radius: 50%; vertical-align: -1px; }

/* Mockups that stand on their own get the soft floor shadow */
.rf-floor { position: relative; padding-bottom: 56px; }
.rf-floor::after { content: ""; position: absolute; left: 12%; right: 12%; bottom: 0; height: 44px; border-radius: 50%; background: radial-gradient(closest-side, rgba(0,0,0,.16), rgba(0,0,0,0)); filter: blur(6px); }
.rf-floor img { position: relative; z-index: 1; display: block; width: 100%; height: auto; border-radius: 12px; }

/* Final prototype card */
.rf-proto { padding: 8px 8px 28px; border: 1px solid var(--rf-line); border-radius: 16px; background: #fff; box-shadow: 0 10px 24px -14px rgba(0,0,0,.25); text-align: center; }
.rf .rf-proto-head { padding: 22px 16px; border-radius: 12px; background: var(--rf-panel); font-size: 22px; font-weight: 500; letter-spacing: -.01em; }
.rf .rf-proto-title { margin: 30px 16px 8px; font-size: clamp(30px, 3vw, 40px); font-weight: 500; line-height: 1.1; color: var(--rf-muted); }
.rf .rf-proto-note { margin: 0 24px 28px; font-size: 18px; font-weight: 400; line-height: 1.45; color: var(--rf-text); }

/* SOC story */
.rf-eyebrow { margin: 0 0 10px; font-size: 12px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--rf-muted); }
.rf-aside-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.rf-aside-stack .rf-note { align-self: auto; }
.rf-answers ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.rf-answers li { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 400; color: var(--rf-text); }
.rf-answers li span, .rf-problems-n { display: inline-grid; place-items: center; min-width: 36px; height: 24px; padding: 0 8px; border-radius: 999px; background: var(--rf-red); color: #fff; font-size: 12px; font-weight: 500; letter-spacing: .04em; }
.rf-problems { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--rf-line); }
.rf-problems li { display: grid; grid-template-columns: 72px minmax(0, 340px) minmax(0, 1fr); gap: 24px; align-items: baseline; padding: 26px 0; border-bottom: 1px solid var(--rf-line); }
.rf-problems-n { justify-self: start; transform: translateY(-3px); }
.rf .rf-problems h4 { font-size: 24px; font-weight: 400; line-height: 1.25; }
.rf .rf-question { max-width: 980px; font-size: clamp(28px, 3.2vw, 44px); font-weight: 300; line-height: 1.2; letter-spacing: -.01em; color: var(--rf-ink); }
.rf-sprawl { padding: 48px 40px 40px; border-radius: 12px; background: var(--rf-panel); }
.rf-sprawl-tools { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
.rf-win { display: grid; gap: 10px; padding: 0 0 18px; border: 1px solid #dcdce0; border-radius: 10px; background: #fff; overflow: hidden; }
.rf-win-bar { display: flex; align-items: center; gap: 5px; padding: 9px 12px; border-bottom: 1px solid var(--rf-line); }
.rf-win-bar i { width: 8px; height: 8px; border-radius: 50%; background: #d9d9dc; }
.rf-win-bar span { margin-left: auto; font: 500 11px/1 ui-monospace, 'JetBrains Mono', monospace; letter-spacing: .06em; color: var(--rf-muted); }
.rf .rf-win p { margin: 4px 16px 0; font-size: 17px; font-weight: 500; }
.rf-win-login { justify-self: start; margin: 0 16px; padding: 3px 9px; border-radius: 999px; border: 1px dashed var(--rf-red); color: var(--rf-red); font-size: 12px; font-weight: 500; }
.rf-win b { display: block; height: 7px; margin: 0 16px; border-radius: 4px; background: #ececee; }
.rf-sprawl-join { display: block; width: 100%; height: 64px; }
.rf-sprawl-join path { fill: none; stroke: #b9b9be; stroke-width: 1.5; stroke-dasharray: 5 5; vector-effect: non-scaling-stroke; }
.rf-sprawl-analyst { display: flex; align-items: center; gap: 12px; width: max-content; margin: 0 auto; padding: 8px 20px 8px 8px; border-radius: 999px; background: var(--rf-dark); color: #fff; }
.rf-sprawl-analyst .rf-avatar { background: #fff; color: var(--rf-dark); }
.rf-sprawl-analyst b { display: block; font-size: 15px; font-weight: 500; }
.rf-sprawl-analyst small { display: block; font-size: 13px; font-weight: 300; opacity: .75; }
.rf-sprawl-tasks { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 28px; }
.rf-sprawl-tasks span { padding: 7px 14px; border-radius: 999px; background: #fff; border: 1px solid #dcdce0; font-size: 14px; }
.rf-flow { padding: 40px; border-radius: 12px; background: var(--rf-panel); }
.rf-flow-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 28px; }
.rf-flow-steps li { position: relative; padding: 18px 18px 22px; border-radius: 10px; background: #fff; border: 1px solid #dcdce0; }
.rf-flow-steps li:not(:last-child)::after { content: '→'; position: absolute; top: 50%; right: -22px; transform: translateY(-50%); color: #9a9aa0; font-size: 16px; }
.rf-flow-steps li:nth-child(2) { background: var(--rf-dark); border-color: var(--rf-dark); color: #fff; }
.rf-flow-steps li:nth-child(2) .rf-flow-k, .rf-flow-steps li:nth-child(2) .rf-flow-d { color: rgba(255,255,255,.72); }
.rf-flow-k { display: block; font: 500 11px/1.2 ui-monospace, 'JetBrains Mono', monospace; letter-spacing: .06em; text-transform: uppercase; color: var(--rf-muted); }
.rf .rf-flow-t { margin-top: 12px; font-size: 17px; font-weight: 500; line-height: 1.25; }
.rf .rf-flow-d { margin-top: 8px; font-size: 14px; font-weight: 300; line-height: 1.4; color: #55555a; }
.rf .rf-flow-watch { display: flex; align-items: center; gap: 10px; margin-top: 24px; padding: 14px 18px; border-radius: 10px; border: 1px solid #dcdce0; background: #fff; font-size: 15px; }
.rf-flow-watch span { width: 8px; height: 8px; flex: none; border-radius: 50%; background: #3ed3b0; box-shadow: 0 0 0 4px rgba(62,211,176,.18); }
.rf-kf { display: flex; flex-direction: column; }
.rf-kf-visual { display: grid; place-items: center; min-height: 300px; margin-top: 24px; padding: 16px; border-radius: 10px; background: var(--rf-panel); }
.rf-kf-visual img { max-height: 280px; width: auto; max-width: 100%; }
.rf-kf-visual .cc-main-container, .rf-kf-visual .cc-loader { width: 100%; height: 280px; display: grid; place-items: center; }
.rf-kf-visual svg { height: 280px; width: auto; max-width: 100%; }
.rf-kf .rf-kf-visual { margin-top: auto; }
.rf-kf .rf-text { margin-bottom: 24px; }
@media (max-width: 900px) {
  .rf-problems li { grid-template-columns: 56px minmax(0, 1fr); gap: 8px 16px; }
  .rf-problems li .rf-text { grid-column: 2; }
  .rf-sprawl, .rf-flow { padding: 22px; }
  .rf-sprawl-tools { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .rf-sprawl-join { display: none; }
  .rf-sprawl-analyst { margin-top: 20px; width: auto; }
  .rf-flow-steps { grid-template-columns: minmax(0, 1fr); gap: 26px; }
  .rf-flow-steps li:not(:last-child)::after { content: '↓'; top: auto; bottom: -24px; right: 50%; transform: translateX(50%); }
}
.rf .rf-ws { margin: 0; }
.rf-ws-shot { position: relative; overflow: hidden; border-radius: 16px; background: #0c0c11; }
.rf-ws-shot img { display: block; width: 100%; height: auto; }
.rf-ws-pin { position: absolute; display: grid; place-items: center; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50%; background: #fff; color: #000; font-size: 14px; font-weight: 500; box-shadow: 0 0 0 4px rgba(255, 255, 255, .22), 0 2px 8px rgba(0, 0, 0, .4); }
.rf .rf-ws-legend { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: 16px; font-size: 15px; font-weight: 300; color: var(--rf-text); }
.rf-ws-legend b { display: inline-grid; place-items: center; width: 20px; height: 20px; margin-right: 8px; border-radius: 50%; background: var(--rf-ink); color: #fff; font-size: 11px; font-weight: 500; vertical-align: 1px; }
.rf-ws-values { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px; margin-top: 48px; padding-top: 32px; border-top: 1px solid var(--rf-line); }
.rf .rf-ws-values h4 { margin: 0 0 12px; font-size: 20px; font-weight: 500; color: var(--rf-ink); }
.rf .rf-ws-values h4 span { margin-right: 10px; font-weight: 300; color: var(--rf-muted); }
.rf .rf-ws-values p { font-size: 18px; font-weight: 300; line-height: 1.55; color: var(--rf-text); }
.rf .rf-ws-values b { font-weight: 500; color: var(--rf-ink); }
@media (max-width: 900px) {
  .rf-ws-pin { width: 20px; height: 20px; margin: -10px 0 0 -10px; font-size: 11px; box-shadow: 0 0 0 3px rgba(255, 255, 255, .22); }
  .rf-ws-shot { border-radius: 10px; }
  .rf-ws-values { grid-template-columns: minmax(0, 1fr); gap: 32px; margin-top: 36px; }
}
.rf-zoom { position: relative; cursor: zoom-in; border-radius: 16px; outline: none; transition: box-shadow .2s ease; }
.rf-zoom--fit { width: fit-content; max-width: 100%; margin: 0 auto; border-radius: 4px; }
.rf-sitemap img { display: block; width: 100%; height: auto; }
.rf-zoom .rf-sitemap img { width: auto; max-width: 100%; max-height: 920px; }
.rf-zoom:hover { box-shadow: 0 0 0 1px rgba(0, 0, 0, .18), 0 0 0 4px rgba(0, 0, 0, .04); }
.rf-zoom:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--rf-ink); }
.rf-zoom-pill { position: absolute; right: 14px; bottom: 14px; z-index: 3; padding: 6px 12px; border: 1px solid rgba(255, 255, 255, .15); border-radius: 999px; background: rgba(0, 0, 0, .75); backdrop-filter: blur(8px); font-size: 12px; font-weight: 500; color: rgba(255, 255, 255, .92); opacity: .85; pointer-events: none; transition: opacity .2s ease; }
.rf-zoom:hover .rf-zoom-pill, .rf-zoom:focus-visible .rf-zoom-pill { opacity: 1; }
.rf.rf-lb { position: fixed; inset: 0; z-index: 1000; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; padding: 0; background: rgba(8, 10, 15, .92); backdrop-filter: blur(8px); color: #fff; }
.rf.rf-lb.is-anim { animation: rf-lb-in .16s ease-out; }
@keyframes rf-lb-in { from { opacity: 0; } }
.rf-lb-bar { display: flex; align-items: center; justify-content: flex-end; gap: 12px; padding: 16px 20px; }
.rf-lb-nav { display: flex; align-items: center; gap: 8px; margin-right: auto; font-size: 13px; color: rgba(255, 255, 255, .7); font-variant-numeric: tabular-nums; }
.rf-lb-bar button { height: 34px; padding: 0 14px; border: 1px solid rgba(255, 255, 255, .15); border-radius: 999px; background: rgba(255, 255, 255, .08); font-size: 13px; font-weight: 500; color: #fff; cursor: pointer; transition: background .15s ease; }
.rf-lb-bar button:hover { background: rgba(255, 255, 255, .18); }
.rf-lb-bar button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.rf-lb-zoom { display: flex; gap: 4px; padding: 3px; border-radius: 999px; background: rgba(255, 255, 255, .06); }
.rf-lb-zoom button { height: 28px; border-color: transparent; background: transparent; }
.rf-lb-zoom button[aria-pressed="true"] { background: #fff; color: #000; }
.rf-lb-close { background: #fff !important; color: #000 !important; }
.rf-lb-close kbd { margin-left: 6px; padding: 1px 5px; border: 1px solid rgba(0, 0, 0, .2); border-radius: 4px; font: 500 11px/1.3 ui-monospace, monospace; color: #555; }
.rf-lb-stage { display: flex; overflow: auto; padding: 8px 24px; cursor: zoom-out; overscroll-behavior: contain; }
.rf-lb-sizer { flex: none; margin: auto; cursor: zoom-in; }
.rf-lb-stage.is-zoomed .rf-lb-sizer { cursor: grab; }
.rf-lb-stage.is-zoomed:active .rf-lb-sizer { cursor: grabbing; }
.rf-lb-inner { transform-origin: 0 0; }
.rf-lb-inner .rf-ws-shot { box-shadow: 0 0 0 1px rgba(255, 255, 255, .15), 0 24px 60px rgba(0, 0, 0, .5); }
.rf .rf-lb-cap { padding: 12px 20px 18px; font-size: 13px; color: rgba(255, 255, 255, .78); text-align: center; }
.rf-lb-cap span { color: rgba(255, 255, 255, .5); }
@media (max-width: 700px) { .rf-lb-zoom, .rf-lb-cap span { display: none; } .rf-lb-stage { padding: 8px 12px; } }
.rf .rf-pol { position: relative; margin: 0; }
.rf-pol-ring { position: absolute; width: 112px; height: 40px; margin: -20px 0 0 -56px; border: 2px solid #fff; border-radius: 999px; box-shadow: 0 0 0 4px rgba(255, 255, 255, .18); pointer-events: none; }
.rf .rf-pol-note { position: absolute; left: calc(65.2% + 72px); width: 300px; transform: translateY(-50%); display: grid; gap: 4px; padding: 12px 14px; border-radius: 10px; background: #fff; box-shadow: 0 8px 24px rgba(0, 0, 0, .35); font-size: 14px; font-weight: 300; line-height: 1.45; color: var(--rf-text); pointer-events: none; z-index: 4; }
.rf .rf-pol-note b { font-weight: 500; color: var(--rf-ink); }
.rf .rf-after { margin-top: 32px; }
@media (max-width: 900px) {
  .rf .rf-pol-note { position: static; width: auto; transform: none; margin-top: 12px; box-shadow: none; border: 1px solid var(--rf-line); }
  .rf-pol-ring { width: 64px; height: 24px; margin: -12px 0 0 -32px; }
}
.rf .rf-ap { display: grid; grid-template-columns: minmax(0, 400px) minmax(0, 1fr); gap: 64px; align-items: center; margin: 0; }
.rf-ap-shot { border-radius: 14px; }
.rf-ap-legend { display: grid; gap: 28px; margin: 0; padding: 0; list-style: none; }
.rf-ap-legend li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 16px; }
.rf-ap-legend li > b { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--rf-ink); color: #fff; font-size: 14px; font-weight: 500; }
.rf .rf-ap-legend h4 { margin: 2px 0 6px; font-size: 20px; font-weight: 500; color: var(--rf-ink); }
.rf .rf-ap-legend p { font-size: 17px; font-weight: 300; line-height: 1.5; color: var(--rf-text); }
.rf-ds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; padding: 36px; border-radius: 16px; background: #0c0c11; color: #e9ebf3; }
.rf .rf-ds h4 { margin: 0 0 20px; font-size: 16px; font-weight: 500; color: #e9ebf3; }
.rf .rf-ds h4 span { margin-right: 10px; font-weight: 300; color: #6c7389; }
.rf-ds code { font: 400 11px/1 ui-monospace, 'JetBrains Mono', monospace; color: #a3a9bb; }
.rf-ds-ramp { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border: 1px solid rgba(255, 255, 255, .18); }
.rf-ds-ramp > div { display: grid; gap: 6px; padding: 48px 8px 10px; }
.rf .rf-ds-ramp span { font-size: 12px; color: #e9ebf3; }
.rf .rf-ds-status { display: grid; gap: 10px; margin: 20px 0 0; padding: 0; list-style: none; }
.rf .rf-ds-status li { display: grid; grid-template-columns: 12px minmax(0, 1fr) auto; align-items: center; gap: 10px; font-size: 13px; color: #e9ebf3; }
.rf-ds-status i { width: 12px; height: 12px; border-radius: 50%; }
.rf .rf-ds-fonts { display: grid; gap: 12px; margin: 0 0 20px; padding: 0 0 20px; list-style: none; border-bottom: 1px solid rgba(255, 255, 255, .08); }
.rf .rf-ds-fonts li { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.rf .rf-ds-fonts span { font-size: 22px; color: #e9ebf3; }
.rf .rf-ds small { font-size: 12px; color: #6c7389; }
.rf .rf-ds-row { display: grid; grid-template-columns: 64px minmax(0, 1fr); margin: 0 0 10px; font: 400 13px/1.4 ui-monospace, 'JetBrains Mono', monospace; color: #a3a9bb; }
.rf-ds-kit { display: grid; gap: 16px; }
.rf .rf-ds-sev { display: flex; gap: 16px; font-size: 14px; }
.rf-ds-line { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.rf .rf-ds-chip { padding: 5px 10px; border-radius: 999px; background: #13121a; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .18); font-size: 13px; color: #e9ebf3; }
.rf .rf-ds-chip.is-on { background: #2a1d47; box-shadow: none; }
.rf .rf-ds-exec { padding: 3px 8px; border: 1px solid #4ff5dc; border-radius: 999px; font: 500 10px/1 ui-monospace, 'JetBrains Mono', monospace; letter-spacing: .08em; color: #4ff5dc; }
.rf .rf-ds-field { display: grid; gap: 6px; padding: 10px 12px; border-radius: 10px; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .18); font-size: 15px; color: #e9ebf3; }
.rf .rf-ds-field small { font: 400 11px/1 ui-monospace, 'JetBrains Mono', monospace; letter-spacing: .1em; color: #a3a9bb; }
.rf .rf-ds-btn { padding: 7px 12px; border: 1px solid #a48cf2; border-radius: 10px; font-size: 13px; color: #e9ebf3; }
.rf .rf-ds-btn.is-primary { border-color: #7f35f0; background: #7f35f0; color: #fff; }
@media (max-width: 900px) {
  .rf .rf-ap { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .rf-ap-shot { max-width: 360px; }
  .rf-ds { grid-template-columns: minmax(0, 1fr); gap: 32px; padding: 24px 20px; }
}
.rf-split { display: grid; grid-template-columns: minmax(0, 45fr) minmax(0, 55fr); gap: 56px; align-items: start; margin: 8px 0 64px; }
.rf .rf-deckfig { margin: 0; }
.rf .rf-deckfig .rf-cap { margin-top: 12px; }
.rf-deck { padding: 28px 28px 20px; border-radius: 16px; background: #0c0c11; color: #e8e8ec; outline: none; }
.rf-deck:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--rf-dark); }
.rf-deck-stage { position: relative; aspect-ratio: 672 / 500; touch-action: pan-y; }
.rf-deck-card { position: absolute; inset: 0; cursor: grab; user-select: none; will-change: transform; }
.rf-deck-card:not(.is-top) { cursor: default; pointer-events: none; filter: brightness(.7); }
.rf-deck-card img { display: block; width: 100%; height: 100%; object-fit: cover; box-shadow: 0 12px 28px rgba(0, 0, 0, .45); -webkit-user-drag: none; }
.rf-deck-stamp { position: absolute; top: 16px; padding: 5px 9px; border: 2px solid currentColor; background: #13131a; font: 500 12px/1 ui-monospace, 'JetBrains Mono', monospace; letter-spacing: .12em; pointer-events: none; }
.rf-deck-stamp.is-use { right: 16px; color: #3ed3b0; transform: rotate(8deg); }
.rf-deck-stamp.is-skip { left: 16px; color: #ff8a8a; transform: rotate(-8deg); }
.rf-deck-done { position: absolute; inset: 0; display: grid; place-content: center; gap: 14px; justify-items: center; border: 1px dashed #34354a; text-align: center; }
.rf .rf-deck-done p { font-size: 16px; color: #e8e8ec; }
.rf-deck-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 22px; }
.rf .rf-deck-controls button, .rf .rf-deck-done button { padding: 8px 14px; border: 1px solid #34354a; border-radius: 999px; background: transparent; color: #e8e8ec; font-size: 14px; cursor: pointer; transition: border-color .2s ease, background .2s ease; }
.rf .rf-deck-controls button:hover:not(:disabled), .rf .rf-deck-done button:hover { border-color: #8b8c96; background: #17171f; }
.rf .rf-deck-controls button:disabled { opacity: .35; cursor: default; }
.rf-deck-count { font: 500 12px/1 ui-monospace, 'JetBrains Mono', monospace; letter-spacing: .08em; color: #8b8c96; }
.rf .rf-deck-result { min-height: 40px; margin-top: 14px; font-size: 14px; font-weight: 300; line-height: 1.45; color: #9a9ba5; text-align: center; }
.rf .rf-deck-result b { font-weight: 500; color: #fff; }
.rf-findings { display: grid; gap: 0; }
.rf-findings > div { padding: 24px 0; border-top: 1px solid var(--rf-line); }
.rf-findings > div:first-child { padding-top: 0; border-top: 0; }
.rf .rf-findings h4, .rf .rf-steps h4 { margin: 0 0 10px; font-size: 18px; font-weight: 500; color: var(--rf-ink); }
.rf .rf-findings h4 span, .rf .rf-steps h4 span { margin-right: 10px; font-weight: 300; color: var(--rf-muted); }
.rf .rf-findings p { font-size: 16px; font-weight: 300; line-height: 1.55; color: var(--rf-text); }
.rf-qt-pills { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-bottom: 16px; }
.rf .rf-qt-pills button { padding: 6px 14px; border: 1px solid var(--rf-line); border-radius: 999px; background: #fff; font-size: 14px; color: var(--rf-text); cursor: pointer; transition: border-color .2s ease, background .2s ease, color .2s ease; }
.rf .rf-qt-pills button span { margin-left: 4px; color: var(--rf-muted); }
.rf .rf-qt-pills button[aria-pressed="true"] { border-color: var(--rf-ink); background: var(--rf-ink); color: #fff; }
.rf .rf-qt-pills button[aria-pressed="true"] span { color: #bdbdc2; }
.rf-qt-row { display: grid; grid-template-columns: minmax(0, 55fr) minmax(0, 45fr); gap: 48px; padding: 18px 0; border-top: 1px solid var(--rf-line); }
.rf-qt-head { padding: 0 0 10px; border-top: 0; }
.rf-qt-head span { font-size: 13px; font-weight: 500; color: var(--rf-muted); }
.rf-qt-area { padding: 28px 0 10px; border-top: 1px solid var(--rf-line); }
.rf-qt-head + .rf-qt-area { padding-top: 14px; }
.rf .rf-qt-area span { font-size: 12px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--rf-ink); }
.rf .rf-qt-row blockquote { margin: 0; font-size: 16px; font-weight: 400; line-height: 1.5; color: var(--rf-text); }
.rf .rf-qt-who { margin-top: 6px; font-size: 13px; color: var(--rf-muted); }
.rf .rf-qt-change { display: flex; gap: 12px; font-size: 16px; font-weight: 600; line-height: 1.5; color: var(--rf-ink); }
.rf .rf-qt-change span { font-weight: 400; color: var(--rf-muted); }
@media (max-width: 900px) {
  .rf-split { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .rf-deck { padding: 18px 16px 14px; }
  .rf-qt-row { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .rf-qt-head span:last-child { display: none; }
  .rf-qt-pills { justify-content: flex-start; }
}
@media (max-width: 900px) {
}
.rf .rf-steps { list-style: none; margin: 0 0 48px; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.rf-steps li { padding: 20px 0 0; border-top: 1px solid var(--rf-line); }

.rf .rf-steps p { margin: 0; font-size: 16px; font-weight: 300; line-height: 1.5; color: #55555a; }
@media (max-width: 900px) { .rf .rf-steps { grid-template-columns: 1fr; gap: 20px; } }
.rf-feedback { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.rf-feedback li { display: flex; flex-direction: column; padding: 28px; border: 1px solid var(--rf-line); border-radius: 16px; background: #fff; }
.rf .rf-feedback blockquote { margin: 0; font-size: 22px; font-weight: 300; line-height: 1.35; color: var(--rf-ink); }
.rf .rf-feedback-who { margin-top: 14px; font-size: 13px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--rf-muted); }
.rf .rf-feedback-change { display: flex; align-items: baseline; gap: 10px; margin-top: auto; padding-top: 20px; font-size: 16px; font-weight: 400; }
.rf-feedback-change span { flex: none; padding: 3px 9px; border-radius: 999px; background: #e2f3ea; color: #1f6b4f; font-size: 12px; font-weight: 500; }
@media (max-width: 900px) { .rf-feedback { grid-template-columns: minmax(0, 1fr); } .rf-feedback li { padding: 22px; } .rf .rf-feedback blockquote { font-size: 19px; } }
.rf-reflection { display: grid; gap: 22px; max-width: 860px; padding-left: 28px; border-left: 2px solid var(--rf-ink); }
.rf .rf-reflection p { font-size: clamp(20px, 1.9vw, 26px); font-weight: 300; line-height: 1.4; color: var(--rf-ink); }
.rf .rf-reflection p:last-child { font-weight: 400; }
@media (max-width: 900px) { .rf-reflection { padding-left: 18px; } }
/* User personas */
.rf .rf-pbadge { display: inline-flex; align-items: center; gap: 12px; max-width: 420px; padding: 8px 18px 8px 8px; border: 1px solid var(--rf-line); border-radius: 999px; background: #fff; text-align: left; cursor: pointer; transition: border-color .2s ease, transform .2s ease; }
.rf .rf-pbadge:hover { border-color: #c9c9cf; transform: translateY(-1px); }
.rf .rf-pbadge:focus-visible { outline: 2px solid var(--rf-dark); outline-offset: 2px; }
.rf .rf-pbadge b { display: block; font-size: 14px; font-weight: 500; line-height: 1.25; }
.rf .rf-pbadge small { display: block; font-size: 13px; font-weight: 300; line-height: 1.35; color: var(--rf-muted); }
.rf-aside-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
@media (prefers-reduced-motion: reduce) { .rf .rf-pbadge { transition: none; } .rf .rf-pbadge:hover { transform: none; } }
.rf-sub, #rf-personas { scroll-margin-top: 104px; }
.rf-ptabs { display: flex; flex-wrap: wrap; gap: 8px 36px; border-bottom: 1px solid var(--rf-line); }
.rf .rf-ptab { position: relative; margin: 0 0 -1px; padding: 0 0 14px; border: 0; border-bottom: 2px solid transparent; background: none; font-size: 17px; font-weight: 500; color: var(--rf-muted); cursor: pointer; transition: color .2s ease, border-color .2s ease; }
.rf .rf-ptab span { font-weight: 300; }
.rf .rf-ptab:hover { color: var(--rf-ink); }
.rf .rf-ptab[aria-selected="true"] { color: var(--rf-ink); border-bottom-color: var(--rf-ink); }
.rf .rf-ptab:focus-visible { outline: 2px solid var(--rf-dark); outline-offset: 4px; }
.rf-pe-panel { padding-top: 48px; }
.rf-pe-row { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 64px; }
.rf-pe-hero { align-items: start; }
.rf-pe-body { margin-top: 48px; padding-top: 36px; border-top: 1px solid var(--rf-line); }
.rf-pe-head { display: flex; align-items: center; gap: 16px; }
.rf-pe-avatar { display: grid; place-items: center; width: 56px; height: 56px; flex: none; border-radius: 50%; background: var(--rf-panel); color: var(--rf-ink); font-size: 22px; font-weight: 500; }
.rf .rf-pe-name { font-size: 24px; font-weight: 500; line-height: 1.15; color: var(--rf-ink); }
.rf .rf-pe-role { margin-top: 4px; font-size: 16px; font-weight: 300; color: var(--rf-muted); }
.rf .rf-pe-quote { margin: 0; font-size: clamp(24px, 2.3vw, 32px); font-weight: 300; line-height: 1.3; letter-spacing: -.01em; color: var(--rf-ink); }
.rf .rf-pe-label { margin: 0 0 14px; font-size: 16px; font-weight: 500; color: var(--rf-ink); }
.rf .rf-pe-about { font-size: 18px; font-weight: 300; line-height: 1.6; color: var(--rf-text); }
.rf .rf-pe-needs { margin: 0; padding: 0; list-style: none; }
.rf .rf-pe-needs li { padding: 14px 0; border-bottom: 1px solid var(--rf-line); font-size: 18px; font-weight: 300; line-height: 1.5; color: var(--rf-text); }
.rf .rf-pe-needs li:first-child { padding-top: 0; }
.rf .rf-pe-needs li:last-child { border-bottom: 0; }
.rf .rf-pe-needs b { font-weight: 500; color: var(--rf-ink); }
.rf .rf-pe-jump { margin-top: 36px; padding: 0; border: 0; background: none; font-size: 16px; font-weight: 400; color: var(--rf-muted); cursor: pointer; text-align: left; }
.rf .rf-pe-jump span { margin: 0 4px; }
.rf .rf-pe-jump:hover { color: var(--rf-ink); }
.rf .rf-pe-jump:focus-visible { outline: 2px solid var(--rf-dark); outline-offset: 3px; }
@media (max-width: 900px) {
  .rf-ptabs { gap: 8px 24px; }
  .rf .rf-ptab { font-size: 16px; }
  .rf .rf-ptab span { display: none; }
  .rf-pe-row { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .rf-pe-body { margin-top: 36px; padding-top: 28px; }
  .rf .rf-pe-about, .rf .rf-pe-needs li { font-size: 17px; }
}
#rf-ppanel { animation: rf-pfade .28s ease-out; }
@keyframes rf-pfade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { #rf-ppanel { animation: none; } }
.rf-personas { display: grid; gap: 32px; }
.rf-persona { padding: 32px; border: 1px solid var(--rf-line); border-radius: 16px; }
.rf-persona-head { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 24px; }
.rf-avatar { display: grid; place-items: center; width: 64px; height: 64px; flex: none; border-radius: 50%; background: var(--rf-dark); color: #fff; font-size: 26px; font-weight: 500; }
.rf .rf-persona-head h4 { font-size: clamp(28px, 2.6vw, 36px); font-weight: 400; line-height: 1.1; letter-spacing: -.01em; }
.rf .rf-persona-head p { margin-top: 4px; font-size: 18px; font-weight: 300; color: var(--rf-muted); }
.rf-persona-meta { display: flex; gap: 28px; margin-left: auto; }
.rf-persona-meta dt, .rf-persona h5 { font-size: 12px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--rf-muted); }
.rf-persona-meta dd { margin: 2px 0 0; font-size: 18px; font-weight: 400; }
.rf .rf-persona-quote { margin: 28px 0 32px; padding: 24px 0; border-top: 1px solid var(--rf-line); border-bottom: 1px solid var(--rf-line); font-size: clamp(22px, 2vw, 28px); font-weight: 300; line-height: 1.35; letter-spacing: -.01em; }
.rf-persona-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px 40px; align-items: start; }
.rf-persona h5 { margin: 0 0 14px; }
.rf-persona h5 + .rf-text, .rf-persona .rf-chips { margin-bottom: 26px; }
.rf-persona .rf-check { gap: 14px; font-size: 17px; }
.rf-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.rf-chips span { padding: 6px 12px; border-radius: 999px; background: var(--rf-panel); font-size: 14px; font-weight: 400; color: var(--rf-text); }

@media (max-width: 900px) {
  .rf-persona-grid { grid-template-columns: minmax(0, 1fr); }
  .rf-persona { padding: 22px; }
  .rf-persona-meta { margin-left: 0; width: 100%; }
}

@media (max-width: 900px) {
  .rf-cols, .rf-cards, .rf-cards--2, .rf-acc, .rf-grid3, .rf-grid2 { grid-template-columns: minmax(0, 1fr); }
  .rf-insights { columns: 1; }
  .rf-sec { padding-top: 80px; }
  .rf-sec-body { padding-top: 48px; gap: 72px; }
  .rf-text, .rf-num, .rf-note { font-size: 18px; }
  .rf-insights > div { font-size: 19px; }
  .rf-end { margin-top: 112px; }
  .rf-end-title { padding: 56px 0 52px; }
  .rf-end-wip { margin-top: 120px; font-size: 21px; }
}

/* Editorial case-study layout. Scoped to the content below the original overview. */
.rf-editorial { --rf-muted: #626267; --rf-line: #dedee1; --rf-panel: #f5f5f5; --rf-section-size: clamp(32px, 3.2vw, 48px); --rf-sub-size: 24px; --rf-body-size: 16px; --rf-sticky-top: 104px; padding-bottom: 80px; }
.rf-editorial .rf-layout { width: min(1440px, calc(100% - 48px)); margin: 0 auto; display: grid; grid-template-columns: 184px minmax(0, 1fr); gap: 48px; align-items: start; border-top: 1px solid var(--rf-line); }
.rf-editorial .rf-index { position: sticky; top: var(--rf-sticky-top); align-self: start; padding: 32px 0 16px; max-height: calc(100vh - var(--rf-sticky-top)); overflow-y: auto; }
.rf-editorial .rf-index-label { font-size: 14px; font-weight: 600; margin-bottom: 20px; }
.rf-editorial .rf-index-list { list-style: none; padding: 0; display: grid; gap: 2px; }
.rf-editorial .rf-index-link { display: flex; align-items: baseline; gap: 10px; padding: 10px 8px; border-left: 2px solid transparent; text-decoration: none; font-size: 14px; line-height: 1.4; color: var(--rf-muted); }
.rf-editorial .rf-index-link span { font-variant-numeric: tabular-nums; color: var(--rf-muted); }
.rf-editorial .rf-index-link[aria-current="location"] { border-color: #111; color: #111; font-weight: 600; background: #f5f5f5; }
.rf-editorial .rf-index-link:hover { color: #111; background: #f5f5f5; }
.rf-editorial .rf-index-link:focus-visible, .rf-editorial button:focus-visible, .rf-editorial a:focus-visible { outline: 2px solid #444; outline-offset: 3px; }
.rf-editorial .rf-content { min-width: 0; }
.rf-editorial .rf-sec { width: 100%; margin: 0; padding: 64px 0 0; scroll-margin-top: calc(var(--rf-sticky-top) + 10px); }
.rf-editorial .rf-sec:first-child { padding-top: 32px; }
.rf-editorial .rf-sec-head { border-bottom: 1px solid #111; padding-bottom: 16px; align-items: baseline; }
.rf-editorial .rf-sec-head h2 { font-size: var(--rf-section-size); font-weight: 500; letter-spacing: -.045em; }
.rf-editorial .rf-sec-head span { font-size: var(--rf-body-size); color: var(--rf-muted); }
.rf-editorial .rf-sec-body { padding-top: 32px; gap: 56px; }
.rf-editorial .rf-sub { scroll-margin-top: calc(var(--rf-sticky-top) + 10px); }
.rf-editorial .rf-sub h3 { font-size: var(--rf-sub-size); font-weight: 500; letter-spacing: -.025em; margin-bottom: 14px; }
.rf-editorial .rf-cols { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 32px; }
.rf-editorial .rf-cols--single { grid-template-columns: minmax(0, 1fr); max-width: 72ch; }
.rf-editorial .rf-text, .rf-editorial .rf-note, .rf-editorial .rf-num, .rf-editorial .rf-check, .rf-editorial .rf-ol, .rf-editorial .rf-card .rf-text { font-size: var(--rf-body-size); line-height: 1.6; font-weight: 400; }
.rf-editorial .rf-text p + p { margin-top: 12px; }
.rf-editorial .rf-sub-below { margin-top: 24px; }
.rf-editorial .rf-personas-gap { height: 32px; }
.rf-editorial .rf-card, .rf-editorial .rf-chart { padding: 20px; border-radius: 6px; border: 1px solid var(--rf-line); box-shadow: none; }
.rf-editorial .rf-cards, .rf-editorial .rf-grid3, .rf-editorial .rf-grid2 { gap: 16px; align-items: stretch; }
.rf-editorial .rf-card h4, .rf-editorial .rf-chart h4 { font-size: var(--rf-sub-size); font-weight: 500; line-height: 1.2; margin-bottom: 12px; overflow-wrap: anywhere; }
.rf-editorial .rf-card h4 em { display: block; font-size: 16px; font-weight: 400; margin-top: 4px; color: var(--rf-muted); }
.rf-editorial .rf-check, .rf-editorial .rf-ol { gap: 10px; }
.rf-editorial .rf-big { font-size: var(--rf-section-size); margin-bottom: 8px; }
.rf-editorial .rf-insights { columns: auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 16px; }
.rf-editorial .rf-insights > div { margin: 0; padding: 16px 0; border: 0; border-top: 1px solid #111; border-radius: 0; font-size: 16px; line-height: 1.55; font-weight: 400; }
.rf-editorial .rf-insights b { display: block; font-weight: 600; margin-bottom: 8px; }
.rf-editorial .rf-cap { font-size: 14px; line-height: 1.5; margin-top: 10px; font-weight: 400; }
.rf-editorial .rf-frame { border-radius: 6px; }
.rf-editorial .rf-frame--pad { padding: 16px; }
.rf-editorial .rf-zoom { border-radius: 6px; }
.rf-editorial .rf-zoom-pill { right: 8px; bottom: 8px; }
.rf-editorial .rf-feature-list { display: grid; gap: 32px; }
.rf-editorial .rf-feature { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.65fr); align-items: center; gap: 28px; padding: 24px 0; border-top: 1px solid var(--rf-line); }
.rf-editorial .rf-feature:nth-child(even) { grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr); }
.rf-editorial .rf-feature:nth-child(even) .rf-feature-copy { order: 2; }
.rf-editorial .rf-feature:nth-child(even) .rf-feature-media { order: 1; }
.rf-editorial .rf-feature--text { grid-template-columns: minmax(0, 1fr) !important; }
.rf-editorial .rf-feature-copy > span { display: block; font-size: 14px; color: var(--rf-muted); margin-bottom: 12px; }
.rf-editorial .rf-feature-copy h4 { font-size: 24px; font-weight: 500; line-height: 1.2; letter-spacing: -.02em; margin-bottom: 10px; }
.rf-editorial .rf-feature-media { min-width: 0; }
.rf-editorial .rf-wire-gallery { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(200px, 1fr); gap: 16px; overflow-x: auto; scroll-snap-type: x proximity; padding: 8px 0 12px; margin-top: 20px; }
.rf-editorial .rf-wire-gallery > * { scroll-snap-align: start; min-width: 0; }
.rf-editorial .rf-acc { gap: 16px; }
.rf-editorial .rf-pill { border: 1px solid var(--rf-line); border-radius: 6px; background: #f5f5f5; color: #111; }
.rf-editorial .rf-inner { border-radius: 4px; }
.rf-editorial .rf-split { gap: 28px; margin: 0 0 32px; }
.rf-editorial .rf-qt-row { gap: 24px; }
.rf-editorial .rf-qt-head { background: #f5f5f5; padding: 12px; }
.rf-editorial .rf-ws-values { margin-top: 24px; padding-top: 20px; gap: 24px; }
.rf-editorial .rf-ws-values p, .rf-editorial .rf-ap-legend p, .rf-editorial .rf-pe-about, .rf-editorial .rf-pe-needs li { font-size: 16px; font-weight: 400; }
.rf-editorial .rf-pe-panel { padding-top: 24px; }
.rf-editorial .rf-pe-row { gap: 24px; }
.rf-editorial .rf-pe-body { margin-top: 24px; padding-top: 20px; }
.rf-editorial .rf-pe-quote { font-size: 24px; }
.rf-editorial .rf-ds { padding: 24px; gap: 24px; border-radius: 6px; }
.rf-editorial .rf-ds-ramp { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rf-editorial .rf-ds-ramp > div { padding: 24px 8px 8px; }
.rf-editorial .rf-ds-sev { flex-wrap: wrap; gap: 8px; }
.rf-editorial .rf-reflection { max-width: 70ch; margin-left: 0; }
.rf-editorial .rf-reflection p { font-size: 16px; line-height: 1.75; font-weight: 400; }
.rf-editorial .rf-proto { border-radius: 6px; box-shadow: none; padding: 16px 16px 24px; }
.rf-editorial .rf-proto-head { background: #f5f5f5; border-radius: 4px; font-size: 16px; }
.rf-editorial .rf-proto-title { font-size: 24px; color: #111; }
.rf-editorial .rf-proto-note { font-size: 16px; }
.rf-editorial .rf-btn { background: #111; border-radius: 4px; box-shadow: none; font-size: 16px; min-height: 44px; }
.rf-editorial .rf-end { margin-top: 64px; text-align: left; width: 100%; }
.rf-editorial .rf-end-title { font-size: var(--rf-section-size); border-top: 1px solid #111; border-bottom: 0; padding: 32px 0 0; }
.rf-editorial .rf-end-wip { margin-top: 16px; font-size: 16px; }
.rf-editorial .rf-end-links { margin-top: 24px; justify-items: start; gap: 16px; }
.rf-editorial .rf-back { font-size: 16px; border-bottom: 1px solid #111; padding-bottom: 4px; }
.rf-editorial .rf-next { font-size: 16px; }
@media (max-width: 1250px) {
  .rf-editorial .rf-layout { display: block; width: min(1120px, calc(100% - 48px)); }
  .rf-editorial .rf-index { z-index: 15; background: white; padding: 8px 0; border-bottom: 1px solid var(--rf-line); overflow-x: auto; max-height: none; }
  .rf-editorial .rf-index-label { display: none; }
  .rf-editorial .rf-index-list { display: flex; width: max-content; gap: 4px; }
  .rf-editorial .rf-index-link { white-space: nowrap; border-left: 0; border-bottom: 2px solid transparent; padding: 9px 12px; }
  .rf-editorial .rf-index-link[aria-current="location"] { border-bottom-color: #111; }
  .rf-editorial .rf-sec, .rf-editorial .rf-sub { scroll-margin-top: calc(var(--rf-sticky-top) + 68px); }
}
@media (max-width: 760px) {
  .rf-editorial { --rf-sticky-top: 76px; --rf-sub-size: 22px; }
  .rf-editorial .rf-layout { width: calc(100% - 32px); }
  .rf-editorial .rf-sec { padding-top: 40px; }
  .rf-editorial .rf-sec-body { gap: 36px; padding-top: 24px; }
  .rf-editorial .rf-cols, .rf-editorial .rf-cards, .rf-editorial .rf-grid2, .rf-editorial .rf-grid3, .rf-editorial .rf-feature, .rf-editorial .rf-feature:nth-child(even) { grid-template-columns: minmax(0, 1fr); }
  .rf-editorial .rf-feature:nth-child(even) .rf-feature-copy, .rf-editorial .rf-feature:nth-child(even) .rf-feature-media { order: initial; }
  .rf-editorial .rf-feature { gap: 16px; padding: 16px 0; }
  .rf-editorial .rf-wire-gallery { grid-auto-columns: minmax(220px, 80%); }
  .rf-editorial .rf-card { padding: 16px; }
  .rf-editorial .rf-ds { padding: 16px; }
}


.rf-editorial .rf-profile-panel { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); align-items: start; gap: 32px; padding: 24px 0; }
.rf-editorial .rf-profile-panel h4 { font-size: 24px; font-weight: 500; margin-bottom: 16px; }
.rf-editorial .rf-profile-fields { display: grid; gap: 12px; font-size: 16px; line-height: 1.5; }
.rf-editorial .rf-profile-fields > div { border-top: 1px solid var(--rf-line); padding-top: 12px; }
.rf-editorial .rf-profile-fields dt { font-weight: 600; }
.rf-editorial .rf-profile-fields dd { margin-top: 4px; }
.rf-editorial .rf-pol-note { position: static; width: auto; transform: none; margin-top: 12px; box-shadow: none; border: 1px solid var(--rf-line); }
.rf-lb-inner .rf-frame--gray img { width: 100%; max-height: none; }
.rf-lb-inner .rf-frame--pad { padding: 0; }
@media (max-width: 760px) { .rf-editorial .rf-profile-panel { grid-template-columns: minmax(0, 1fr); gap: 20px; } }

`;

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M5.8 7.6L9 10.8l3.2-3.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// All-caps names from the data, in title case: "SALVADOR DALÍ" becomes "Salvador Dalí". Words like MUSE*ON stay as written.
const titleCase = (t: string) => t.split(' ').map((w) => /[^\p{L}.'-]/u.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');

const paragraphs = (text?: string) => (text ?? '').split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);

const sectionId = (n: number) => `case-section-${n + 1}`;

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section id={sectionId(n)} className="rf-sec rf-wrap" aria-labelledby={`${sectionId(n)}-title`}>
      <div className="rf-sec-head"><h2 id={`${sectionId(n)}-title`}>{title}</h2><span aria-hidden="true">{String(n + 1).padStart(2, '0')}</span></div>
      <div className="rf-sec-body">{children}</div>
    </section>
  );
}

function Sub({ title, intro, aside, children }: { title?: string; intro?: ReactNode; aside?: ReactNode; children?: ReactNode }) {
  return (
    <div className="rf-sub">
      {title && <h3>{title}</h3>}
      {(intro || aside) && (
        <div className={`rf-cols${intro && aside ? '' : ' rf-cols--single'}`}>
          {intro && <div className="rf-text">{typeof intro === 'string' ? paragraphs(intro).map((p, i) => <p key={i}>{p}</p>) : intro}</div>}
          {aside && <div>{aside}</div>}
        </div>
      )}
      {children && <div className={intro || aside ? 'rf-sub-below' : undefined}>{children}</div>}
    </div>
  );
}

function NumList({ items }: { items: { title: string; description?: string }[] }) {
  return (
    <ol className="rf-num">
      {items.map((it, i) => <li key={i}>{it.title}{it.description && <small>{it.description}</small>}</li>)}
    </ol>
  );
}

function Checklist({ items, dash = false }: { items: string[]; dash?: boolean }) {
  return (
    <ul className={`rf-check${dash ? ' rf-check--dash' : ''}`}>
      {items.map((t, i) => <li key={i}>{dash ? null : <Check />}<span>{t}</span></li>)}
    </ul>
  );
}

function Frame({ src, alt, caption, pad = false, gray = false }: { src: string; alt: string; caption?: string; pad?: boolean; gray?: boolean }) {
  const [width, setWidth] = useState(1200);
  return (
    <figure>
      <Zoomable w={width} caption={caption ?? alt}>
        <div className={`rf-frame${pad ? ' rf-frame--pad' : ''}${gray ? ' rf-frame--gray' : ''}`}>
          <img src={src} alt={alt} loading="lazy" decoding="async" onLoad={(e) => setWidth(Math.min(1800, Math.max(400, e.currentTarget.naturalWidth)))} />
        </div>
      </Zoomable>
      {caption && <figcaption className="rf-cap">{caption}</figcaption>}
    </figure>
  );
}

function Insights({ items }: { items: { title?: string; text: string }[] }) {
  return (
    <div className="rf-insights">
      {items.map((it, i) => <div key={i}>{it.title && <b>{it.title}</b>}{it.text}</div>)}
    </div>
  );
}

function ProfileGallery({ personas }: { personas: { title: string; description: string; image: string }[] }) {
  const [selected, setSelected] = useState(0);
  const active = Math.min(selected, personas.length - 1);
  const profile = personas[active];
  if (!profile) return null;
  const parts = profile.description.split('\n').map((part) => part.trim()).filter(Boolean);
  const structured = parts.every((part) => part.includes(':'));
  return (
    <div className="rf-profile-gallery">
      {personas.length > 1 && <div className="rf-ptabs" role="tablist" aria-label="Target user profiles" onKeyDown={(e) => {
        let next = active;
        if (e.key === 'ArrowRight') next = (active + 1) % personas.length;
        else if (e.key === 'ArrowLeft') next = (active + personas.length - 1) % personas.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = personas.length - 1;
        else return;
        e.preventDefault(); setSelected(next); document.getElementById(`rf-profile-tab-${next}`)?.focus();
      }}>{personas.map((person, i) => <button key={person.title} id={`rf-profile-tab-${i}`} type="button" className="rf-ptab" role="tab" aria-selected={active === i} aria-controls="rf-profile-panel" tabIndex={active === i ? 0 : -1} onClick={() => setSelected(i)}>{person.title.split(':')[0]}</button>)}</div>}
      <article id="rf-profile-panel" role={personas.length > 1 ? 'tabpanel' : undefined} aria-labelledby={personas.length > 1 ? `rf-profile-tab-${active}` : undefined} className="rf-profile-panel" key={profile.title}>
        <Frame src={profile.image} alt={profile.title} />
        <div><h4>{profile.title}</h4>{structured ? <dl className="rf-profile-fields">{parts.map((part, i) => { const [label, ...value] = part.split(':'); return <div key={i}><dt>{titleCase(label)}</dt><dd>{value.join(':').trim()}</dd></div>; })}</dl> : <p className="rf-text">{profile.description}</p>}</div>
      </article>
    </div>
  );
}

const featureTitle = (title: string) => title === title.toUpperCase() ? titleCase(title).replace(/\b(Ai|Ui|Ux|Ciso|Soc|Html|Js)\b/g, (word) => word.toUpperCase()) : title;

function FeatureRows({ items }: { items: { title: string; description: string; image?: string; visual?: ReactNode }[] }) {
  return <div className="rf-feature-list">{items.map((item, i) => (
    <article key={item.title} className={`rf-feature${item.image || item.visual ? '' : ' rf-feature--text'}`}>
      <div className="rf-feature-copy"><span>{String(i + 1).padStart(2, '0')}</span><h4>{featureTitle(item.title)}</h4><p className="rf-text">{item.description}</p></div>
      {(item.image || item.visual) && <div className="rf-feature-media">{item.visual ?? <Frame src={item.image!} alt={featureTitle(item.title)} />}</div>}
    </article>
  ))}</div>;
}

type AccItem = { label: string; blocks: { label?: string; text: string }[]; image?: string; visual?: ReactNode };
// Pills in three columns; the first one starts open, every one opens and closes on click.
function Accordion({ items, tone = 'dark' }: { items: AccItem[]; tone?: 'dark' | 'red' | 'blue' }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  // Fill the columns left to right, like the reference: the open card stands alone in the first column.
  const cols: number[][] = [[0], [], []];
  items.slice(1).forEach((_, k) => cols[1 + (k % 2)].push(k + 1));
  const pill = (i: number) => {
    const it = items[i];
    const isOpen = open.has(i);
    return (
      <div key={i} className={`rf-pill${tone === 'red' ? ' rf-pill--red' : tone === 'blue' ? ' rf-pill--blue' : ''}${isOpen ? ' is-open' : ''}`}>
        <button type="button" aria-expanded={isOpen} onClick={() => toggle(i)}><span>{it.label}</span><Chevron /></button>
        {isOpen && (
          <div className="rf-pill-body">
            <div className="rf-inner">
              {it.blocks.map((b, k) => <span key={k} style={{ display: 'block', marginTop: k ? 14 : 0 }}>{b.label && <b>{b.label}</b>}<span>{b.text}</span></span>)}
              {it.image && <img src={it.image} alt={it.label} loading="lazy" decoding="async" />}
              {it.visual && <div style={{ height: 260, marginTop: 14 }}>{it.visual}</div>}
            </div>
          </div>
        )}
      </div>
    );
  };
  return (
    <div className="rf-acc">
      {cols.map((c, ci) => <div key={ci} className="rf-acc-col">{c.map(pill)}</div>)}
    </div>
  );
}

// The double-diamond style process diagram: a dark start box, one pastel diamond per phase with its steps,
// dashed connectors between phases and a dashed loop back to the first one.
const DD_FILLS = ['#dbe9fb', '#f1e5fd', '#e2f3ea', '#fdf0d9'];
function ProcessDiagram({ phases, start }: { phases: { name: string; steps: string[] }[]; start: string }) {
  const W = 1172, startW = 140, lead = startW + 56;
  const n = phases.length, gap = n > 2 ? 56 : 150;
  const D = Math.min(400, (W - lead - gap * (n - 1)) / n);
  const x0 = lead + (W - lead - (n * D + (n - 1) * gap)) / 2;
  const cy = D / 2 + 24, H = D + 70;
  const side = D / Math.SQRT2;
  const centers = phases.map((_, i) => x0 + i * (D + gap) + D / 2);
  // The step lists sit in a grid whose columns line up with the diamonds above them.
  const cols: number[] = [x0];
  phases.forEach((_, i) => { cols.push(D); if (i < n - 1) cols.push(gap); });
  cols.push(W - (x0 + n * D + (n - 1) * gap));
  const pct = (v: number) => `${(v / W) * 100}%`;
  return (
    <div className="rf-dd">
      <div style={{ minWidth: 880 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Process: ${phases.map((p) => p.name).join(', ')}`}>
          <defs>
            {centers.map((cx, i) => <clipPath key={i} id={`rf-dd-${i}`}><rect x={cx - side / 2} y={cy - side / 2} width={side} height={side} rx={32} transform={`rotate(45 ${cx} ${cy})`} /></clipPath>)}
            <marker id="rf-dd-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="#b7b7bc" strokeWidth="1.4" /></marker>
          </defs>
          <rect x="0" y={cy - startW / 2} width={startW} height={startW} rx="24" fill="#444446" />
          <text x={startW / 2} y={cy + 9} textAnchor="middle" fontSize="26" fill="#fff">{start}</text>
          <line x1={startW + 8} x2={centers[0] - D * 0.47} y1={cy} y2={cy} stroke="#c9c9ce" strokeWidth="1.6" strokeDasharray="4 5" />
          {centers.map((cx, i) => {
            const left = cx - D / 2, split = left + D * 0.36;
            return (
              <g key={i}>
                <rect x={cx - side / 2} y={cy - side / 2} width={side} height={side} rx={32} transform={`rotate(45 ${cx} ${cy})`} fill={DD_FILLS[i % DD_FILLS.length]} />
                <g clipPath={`url(#rf-dd-${i})`}><line x1={split} x2={split} y1={0} y2={H} stroke="#fff" strokeWidth="5" /></g>
                <text x={left + D * 0.215} y={cy + 11} textAnchor="middle" fontSize={D < 320 ? 28 : 34} fontWeight="300" fill="#2a2a2e">{String(i + 1).padStart(2, '0')}</text>
                <text x={split + D * 0.06} y={cy + 8} fontSize={D < 320 ? 21 : 26} fontWeight="500" fill="#2a2a2e">{phases[i].name.replace(/ Phase$/i, '')}</text>
                {i < n - 1 && [cy - D * 0.16, cy + D * 0.16].map((y) => <line key={y} x1={cx + D * 0.34} x2={centers[i + 1] - D * 0.34} y1={y} y2={y} stroke="#c9c9ce" strokeWidth="1.6" strokeDasharray="4 5" />)}
              </g>
            );
          })}
          {n > 1 && <path d={`M ${centers[n - 1] - D * 0.16} ${cy + D * 0.36} Q ${(centers[0] + centers[n - 1]) / 2} ${cy + D * 0.72} ${centers[0] + D * 0.18} ${cy + D * 0.34}`} fill="none" stroke="#b7b7bc" strokeWidth="1.5" strokeDasharray="14 10" markerEnd="url(#rf-dd-arrow)" />}
        </svg>
        <div style={{ display: 'grid', gridTemplateColumns: cols.map(pct).join(' '), marginTop: 8 }}>
          <div />
          {phases.map((ph, i) => (
            <Fragment key={i}>
              <ol className="rf-num" style={{ fontSize: 15, gap: 6, color: '#8a8a8e', paddingLeft: '1.4em' }}>{ph.steps.map((st, k) => <li key={k}>{st}</li>)}</ol>
              {i < n - 1 && <div />}
            </Fragment>
          ))}
          <div />
        </div>
      </div>
    </div>
  );
}

// A bar chart card in the reference style: red bars, bold values on top, labels underneath.
function BarCard({ title, bars, unit }: { title: string; bars: { label: string; value: number }[]; unit?: string }) {
  const max = Math.max(...bars.map((b) => b.value), 1);
  const bw = 44, gap = (300 - bars.length * bw) / (bars.length + 1);
  return (
    <div className="rf-chart">
      <h4>{title}</h4>
      <svg viewBox="0 0 300 250" role="img" aria-label={`${title}: ${bars.map((b) => `${b.label} ${b.value}${unit ? ' ' + unit : ''}`).join(', ')}`}>
        {bars.map((b, i) => {
          const h = Math.max(6, (b.value / max) * 160), x = gap + i * (bw + gap), y = 200 - h;
          return (
            <g key={b.label}>
              <rect x={x} y={y} width={bw} height={h} rx="6" fill="#e2393f" />
              <text x={x + bw / 2} y={y - 10} textAnchor="middle" fontSize="18" fontWeight="600" fill="#000">{b.value}</text>
              <text x={x + bw / 2} y={226} textAnchor="middle" fontSize="15" fill="#1d1d1f">{b.label}</text>
            </g>
          );
        })}
      </svg>
      {unit && <p className="rf-cap" style={{ marginTop: 4 }}>{unit}</p>}
    </div>
  );
}

// Files in /public resolve against the site's base path, so the video works under a GitHub Pages sub-path too.
// Images and videos live in the repo's root images/ and videos/ folders (../../ from here). Listing them with
// import.meta.glob makes Vite copy each file into dist and return its final URL, so GitHub Pages serves them.
// Anything not matched falls back to the site's base path (a public/ folder), which is how the local preview works.
// @ts-ignore: import.meta.glob is added by Vite at build time
const bundled = import.meta.glob(['../../images/deck/*.jpg', '../../images/soc-*.{jpg,png}', '../../images/museon-ia.png', '../../videos/soc-*.{mp4,jpg}'], { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const publicUrl = (path: string) => bundled[`../../${path}`] ?? `${((import.meta as any).env?.BASE_URL ?? '/').replace(/\/$/, '')}/${path}`;

function FinalVideo({ src, poster }: { src: string; poster?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="rf-frame rf-frame--gray" style={{ background: '#0c0c11', borderColor: '#0c0c11' }}>
      <video src={publicUrl(src)} poster={poster ? publicUrl(poster) : undefined} controls muted loop playsInline autoPlay={!reduce} preload="metadata" style={{ aspectRatio: '1280 / 800' }} />
    </div>
  );
}

// One big workspace screenshot with numbered pins for its five parts, then the two ideas behind it in an open strip.
function WorkspaceMap({ w }: { w: { src: string; alt: string; pins: { n: number; label: string; x: number; y: number }[]; values: { title: string; lead: string; text: string }[] } }) {
  return (
    <>
      <figure className="rf-ws">
        <Zoomable w={1600} caption="The Cases list with the agent panel open, its five parts pinned">
          <div className="rf-ws-shot">
            <img src={publicUrl(w.src)} alt={w.alt} loading="lazy" decoding="async" />
            {w.pins.map((pin) => (
              <span key={pin.n} className="rf-ws-pin" style={{ left: `${pin.x}%`, top: `${pin.y}%` }} aria-hidden="true">{pin.n}</span>
            ))}
          </div>
        </Zoomable>
        <figcaption className="rf-ws-legend">
          {w.pins.map((pin) => <span key={pin.n}><b>{pin.n}</b>{pin.label}</span>)}
        </figcaption>
      </figure>
      <div className="rf-ws-values">
        {w.values.map((v, i) => (
          <div key={v.title}>
            <h4><span>{String(i + 1).padStart(2, '0')}</span>{v.title}</h4>
            <p><b>{v.lead}</b> {v.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

// Zoomable: any dense visual (a screenshot with its pins, a specimen) opens in a lightbox on the same page.
// The same children render inside the lightbox, so pins stay aligned at every zoom. `w` is the content's width at 100%.
// Arrow keys step through every zoomable on the page; Esc, the Close button or a click on the backdrop return to the
// exact scroll position, because the page behind is only locked, never scrolled.
function Zoomable({ w, caption, fit = false, children }: { w: number; caption: string; fit?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true); } };
  return (
    <>
      <div ref={trigger} className={`rf-zoom${fit ? ' rf-zoom--fit' : ''}`} data-zoom="" role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`Expand view: ${caption}`}
        onClick={() => setOpen(true)} onKeyDown={onKey}>
        {children}
        <span className="rf-zoom-pill" aria-hidden="true">⤢ Expand view</span>
      </div>
      {open && createPortal(<Lightbox w={w} caption={caption} trigger={trigger} onClose={() => setOpen(false)}>{children}</Lightbox>, document.body)}
    </>
  );
}

type ZoomMode = 'fit' | 1 | 1.5;
function Lightbox({ w, caption, trigger, onClose, children }: { w: number; caption: string; trigger: { current: HTMLDivElement | null }; onClose: () => void; children: ReactNode }) {
  const [mode, setMode] = useState<ZoomMode>('fit');
  const [h, setH] = useState(0);
  const [view, setView] = useState({ w: innerWidth, h: innerHeight });
  const inner = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const pan = useRef<{ x: number; y: number; l: number; t: number; moved: boolean } | null>(null);
  const reduce = useReducedMotion();
  const all = [...document.querySelectorAll<HTMLElement>('[data-zoom]')];
  const at = trigger.current ? all.indexOf(trigger.current) : -1;

  const step = (d: number) => {
    const next = all[(at + d + all.length) % all.length];
    if (!next || next === trigger.current) return;
    onClose();
    window.setTimeout(() => next.click(), 0);
  };
  useEffect(() => {
    const root = document.documentElement;
    const gap = innerWidth - root.clientWidth;
    const prev = { o: root.style.overflow, p: root.style.paddingRight };
    root.style.overflow = 'hidden'; root.style.paddingRight = `${gap}px`;
    box.current?.querySelector<HTMLElement>('.rf-lb-close')?.focus();
    const resize = () => setView({ w: innerWidth, h: innerHeight });
    addEventListener('resize', resize);
    const ro = new ResizeObserver(() => setH(inner.current?.offsetHeight ?? 0));
    if (inner.current) ro.observe(inner.current);
    const back = trigger.current;
    return () => {
      root.style.overflow = prev.o; root.style.paddingRight = prev.p;
      removeEventListener('resize', resize); ro.disconnect();
      if (back && document.contains(back) && !document.querySelector('.rf-lb')) back.focus({ preventScroll: true });
    };
  }, []);

  const fit = h ? Math.min(1.25, (view.w * 0.92) / w, (view.h - 140) / h) : Math.min(1, (view.w * 0.92) / w);
  const scale = mode === 'fit' ? fit : mode;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'ArrowRight' && all.length > 1) { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft' && all.length > 1) { e.preventDefault(); step(-1); }
    else if (e.key === 'Tab') {
      const f = [...(box.current?.querySelectorAll<HTMLElement>('button') ?? [])];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };
  return (
    <div ref={box} className={`rf rf-lb${reduce ? '' : ' is-anim'}`} role="dialog" aria-modal="true" aria-label={caption} onKeyDown={onKeyDown}>
      <div className="rf-lb-bar">
        {all.length > 1 && (
          <div className="rf-lb-nav">
            <button type="button" onClick={() => step(-1)} aria-label="Previous visual">←</button>
            <span>{at + 1} / {all.length}</span>
            <button type="button" onClick={() => step(1)} aria-label="Next visual">→</button>
          </div>
        )}
        <div className="rf-lb-zoom" role="group" aria-label="Zoom">
          {(['fit', 1, 1.5] as ZoomMode[]).map((m) => (
            <button key={String(m)} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{m === 'fit' ? 'Fit' : `${m * 100}%`}</button>
          ))}
        </div>
        <button type="button" className="rf-lb-close" onClick={onClose}>✕ Close <kbd>Esc</kbd></button>
      </div>
      <div ref={stage} className={`rf-lb-stage${mode === 'fit' ? '' : ' is-zoomed'}`}
        onClick={(e) => { if (e.target === e.currentTarget && !pan.current?.moved) onClose(); }}
        onPointerDown={(e) => { if (mode === 'fit' || e.pointerType !== 'mouse' || !stage.current) return; pan.current = { x: e.clientX, y: e.clientY, l: stage.current.scrollLeft, t: stage.current.scrollTop, moved: false }; }}
        onPointerMove={(e) => { const p = pan.current; if (!p || !stage.current) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (Math.abs(dx) + Math.abs(dy) > 4) p.moved = true; stage.current.scrollLeft = p.l - dx; stage.current.scrollTop = p.t - dy; }}
        onPointerUp={() => { window.setTimeout(() => { pan.current = null; }, 0); }}>
        <div className="rf-lb-sizer" style={{ width: w * scale, height: h * scale }}
          onClick={() => { if (mode === 'fit') setMode(1); }}>
          <div ref={inner} className="rf-lb-inner" style={{ width: w, transform: `scale(${scale})` }}>{children}</div>
        </div>
      </div>
      <p className="rf-lb-cap">{caption}<span> · Esc or click outside to return</span></p>
    </div>
  );
}

// The Policies screen, large, with a single annotation on the approval setting.
function PolicyShot() {
  return (
    <figure className="rf-pol">
      <Zoomable w={1490} caption="Policies: what the agent may do, per action and asset group">
        <div className="rf-ws-shot">
          <img src={publicUrl('images/soc-policies.jpg')} alt="The Policies screen: for each action, whether the agent may act alone, must ask first, or may not act, with its confidence threshold." loading="lazy" decoding="async" />
          <span className="rf-pol-ring" style={{ left: '65.2%', top: '48.6%' }} aria-hidden="true" />
        </div>
      </Zoomable>
      <figcaption className="rf-pol-note" style={{ top: '48.6%' }}>
        <b>Ask me first</b>
        The agent proposes the action and waits for a person to approve it.
      </figcaption>
    </figure>
  );
}

// The agent panel as one tall crop with numbered pins, the legend beside it.
type PanelPin = { n: number; label: string; text: string; x: number; y: number };
function AgentPanelMap({ a }: { a: { src: string; alt: string; pins: PanelPin[] } }) {
  return (
    <figure className="rf-ap">
      <Zoomable w={478} caption="The agent panel explaining a verdict, its four parts pinned">
        <div className="rf-ws-shot rf-ap-shot">
          <img src={publicUrl(a.src)} alt={a.alt} loading="lazy" decoding="async" />
          {a.pins.map((pin) => <span key={pin.n} className="rf-ws-pin" style={{ left: `${pin.x}%`, top: `${pin.y}%` }} aria-hidden="true">{pin.n}</span>)}
        </div>
      </Zoomable>
      <figcaption>
        <ol className="rf-ap-legend">
          {a.pins.map((pin) => <li key={pin.n}><b>{pin.n}</b><div><h4>{pin.label}</h4><p>{pin.text}</p></div></li>)}
        </ol>
      </figcaption>
    </figure>
  );
}

// The console's real tokens as a compact specimen: colour, type and spacing, and a few components drawn from them.
type Swatch = { name: string; hex: string };
type SystemData = { surfaces: Swatch[]; status: Swatch[]; fonts: { name: string; use: string; css: string }[]; scale: number[]; spacing: number[]; motion: string };
function SystemSpec({ d }: { d: SystemData }) {
  return (
    <div className="rf-ds">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500&family=Geist:wght@400&family=JetBrains+Mono:wght@400&display=swap" />
      <div>
        <h4><span>01</span>Colour</h4>
        <div className="rf-ds-ramp">{d.surfaces.map((c) => <div key={c.hex} style={{ background: c.hex }}><span>{c.name}</span><code>{c.hex}</code></div>)}</div>
        <ul className="rf-ds-status">{d.status.map((c) => <li key={c.hex}><i style={{ background: c.hex }} />{c.name}<code>{c.hex}</code></li>)}</ul>
      </div>
      <div>
        <h4><span>02</span>Type and spacing</h4>
        <ul className="rf-ds-fonts">{d.fonts.map((f) => <li key={f.name}><span style={{ fontFamily: f.css }}>{f.name}</span><small>{f.use}</small></li>)}</ul>
        <p className="rf-ds-row"><small>Type</small>{d.scale.length} steps, {d.scale[0]} to {d.scale[d.scale.length - 1]} px</p>
        <p className="rf-ds-row"><small>Space</small>{d.spacing.join(' · ')} px</p>
        <p className="rf-ds-row"><small>Motion</small>{d.motion}</p>
      </div>
      <div>
        <h4><span>03</span>Components</h4>
        <div className="rf-ds-kit">
          <div className="rf-ds-sev"><span style={{ color: '#ff3d71' }}>Critical</span><span style={{ color: '#ec835a' }}>High</span><span style={{ color: '#f2b23f' }}>Medium</span><span style={{ color: '#a3a9bb' }}>Low</span></div>
          <div className="rf-ds-line"><span className="rf-ds-chip">Severity ▾</span><span className="rf-ds-chip is-on">7 d</span><span className="rf-ds-exec">EXECUTED</span></div>
          <div className="rf-ds-field"><small>CONFIDENCE</small>92%</div>
          <div className="rf-ds-line"><span className="rf-ds-btn">Challenge verdict</span><span className="rf-ds-btn is-primary">Review and decide</span></div>
        </div>
      </div>
    </div>
  );
}

// Personas as a quiet editorial note: text tabs, a pull-quote, then who they are and what they need.
function PersonaTabs({ personas }: { personas: any[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const pick = (e: Event) => setActive((e as CustomEvent<number>).detail);
    window.addEventListener('rf-persona', pick);
    return () => window.removeEventListener('rf-persona', pick);
  }, []);
  const u = personas[active];
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + personas.length) % personas.length;
    setActive(next);
    document.getElementById(`rf-ptab-${next}`)?.focus();
  };
  // Images above the target load lazily while the page scrolls and push it down, so re-aim until it holds still.
  const jump = () => {
    const target = document.querySelector(`.rf-pbadge[data-persona="${u.name}"]`)?.closest('.rf-sub') as HTMLElement | null;
    if (!target) return;
    target.querySelectorAll('img[loading="lazy"]').forEach((img) => img.setAttribute('loading', 'eager'));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    let tries = 0;
    const settle = () => {
      const off = target.getBoundingClientRect().top - 104;
      if (Math.abs(off) > 8 && tries++ < 6) { target.scrollIntoView({ behavior: tries > 3 ? 'auto' : 'smooth', block: 'start' }); setTimeout(settle, 700); }
    };
    setTimeout(settle, 900);
  };
  // The title of the first section designed for this persona, read from the page so the link always names it right.
  const [screen, setScreen] = useState<string | null>(null);
  useEffect(() => {
    const sub = document.querySelector(`.rf-pbadge[data-persona="${u.name}"]`)?.closest('.rf-sub');
    setScreen(sub?.querySelector('h3')?.textContent ?? null);
  }, [u.name]);
  return (
    <div className="rf-pe">
      <div id="rf-personas" className="rf-ptabs" role="tablist" aria-label="User personas" onKeyDown={onKey}>
        {personas.map((x, i) => (
          <button key={x.name} id={`rf-ptab-${i}`} role="tab" type="button" aria-selected={i === active} aria-controls="rf-ppanel" tabIndex={i === active ? 0 : -1} className="rf-ptab" onClick={() => setActive(i)}>
            {x.name}{x.short && <span> · {x.short}</span>}
          </button>
        ))}
      </div>
      <article id="rf-ppanel" role="tabpanel" aria-labelledby={`rf-ptab-${active}`} className="rf-pe-panel" key={u.name}>
        <div className="rf-pe-row rf-pe-hero">
          <header className="rf-pe-head">
            <span className="rf-pe-avatar" aria-hidden="true">{u.name.charAt(0)}</span>
            <div>
              <p className="rf-pe-name">{u.name}</p>
              <p className="rf-pe-role">{u.role}</p>
            </div>
          </header>
          <blockquote className="rf-pe-quote">“{u.quote}”</blockquote>
        </div>
        <div className="rf-pe-row rf-pe-body">
          <div>
            <h4 className="rf-pe-label">{u.pronoun ? `Who ${u.pronoun} is` : `About ${u.name}`}</h4>
            <p className="rf-pe-about">{u.about ?? u.bio}</p>
          </div>
          <div>
            <h4 className="rf-pe-label">{u.pronoun ? `What ${u.pronoun} needs` : `What ${u.name} needs`}</h4>
            <ul className="rf-pe-needs">
              {(u.wants ?? u.needs.map((n: string) => ({ text: n }))).map((w: { lead?: string; text: string }) => (
                <li key={w.text}>{w.lead && <b>{w.lead}: </b>}{w.text}</li>
              ))}
            </ul>
          </div>
        </div>
        <button type="button" className="rf-pe-jump" onClick={jump}>
          Where this shows up in the UI <span aria-hidden="true">→</span> {screen ?? `${u.name}'s screens`}
        </button>
      </article>
    </div>
  );
}

// "Designed for" badge: ties a screen back to the persona whose need it answers; clicking opens that persona.
function PersonaBadge({ personas, name, need }: { personas: any[]; name: string; need: string }) {
  const i = personas.findIndex((x) => x.name === name);
  if (i < 0) return null;
  const open = () => {
    window.dispatchEvent(new CustomEvent('rf-persona', { detail: i }));
    document.getElementById('rf-personas')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  return (
    <button type="button" className="rf-pbadge" data-persona={name} onClick={open} aria-label={`Designed for ${name}: ${need}. Show ${name}'s persona`}>
      <span className="rf-avatar rf-avatar--sm" aria-hidden="true">{name.charAt(0)}</span>
      <span><b>Designed for {name}</b><small>{need}</small></span>
    </button>
  );
}

function CaseShell({ p, sections }: { p: any; sections: { title: string; body: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const shell = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLElement>(null);
  useEffect(() => {
    setActive(0);
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nodes = shell.current?.querySelectorAll<HTMLElement>('.rf-sec') ?? [];
        const nav = index.current;
        const stickyTop = shell.current ? parseFloat(getComputedStyle(shell.current).getPropertyValue('--rf-sticky-top')) || 104 : 104;
        const threshold = nav && window.innerWidth <= 1250 ? stickyTop + nav.offsetHeight + 24 : stickyTop + 28;
        let current = 0;
        nodes.forEach((node, i) => { if (node.getBoundingClientRect().top <= threshold) current = i; });
        setActive(current);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (shell.current) observer?.observe(shell.current);
    update();
    return () => { cancelAnimationFrame(raf); observer?.disconnect(); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [p.id, sections.length]);
  useEffect(() => {
    const nav = index.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !link || window.innerWidth > 1250) return;
    const a = link.getBoundingClientRect(), b = nav.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) nav.scrollLeft += a.left - b.left - 12;
  }, [active]);
  return (
    <div className="rf rf-editorial" ref={shell}>
      <style>{rfCss}</style>
      <div className="rf-layout">
        <nav ref={index} className="rf-index" aria-label="Case study sections">
          <p className="rf-index-label">On this page</p>
          <ol className="rf-index-list">{sections.map((s, i) => <li key={s.title}><a className="rf-index-link" href={`#${sectionId(i)}`} aria-current={active === i ? 'location' : undefined} onClick={(e) => { e.preventDefault(); const target = document.getElementById(sectionId(i)); if (!target) return; setActive(i); target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }}><span>{String(i + 1).padStart(2, '0')}</span>{s.title}</a></li>)}</ol>
        </nav>
        <div className="rf-content">
          {sections.map((s, i) => <Section key={`${p.id}-${s.title}`} n={i} title={s.title}>{s.body}</Section>)}
          <div className="rf-end">
            <p className="rf-end-title">Thank you for watching</p>
            {p.timeline?.toLowerCase().includes('ongoing') && <p className="rf-end-wip">Work in progress — the platform is still being built...</p>}
            <div className="rf-end-links">
              <Link to="/#work" className="rf-back">Back to projects</Link>
              {p.nextProject && <Link to={p.nextProject.link} className="rf-next">Next: {titleCase(p.nextProject.title)} →</Link>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SitemapSub({ sitemap }: { sitemap: any }) {
  const title = sitemap.title ?? 'Sitemap';
  return (
    <Sub title={title} intro={sitemap.caption}>
      <Zoomable w={sitemap.zoomWidth ?? 1200} caption={sitemap.caption ?? title} fit>
        <div className="rf-sitemap"><img src={publicUrl(sitemap.src)} alt={sitemap.alt ?? 'Sitemap of the SOC analyst console'} loading="lazy" decoding="async" /></div>
      </Zoomable>
    </Sub>
  );
}

/* ------------------------------------------------------------------ SOC story
   The SOC page reads as one story: where it started, five numbered problems, the question,
   the idea, then screens that each say which problem they answer and which persona they serve. */

function Answers({ problems, ids }: { problems: any[]; ids: string[] }) {
  return (
    <div className="rf-answers">
      <p className="rf-eyebrow">Answers</p>
      <ul>
        {ids.map((id) => {
          const pr = problems.find((x) => x.n === id);
          return pr ? <li key={id}><span>{id}</span>{pr.title}</li> : null;
        })}
      </ul>
    </div>
  );
}

function ToolSprawl() {
  const tools: [string, string][] = [['Endpoint protection', 'EDR'], ['Threat intelligence', 'Feeds'], ['Security information', 'SIEM'], ['Ticketing', 'Tickets']];
  return (
    <div className="rf-sprawl" role="img" aria-label="Four separate security tools, each with its own login, handled by hand by one analyst">
      <div className="rf-sprawl-tools">
        {tools.map(([name, tag]) => (
          <div key={name} className="rf-win">
            <div className="rf-win-bar"><i /><i /><i /><span>{tag}</span></div>
            <p>{name}</p>
            <span className="rf-win-login">Own login</span>
            <b /><b /><b style={{ width: '55%' }} />
          </div>
        ))}
      </div>
      <svg className="rf-sprawl-join" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
        {[125, 375, 625, 875].map((x) => <path key={x} d={`M${x} 0 V32 H500`} />)}
        <path d="M500 32 V64" />
      </svg>
      <div className="rf-sprawl-analyst">
        <span className="rf-avatar rf-avatar--sm" aria-hidden="true">A</span>
        <div><b>One analyst</b><small>switching between all of them, by hand</small></div>
      </div>
      <div className="rf-sprawl-tasks">
        {['Same fact, pulled from 3 places', 'Same checklist, every new customer', 'Alerts triaged one at a time'].map((t) => <span key={t}>{t}</span>)}
      </div>
    </div>
  );
}

function ProblemList({ items }: { items: { n: string; title: string; text: string }[] }) {
  return (
    <ol className="rf-problems">
      {items.map((pr) => (
        <li key={pr.n}>
          <span className="rf-problems-n">{pr.n}</span>
          <h4>{pr.title}</h4>
          <p className="rf-text">{pr.text}</p>
        </li>
      ))}
    </ol>
  );
}

function RequestFlow() {
  const steps = [
    { k: 'Request', t: '“Look into this alert”', d: 'Briefed like a colleague, in plain language.' },
    { k: 'Coordinator', t: 'Main orchestrator', d: 'Understands the request and picks who does it.' },
    { k: 'Specialists', t: 'Narrow agents', d: 'Triage, onboarding, threat intel, compliance: one job each.' },
    { k: 'Policy gate', t: 'Your rules', d: 'Every action is checked against its autonomy level.' },
    { k: 'Tools', t: 'EDR · SIEM · Intel · Tickets', d: 'The existing tools, called on the analyst’s behalf.' },
  ];
  return (
    <div className="rf-flow">
      <ol className="rf-flow-steps">
        {steps.map((st, i) => (
          <li key={st.k}>
            <span className="rf-flow-k">{String(i + 1).padStart(2, '0')} · {st.k}</span>
            <p className="rf-flow-t">{st.t}</p>
            <p className="rf-flow-d">{st.d}</p>
          </li>
        ))}
      </ol>
      <p className="rf-flow-watch"><span aria-hidden="true" />Visible to the analyst at every step: which tool was called, what it found, what was decided.</p>
    </div>
  );
}

// "What we heard -> what changed", as an open ledger: hairlines only, quotes left (55%), changes right (45%), rows grouped by area. Filter pills appear when the quotes come from more
// than one role; roles that appear only once are grouped as "Other roles".
type Quote = { who: string; quote: string; change: string; area?: string };
function QuoteTable({ items }: { items: Quote[] }) {
  const counts = items.reduce<Record<string, number>>((m, it) => ({ ...m, [it.who]: (m[it.who] ?? 0) + 1 }), {});
  const group = (who: string) => (counts[who] > 1 ? who : 'Other roles');
  const groups = [...new Set(items.map((it) => group(it.who)))];
  const [pick, setPick] = useState('All');
  const shown = pick === 'All' ? items : items.filter((it) => group(it.who) === pick);
  const plural = (g: string) => (g === 'Other roles' ? g : `${g}s`);
  return (
    <div className="rf-qt">
      {groups.length > 1 && (
        <div className="rf-qt-pills" role="group" aria-label="Filter quotes by role">
          {['All', ...groups].map((g) => (
            <button key={g} type="button" aria-pressed={pick === g} onClick={() => setPick(g)}>
              {g === 'All' ? 'All' : plural(g)} <span>{g === 'All' ? items.length : items.filter((it) => group(it.who) === g).length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="rf-qt-table" role="table" aria-label="What we heard and what changed">
        <div className="rf-qt-row rf-qt-head" role="row">
          <span role="columnheader">What we heard</span>
          <span role="columnheader">What changed in the product</span>
        </div>
        {shown.map((it, i) => (
          <Fragment key={it.quote}>
            {it.area && it.area !== shown[i - 1]?.area && (
              <div className="rf-qt-area" role="row"><span role="cell">{it.area}</span></div>
            )}
            <div className="rf-qt-row" role="row">
              <div role="cell"><blockquote>“{it.quote}”</blockquote><p className="rf-qt-who">{it.who}</p></div>
              <p role="cell" className="rf-qt-change"><span aria-hidden="true">→</span>{it.change}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

// Card sort findings, stacked beside the deck: number, short title, two or three lines.
function Findings({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="rf-findings">
      {items.map((f, i) => (
        <div key={f.title}>
          <h4><span>{String(i + 1).padStart(2, '0')}</span>{f.title}</h4>
          <p>{f.text}</p>
        </div>
      ))}
    </div>
  );
}

// The workshop card sort, playable: drag a card, click the buttons or use the arrow keys (when the deck has focus).
type DeckCard = { name: string; src: string };
function SortDeck({ cards }: { cards: DeckCard[] }) {
  const [i, setI] = useState(0);
  const [last, setLast] = useState<{ card: DeckCard; vote: 'use' | 'skip' } | null>(null);
  const [dx, setDx] = useState(0);
  const [out, setOut] = useState<'use' | 'skip' | null>(null);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const reduce = useReducedMotion();
  const vote = (v: 'use' | 'skip') => {
    if (out || i >= cards.length) return;
    const card = cards[i];
    setOut(v);
    window.setTimeout(() => { setLast({ card, vote: v }); setI((n) => n + 1); setOut(null); setDx(0); }, reduce ? 0 : 240);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); vote('use'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); vote('skip'); }
  };
  const done = i >= cards.length;
  const f = Math.min(1, Math.abs(dx) / 110);
  return (
    <div className="rf-deck" tabIndex={0} onKeyDown={onKey} aria-label="Card sort: right arrow for I use it, left arrow for I don't">
      <div className="rf-deck-stage">
        {done ? (
          <div className="rf-deck-done">
            <p>You've sorted all {cards.length} cards.</p>
            <button type="button" onClick={() => { setI(0); setLast(null); }}>Start over</button>
          </div>
        ) : (
          [2, 1, 0].map((depth) => {
            const c = cards[i + depth];
            if (!c) return null;
            const top = depth === 0;
            const lift = depth - (out ? 1 : f);
            const transform = top
              ? out ? `translate(${out === 'use' ? 120 : -120}%, 0) rotate(${out === 'use' ? 18 : -18}deg)` : `translate(${dx}px, 0) rotate(${dx / 22}deg)`
              : `translateY(${10 * lift}px) scale(${1 - 0.05 * lift})`;
            return (
              <div key={c.name} className={`rf-deck-card${top ? ' is-top' : ''}`} style={{ transform, zIndex: 10 - depth, transition: drag.current && top ? 'none' : 'transform 240ms ease-out, opacity 240ms ease-out', opacity: top && out ? 0 : 1 }}
                onPointerDown={top ? (e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, id: e.pointerId }; } : undefined}
                onPointerMove={top ? (e) => { if (drag.current) setDx(e.clientX - drag.current.x); } : undefined}
                onPointerUp={top ? () => { drag.current = null; if (Math.abs(dx) > 110) vote(dx > 0 ? 'use' : 'skip'); else setDx(0); } : undefined}
                onPointerCancel={top ? () => { drag.current = null; setDx(0); } : undefined}>
                <img src={publicUrl(c.src)} alt={top ? `Card: ${c.name}` : ''} draggable={false} loading={depth > 1 ? 'lazy' : 'eager'} decoding="async" />
                {top && dx > 0 && <span className="rf-deck-stamp is-use" style={{ opacity: f }}>I USE IT</span>}
                {top && dx < 0 && <span className="rf-deck-stamp is-skip" style={{ opacity: f }}>I DON'T</span>}
              </div>
            );
          })
        )}
      </div>
      <div className="rf-deck-controls">
        <button type="button" onClick={() => vote('skip')} disabled={done}>← Don't use</button>
        <span className="rf-deck-count">{Math.min(i + 1, cards.length)} / {cards.length}</span>
        <button type="button" onClick={() => vote('use')} disabled={done}>Use it →</button>
      </div>
      <p className="rf-deck-result" aria-live="polite">
        {last ? <>{last.card.name}: <b>{last.vote === 'use' ? 'I use it' : "I don't"}</b></> : 'Swipe right if you would use the card, left if not.'}
      </p>
    </div>
  );
}

function socSections(p: any, forPersona: (name: string, need: string) => ReactNode) {
  const answers = (...ids: string[]) => <Answers problems={p.problems} ids={ids} />;
  const side = (a: ReactNode, b?: ReactNode) => <div className="rf-aside-stack">{a}{b}</div>;
  const ca = p.conversationalAgent, ci = p.cisoInterface, kf = p.keyFunctions;
  const phases = p.processMap.map((ph: any) => ({ name: ph.phase, steps: ph.steps as string[] }));
  return [
    {
      title: 'Summary',
      body: (
        <>
          {p.productMoment && (
            <Sub title={p.productMoment.title} intro={p.productMoment.intro}>
              <FinalVideo src={p.finalVideo.src} poster={p.finalVideo.poster} />
              <p className="rf-cap">{p.finalVideo.caption}</p>
            </Sub>
          )}
          <div className="rf-cards">
            <div className="rf-card"><h4>Context</h4><p className="rf-text">{p.problem}</p></div>
            <div className="rf-card"><h4>Goal</h4><p className="rf-text">{p.goal ?? p.question}</p></div>
            <div className="rf-card"><h4>Contribution <em>ongoing</em></h4><Checklist items={p.contribution.map((c: any) => c.title)} /></div>
          </div>
          <Sub title="What I did" intro={p.disclosure}>
            <div className="rf-cards">
              {p.contribution.map((c: any) => <div key={c.title} className="rf-card"><h4>{c.title}</h4><p className="rf-text">{c.description}</p></div>)}
            </div>
          </Sub>
        </>
      ),
    },
    {
      title: 'The Problem',
      body: (
        <>
          <Sub title="Where it started" intro={p.problemIntro}><ToolSprawl /></Sub>
          <Sub title="Who it is for" intro="Two roles, two decisions. Three workshop participants as personas, names changed and companies left out: pick one for the full profile.">
            <div className="rf-cards rf-cards--2">{p.audiences.map((a: any) => <div key={a.title} className="rf-card"><h4>{a.title}</h4><p className="rf-text">{a.description}</p></div>)}</div>
            <div className="rf-personas-gap" />
            <PersonaTabs personas={p.personas} />
          </Sub>
          <Sub title="Five problems to solve" intro="What analysts and security leaders told us in the workshops. Every screen later answers at least one."><ProblemList items={p.problems} /></Sub>
        </>
      ),
    },
    {
      title: 'Research',
      body: (
        <>
          <Sub title="Session 1: build your own console" intro={p.testing.description}>
            {p.testing.steps && (
              <ol className="rf-steps">
                {p.testing.steps.map((st: { title: string; text: string }, i: number) => (
                  <li key={st.title}><h4><span>{String(i + 1).padStart(2, '0')}</span>{st.title}</h4><p>{st.text}</p></li>
                ))}
              </ol>
            )}
            {p.testing.deck && (
              <div className="rf-split">
                <figure className="rf-deckfig">
                  <SortDeck cards={p.testing.deck.cards} />
                  <figcaption className="rf-cap">{p.testing.deck.caption}</figcaption>
                </figure>
                {p.testing.findings && <Findings items={p.testing.findings} />}
              </div>
            )}
            {p.feedback1 && <QuoteTable items={p.feedback1} />}
          </Sub>
          <p className="rf-cap">Quotes are translated from Italian and shortened. Names and companies are left out.</p>
          <Sub title="How the work ran" intro="From the first co-design webinar to developer handoff."><ProcessDiagram start="Problem" phases={phases} /></Sub>
        </>
      ),
    },
    {
      title: 'The Solution',
      body: (
        <>
          <Sub title="An AI layer across the tools" intro={p.solution} aside={side(answers('01', '02', '03'))}><RequestFlow /></Sub>
          {p.roleLogin && (
            <Sub title="Two ways in" intro={p.roleLogin.caption} aside={side(answers('05'))}>
              <FinalVideo src={p.roleLogin.src} poster={p.roleLogin.poster} />
            </Sub>
          )}
        </>
      ),
    },
    {
      title: 'Design',
      body: (
        <>
          {p.sitemap && <SitemapSub sitemap={p.sitemap} />}
          {p.workspace ? (
            <Sub title="One workspace, nothing hidden" intro={p.workspace.intro} aside={side(answers('01', '04'))}>
              <WorkspaceMap w={p.workspace} />
            </Sub>
          ) : (
            <Sub title="One workspace, nothing hidden" intro={kf.description} aside={side(answers('01', '04'))}>
              <div className="rf-cards rf-cards--2">
                {kf.functions.map((fn: any) => (
                  <div key={fn.title} className="rf-card rf-kf">
                    <h4>{titleCase(fn.title)}</h4>
                    <p className="rf-text">{fn.description}</p>
                    <div className="rf-kf-visual">{fn.visual === 'chip' ? <CentralizedChip /> : <img src={fn.image} alt={titleCase(fn.title)} loading="lazy" decoding="async" />}</div>
                  </div>
                ))}
              </div>
            </Sub>
          )}
          <Sub title={ca.title} intro={ca.description} aside={side(answers('04'), forPersona('Davide', 'Attack, activity and exposure in one live picture'))}>
            {ca.panel ? <AgentPanelMap a={ca.panel} /> : (
              <>
                <Frame src={ca.image} alt="Persistent workspace" gray pad />
                <div style={{ marginTop: 32 }}><Insights items={ca.features.map((f: any) => ({ title: f.title, text: f.description }))} /></div>
              </>
            )}
          </Sub>
          <Sub title="One queue, four ways to classify it" intro="Switching the classification system changes the labels on each case; the queue stays the same. Try it below." aside={side(answers('02'), forPersona('Stefano', 'Cases mapped straight to NIS2 and national frameworks'))}>
            <Screen><TaxonomyQueue /></Screen>
          </Sub>
          <Sub title="How far the agent goes">
            <PolicyShot />
            <div className="rf-cols rf-after">
              <div className="rf-text"><p>Every request passes a policy gate. Each asset group has its own autonomy level per action.</p></div>
              <div>{side(answers('04'))}</div>
            </div>
          </Sub>
          <Sub title={ci.title} intro="A browser extension for CISOs and executives: suggested questions, urgent decisions and reports on request, without opening the analyst console." aside={side(answers('05'), forPersona('Elena', 'Reports and decisions without the console'))}>
            <Screen><CisoPlugin /></Screen>
          </Sub>
        </>
      ),
    },
    {
      title: 'Design System',
      body: p.system && (
        <Sub title={p.system.title} intro={p.system.intro} aside={side(answers('01', '04'))}>
          <Zoomable w={1172} caption="The console's tokens and components"><SystemSpec d={p.system} /></Zoomable>
        </Sub>
      ),
    },
    {
      title: 'Iterations',
      body: (
        <>
          {p.feedback && (
            <Sub title="Session 2: the CISO plugin and the console" intro="We demoed both ways in to security leaders and analysts. Here is what they challenged, and how the product changed.">
              <QuoteTable items={p.feedback} />
            </Sub>
          )}
          <p className="rf-cap">Quotes are translated from Italian and shortened. Names and companies are left out.</p>
        </>
      ),
    },
    {
      title: 'Takeaways',
      body: (
        <>
          {p.reflection
            ? <Sub><div className="rf-reflection">{p.reflection.map((t: string, i: number) => <p key={i}>{t}</p>)}</div></Sub>
            : <Sub intro={p.takeaways} />}
        </>
      ),
    },
  ];
}

// The SOC screens are real snapshots of the product; they sit in the same frames as every other image.
const Screen = ({ children }: { children: ReactNode }) => <div>{children}</div>;

function CaseStudy({ project }: { project: any }) {
  const p = project;
  const sections: { title: string; body: ReactNode }[] = [];
  const forPersona = (name: string, need: string) => (p.personas ? <PersonaBadge personas={p.personas} name={name} need={need} /> : null);
  if (p.id === 'soc') return <CaseShell p={p} sections={socSections(p, forPersona)} />;

  // ---------------------------------------------------------------- Summary
  const goals: string[] = p.howMightWe ? p.howMightWe.map((q: string) => `How might we ${q}`) : p.howMightWe2 ?? p.researchObjectives ?? [];
  const results: string[] = p.conversionRate ? p.conversionRate.metrics.map((m: any) => `${m.value} ${m.label.toLowerCase()}`)
    : p.contribution ? p.contribution.map((c: any) => c.title)
    : p.keyFunctions ? p.keyFunctions.functions.map((f: any) => titleCase(f.title))
    : p.responsibilities ? p.responsibilities.map((r: any) => r.title) : [];
  const context = paragraphs(p.problem);
  sections.push({
    title: 'Summary',
    body: (
      <>
        {p.id === 'museon' && <Sub title="Try Museon"><MuseonApp /></Sub>}
        {p.id !== 'museon' && (p.interfaceImage || p.bannerImage) && <Sub title="Product preview"><Frame src={p.interfaceImage ?? p.bannerImage} alt={`${p.title} interface preview`} /></Sub>}
        <div className="rf-cards" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, 220px), 1fr))` }}>
          {context.length > 0 && <div className="rf-card"><h4>Context</h4><div className="rf-text">{context.map((t: string, i: number) => <p key={i}>{t}</p>)}</div></div>}
          {goals.length > 0 && <div className="rf-card"><h4>Goals</h4><ol className="rf-ol">{goals.map((g, i) => <li key={i}>{g}</li>)}</ol></div>}
          {results.length > 0 && <div className="rf-card"><h4>{p.conversionRate ? "Simulated results" : "Project output"}{p.timeline && <em>{p.timeline.toLowerCase()}</em>}</h4><Checklist items={results} /></div>}
        </div>
        {p.contribution && (
          <Sub title="What I did" intro={p.disclosure}>
            <div className="rf-cards">
              {p.contribution.map((c: any) => <div key={c.title} className="rf-card"><h4>{c.title}</h4><p className="rf-text">{c.description}</p></div>)}
            </div>
          </Sub>
        )}
        {p.video && <div className="rf-frame"><video src={p.video} controls playsInline preload="metadata" /></div>}
      </>
    ),
  });

  // ---------------------------------------------------------------- Design process
  if (p.processMap || p.benchmarking) {
    sections.push({
      title: 'Design Process',
      body: (
        <>
          {p.processMap && (() => {
            const phases = p.processMap.map((ph: any) => ({ name: ph.phase, items: (ph.items ?? ph.steps?.map((t: string) => ({ title: t })) ?? []) as { title: string; description?: string }[] }));
            const needsDetail = phases.some((ph: any) => ph.items.some((it: any) => it.description));
            return (
              <>
                <Sub title="Process">
                  <ProcessDiagram start="Problem" phases={phases.map((ph: any) => ({ name: ph.name, steps: ph.items.map((it: any) => it.title) }))} />
                </Sub>
                {needsDetail && phases.map((ph: any, i: number) => <Sub key={i} title={ph.name} intro={<NumList items={ph.items} />} />)}
              </>
            );
          })()}
          {p.benchmarking && (
            <Sub title={p.benchmarking.title} intro={p.benchmarking.description} aside={<p className="rf-note">{p.benchmarking.subtitle}</p>}>
              <div className="rf-cards">
                {p.benchmarking.competitors.map((c: any) => (
                  <div key={c.name} className="rf-card">
                    <h4>{c.name}</h4>
                    <Checklist items={c.strengths} />
                    <div style={{ height: 26 }} />
                    <Checklist items={c.weaknesses} dash />
                  </div>
                ))}
              </div>
              {p.benchmarking.findings && <div style={{ marginTop: 32 }}><Insights items={p.benchmarking.findings.map((f: string) => ({ text: f }))} /></div>}
            </Sub>
          )}
          {p.benchmarking?.taskMatrix && (() => {
            const sites: [string, string][] = [['cineteca', 'Cineteca Milano'], ['tate', 'Tate'], ['getty', 'Getty'], ['bologna', 'Cineteca Bologna']];
            const clicks = (v: string) => Number((/(\d+)\s*click/.exec(v) ?? [])[1] ?? 0);
            return (
              <Sub title="Task analysis" intro="The same three tasks on each platform, counted in pages and clicks.">
                <div className="rf-grid3">
                  {p.benchmarking.taskMatrix.map((row: any) => (
                    <BarCard key={row.task} title={row.task} unit="clicks" bars={sites.map(([k, label]) => ({ label: label === 'Cineteca Milano' ? 'Milano' : label === 'Cineteca Bologna' ? 'Bologna' : label, value: clicks(row[k]) }))} />
                  ))}
                </div>
                <div className="rf-cjm" style={{ marginTop: 32 }}>
                  <table>
                    <thead><tr><th>Task</th>{sites.map(([, label]) => <th key={label}>{label}</th>)}</tr></thead>
                    <tbody>
                      {p.benchmarking.taskMatrix.map((row: any) => {
                        const best = Math.min(...sites.map(([k]) => clicks(row[k])));
                        return (
                          <tr key={row.task}>
                            <th scope="row">{row.task}</th>
                            {sites.map(([k]) => <td key={k} className={clicks(row[k]) === best ? 'is-best' : undefined}>{clicks(row[k]) === best && <span className="rf-dot" style={{ background: '#3ed3b0' }} />}{row[k]}</td>)}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Sub>
            );
          })()}
        </>
      ),
    });
  }

  // ---------------------------------------------------------------- Problems and research
  if (p.problem || p.problem2 || p.audiences || p.targetUsers || p.targetUsers2 || p.researchObjectives || p.userInsightsCards || p.researchInsights) {
    sections.push({
      title: 'Problems',
      body: (
        <>
          {p.problem && (p.id === 'soc' || p.problemImage) && (
            <Sub title="The problem">
              {p.id === 'soc'
                ? <div style={{ paddingTop: 140, maxWidth: 520, margin: '0 auto' }}><ProblemFolder tools={["Endpoint protection", "Threat intelligence feeds", "Security information system", "Ticketing"]} /></div>
                : <div style={{ maxWidth: 720, margin: '0 auto' }}><Frame src={p.problemImage} alt="The problem" /></div>}
            </Sub>
          )}
          {p.problem2 && <Sub title="One stakeholder, not enough" intro={p.problem2} aside={<StakeholderTerminal />} />}
          {p.audiences && (
            <Sub title="Who it is for">
              <div className="rf-cards rf-cards--2">{p.audiences.map((a: any) => <div key={a.title} className="rf-card"><h4>{a.title}</h4><p className="rf-text">{a.description}</p></div>)}</div>
            </Sub>
          )}
          {p.personas && (
            <Sub title="User personas" intro="Three security leaders from the workshops, names changed and companies left out. Pick one to see what slows them down and what we built for them.">
              <PersonaTabs personas={p.personas} />
            </Sub>
          )}
          {p.targetUsers && (
            <Sub title="Target users" intro={p.targetUsers.description} aside={p.targetUsers.conclusion ? <p className="rf-note">{p.targetUsers.conclusion}</p> : undefined}>
              <ProfileGallery personas={p.targetUsers.personas} />
            </Sub>
          )}
          {p.targetUsers2 && (() => {
            const m = p.targetUsers2.persona;
            return (
              <Sub title={`${m.name}, ${m.archetype.toLowerCase()}`} intro={m.bio} aside={<Frame src={m.image} alt={m.name} caption={`${m.role} · ${m.age}`} />}>
                <div className="rf-cards">
                  {(['say', 'think', 'does', 'feel'] as const).map((k) => <div key={k} className="rf-card"><h4>{k.charAt(0).toUpperCase() + k.slice(1)}</h4><p className="rf-text">{m.empathyMap[k]}</p></div>)}
                  <div className="rf-card"><h4>Goals</h4><Checklist items={m.goals} /></div>
                  <div className="rf-card"><h4>Pain points</h4><Checklist items={m.painPoints} dash /></div>
                </div>
              </Sub>
            );
          })()}
          {p.researchObjectives && (
            <Sub title="Research objectives" intro="Through user interviews and surveys, I wanted to:" aside={<NumList items={p.researchObjectives.map((t: string) => ({ title: t }))} />} />
          )}
          {(p.userInsightsCards || p.researchInsights) && (
            <Sub title="Insights">
              <Insights items={[...(p.userInsightsCards ?? []), ...(p.researchInsights ?? [])].map((c: any) => ({ title: c.title.charAt(0) + c.title.slice(1).toLowerCase(), text: c.description }))} />
            </Sub>
          )}
        </>
      ),
    });
  }

  // ---------------------------------------------------------------- Ideation
  if (p.howMightWe || p.howMightWe2 || p.pillars || p.pillars2 || p.ideation || p.conversationalAgent) {
    sections.push({
      title: 'Ideation',
      body: (
        <>
          {(p.pillars2 || p.pillars) && (
            <Sub title={p.pillars2 ? 'Design pillars' : 'Scenarios'}>
              <div className="rf-grid3">
                {(p.pillars2 ?? p.pillars).map((it: any) => (
                  <div key={it.title}>
                    <Frame src={it.image} alt={it.title} />
                    <p className="rf-text" style={{ marginTop: 18 }}><span style={{ fontWeight: 500 }}>{it.title}</span><br />{it.description}</p>
                  </div>
                ))}
              </div>
            </Sub>
          )}
          {p.ideation && (
            <Sub title="Hero flow" intro={p.ideation.question}>
              <Frame src={p.ideation.heroFlow} alt="Hero flow" caption={p.ideation.heroFlowCaption} pad />
              <div className="rf-wire-gallery" aria-label="Wireframe gallery">
                {p.ideation.wireframes.map((w: any) => <Frame key={w.caption} src={w.image} alt={w.caption} caption={w.caption} gray pad />)}
              </div>
            </Sub>
          )}
          {p.conversationalAgent && (
            <Sub title={p.conversationalAgent.title} intro={p.conversationalAgent.description} aside={<div className="rf-aside-stack"><p className="rf-note">{p.conversationalAgent.label}</p>{forPersona('Davide', 'Attack, activity and exposure in one live picture')}</div>}>
              <Frame src={p.conversationalAgent.image} alt="Persistent workspace" pad />
              <div style={{ marginTop: 32 }}><Insights items={p.conversationalAgent.features.map((f: any) => ({ title: f.title, text: f.description }))} /></div>
            </Sub>
          )}
          {p.id === 'soc' && (
            <Sub title="The CISO plugin" intro="For the CISO, the same agent lives in a browser extension: reports and decisions one click from the toolbar, with no operations." aside={forPersona('Elena', 'Reports and decisions without the console')}>
              <Screen><CisoPlugin /></Screen>
            </Sub>
          )}
        </>
      ),
    });
  }

  // ---------------------------------------------------------------- Design
  if (p.sitemap || p.branding || p.branding2 || p.designSystem || p.keyFunctions || p.cisoInterface) {
    sections.push({
      title: 'Design',
      body: (
        <>
          {p.sitemap && <SitemapSub sitemap={p.sitemap} />}
          {p.branding && (
            <Sub title="Building the brand" intro={p.branding.description} aside={p.branding.logoDescription ? <p className="rf-note">{p.branding.logoDescription}</p> : undefined}>
              <div className="rf-grid2">
                {p.branding.shapes && <div className="rf-card"><h4>Palette</h4><div className="rf-swatches">{p.branding.shapes.map((s: any) => <div key={s.color}><span style={{ background: s.color }} />{s.color}</div>)}</div></div>}
                {p.branding.logoImage && <div className="rf-card"><h4>Logo</h4><img src={p.branding.logoImage} alt="Logo" style={{ display: 'block', maxHeight: 160, margin: '0 auto' }} /></div>}
              </div>
              {p.branding.featuresImage && <div style={{ marginTop: 32 }}><Frame src={p.branding.featuresImage} alt="Components" pad /></div>}
            </Sub>
          )}
          {p.branding2 && (
            <Sub title={p.branding2.title} intro={p.branding2.intro} aside={<p className="rf-note">{p.branding2.rebranding.description}</p>}>
              <div className="rf-cards">
                <div className="rf-card"><h4>{p.branding2.colorPalette.title}</h4><p className="rf-text" style={{ marginBottom: 22 }}>{p.branding2.colorPalette.description}</p><div className="rf-swatches">{p.branding2.colorPalette.colors.map((c: string) => <div key={c}><span style={{ background: c }} />{c}</div>)}</div></div>
                {p.branding2.typography.map((t: any) => <div key={t.name} className="rf-card"><h4>{t.name}</h4><p className="rf-text" style={{ color: 'var(--rf-muted)', marginBottom: 14 }}>{t.role}</p><p className="rf-text">{t.description}</p></div>)}
                <div className="rf-card"><h4>{p.branding2.iconSet.title}</h4><p className="rf-text">{p.branding2.iconSet.description}</p>{p.branding2.iconSet.image && <img src={p.branding2.iconSet.image} alt="Icon set" style={{ display: 'block', maxWidth: '100%', maxHeight: 180, margin: '22px auto 0' }} />}</div>
                <div className="rf-card"><h4>{p.branding2.logo.title}</h4><p className="rf-text">{p.branding2.logo.description}</p><img src={p.branding2.logo.image} alt="Logo" style={{ display: 'block', maxWidth: '100%', maxHeight: 120, margin: '22px auto 0' }} /></div>
              </div>
            </Sub>
          )}
          {p.designSystem && <Sub title={`Built with ${p.designSystem.method}`} intro={p.designSystem.description}>{p.designSystem.tokens && <Frame src={p.designSystem.tokens.atomsImage} alt="Atoms" />}</Sub>}
          {p.keyFunctions && (
            <Sub title="Key functions" intro={p.keyFunctions.description}>
              <FeatureRows items={p.keyFunctions.functions.map((f: any) => ({ title: f.title, description: f.description, image: f.image, visual: f.visual === 'chip' ? <CentralizedChip /> : undefined }))} />
            </Sub>
          )}
          {p.cisoInterface && (
            <Sub title={p.cisoInterface.title} intro={p.cisoInterface.description} aside={<div className="rf-aside-stack"><p className="rf-note">{p.cisoInterface.label}</p>{forPersona('Elena', 'Reports shaped for each audience, editable in place')}</div>}>
              <Screen><CisoMini /></Screen>
            </Sub>
          )}
          {p.id === 'soc' && (
            <>
              <Sub title="One queue, four ways to classify it" intro="Switch the taxonomy and every case is relabelled: MITRE ATT&CK, ENISA, the Italian ACN Perimeter types or the NIS notification codes." aside={forPersona('Stefano', 'Cases mapped straight to NIS2 and national frameworks')}>
                <Screen><TaxonomyQueue /></Screen>
              </Sub>
              <Sub title="How far the agent goes" intro="Every request passes a policy gate. Each asset group has an autonomy level that decides which actions run alone and which wait for a person." aside={forPersona('Stefano', 'Strict permissions that limit the blast radius')}>
                <FinalVideo src="videos/soc-policies.mp4" poster="videos/soc-policies-poster.jpg" />
              </Sub>
            </>
          )}
        </>
      ),
    });
  }

  // ---------------------------------------------------------------- Iterations: testing and refinement
  if (p.testing || p.testingObjectives || p.userTesting || p.usabilityResults || p.iterations) {
    sections.push({
      title: 'Iterations',
      body: (
        <>
          {p.testing && <Sub title={p.testing.title} intro={p.testing.description} />}
          {p.testingObjectives && (
            <Sub title="Testing objectives">
              <Accordion items={p.testingObjectives.map((o: any) => ({ label: o.title, blocks: [{ text: o.description }] }))} />
            </Sub>
          )}
          {p.userTesting && <Sub title={p.userTesting.title ?? 'User testing'} intro={p.userTesting.description} aside={<Frame src={p.userTesting.images[0]} alt="User testing" />} />}
          {p.usabilityResults && <Sub title={p.usabilityResults.title.charAt(0) + p.usabilityResults.title.slice(1).toLowerCase()} intro={p.usabilityResults.description} />}
          {p.iterations && (
            <Sub title={p.iterations.title.charAt(0) + p.iterations.title.slice(1).toLowerCase()} intro={p.iterations.description}>
              <FeatureRows items={p.iterations.items} />
            </Sub>
          )}
        </>
      ),
    });
  }

  // ---------------------------------------------------------------- Results
  if (p.finalVideo || p.conversionRate || p.niceToHaves || p.responsibilities || p.takeaways || p.finalPrototype || p.bannerImage) {
    sections.push({
      title: 'Results',
      body: (
        <>
          {p.finalVideo && <Sub title="The final result" intro={p.finalVideo.caption}><FinalVideo src={p.finalVideo.src} poster={p.finalVideo.poster} /></Sub>}
          {p.conversionRate && (
            <Sub title={p.conversionRate.title.charAt(0) + p.conversionRate.title.slice(1).toLowerCase()} intro={p.conversionRate.description}>
              <div className="rf-cards">{p.conversionRate.metrics.map((m: any) => <div key={m.label} className="rf-card" style={{ textAlign: 'center' }}><p className="rf-big">{m.value}</p><p className="rf-text">{m.label}</p></div>)}</div>
            </Sub>
          )}
          {p.responsibilities && (
            <Sub title="Key responsibilities">
              <FeatureRows items={p.responsibilities.map((r: any) => ({ title: r.title, description: r.desc, image: r.image }))} />
            </Sub>
          )}
          {p.niceToHaves && (
            <Sub title="Nice to haves" intro={p.niceToHaves.description}>
              <Accordion tone="blue" items={p.niceToHaves.items.map((n: any) => ({ label: n.title, blocks: [{ text: n.description }] }))} />
            </Sub>
          )}
          {p.takeaways && <Sub title="Takeaways" intro={p.takeaways} />}
          {(p.finalPrototype || (p.bannerImage && p.interfaceImage && p.bannerImage !== p.interfaceImage)) && (
            <div className={`rf-cols${p.finalPrototype && p.bannerImage && p.interfaceImage && p.bannerImage !== p.interfaceImage ? '' : ' rf-cols--single'}`} style={{ alignItems: 'center' }}>
              {p.bannerImage && p.interfaceImage && p.bannerImage !== p.interfaceImage && <Frame src={p.bannerImage} alt="Final interface" />}
              {p.finalPrototype && (
                <div className="rf-proto">
                  <p className="rf-proto-head">Final prototype</p>
                  <p className="rf-proto-title">{titleCase(p.title)}</p>
                  <p className="rf-proto-note">The interactive version, in Figma.</p>
                  <a className="rf-btn" href={p.finalPrototype.link} target="_blank" rel="noopener noreferrer">Run Prototype</a>
                </div>
              )}
            </div>
          )}
        </>
      ),
    });
  }

  const problemIndex = sections.findIndex((section) => section.title === 'Problems');
  const processIndex = sections.findIndex((section) => section.title === 'Design Process');
  if (problemIndex > processIndex && processIndex >= 0) {
    const [problem] = sections.splice(problemIndex, 1);
    sections.splice(processIndex, 0, problem);
  }
  return <CaseShell p={p} sections={sections} />;
}


export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[id] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-white border border-black">
        <Navbar />
        <div className="flex-grow flex items-center justify-center flex-col gap-6">
          <h1 className="text-4xl font-bold text-black">Project Not Found</h1>
          <Link to="/" className="text-black hover:underline flex items-center gap-2 text-base md:text-lg">
            <ArrowLeft size={20} /> Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white text-black min-h-screen font-sans">
      <Navbar />
      <main className="w-full overflow-x-clip bg-white">

        {/* ========================================================= */}
        {/* OVERVIEW & CONTEXT (unchanged) */}
        {/* ========================================================= */}
        <section className="w-full bg-white pt-28 md:pt-32 pb-0">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.1 }}
              className="w-full rounded-2xl overflow-hidden bg-white"
            >
              <img fetchPriority="high" decoding="async" src={project.heroImage} alt={project.title} className="w-full h-auto object-cover max-h-[70vh]" />
            </motion.div>
          </div>
        </section>

        <section className="pt-8 lg:pt-[15vh] pb-12 md:pb-16 w-full bg-white text-black">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start text-left">
            <div className="order-2 lg:order-none lg:col-span-4 flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-bold uppercase tracking-widest text-black">Project Scope</h4>
                <p className="text-base md:text-lg text-black leading-relaxed">{project.scope}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-bold uppercase tracking-widest text-black">My Role</h4>
                <p className="text-base md:text-lg text-black leading-relaxed">{project.role}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-bold uppercase tracking-widest text-black">Project Duration</h4>
                <p className="text-base md:text-lg text-black leading-relaxed">{project.timeline}</p>
              </div>
              {project.team && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-black">Team</h4>
                  <p className="text-base md:text-lg text-black leading-relaxed">
                    {project.team.split(', ').map((member: string, index: number, arr: string[]) => (
                      <span key={member}>
                        <span className={member.toLowerCase().includes('lucia') ? 'font-bold text-black' : ''}>
                          {member}
                        </span>
                        {index < arr.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                </div>
              )}
              {project.prototypeLink && (
                <div className="mt-4">
                  <a href={project.prototypeLink} target="_blank" rel="noopener noreferrer" className="inline-block border border-black text-black px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300 w-fit">
                    View Final Prototype
                  </a>
                </div>
              )}
            </div>

            <div className="order-1 lg:order-none lg:col-span-8 flex flex-col gap-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight break-words m-0 text-black"
              >
                {project.id === 'soc' ? <HoverTitle text={project.title} /> : project.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
                className="text-base md:text-lg text-black leading-relaxed max-w-3xl font-bold"
              >
                {project.overview}
              </motion.p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* THE CASE STUDY, in the reference layout */}
        {/* ========================================================= */}
        <CaseStudy project={project} />

      </main>
      <Footer />
    </div>
  );
}
