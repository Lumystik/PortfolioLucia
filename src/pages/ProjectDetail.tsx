import { motion, useReducedMotion } from 'motion/react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Fragment, useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from 'react';
import { TaxonomyQueue, CisoMini, CisoPlugin } from '../components/SocEmbeds';
import { MuseonApp } from '../components/MuseonApp';
import { SmartNotes } from '../components/SmartNotes';
import { AbdKiosk } from '../components/AbdKiosk';
import { projects as workProjects } from '../components/Work';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/src/components/ui/accordion';
import { Button } from '@/src/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '@/src/components/ui/toggle-group';
import { createPortal } from 'react-dom';

const projectsData: Record<string, any> = {
  "museon": {
    id: "museon",
    sitemap: { title: "Information architecture", src: "images/museon-ia.png", zoomWidth: 1500, alt: "Information architecture of Museon: dashboard, calendar, projects, staff and profile", caption: "Five main pages after log-in. Dashboard widgets link straight into the calendar, projects and staff pages." },
    title: "MUSE*ON",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/988251ade7a50360d870b2b630818e7291a7d458/images/museon_hero.jpg?raw=true",
    overview: "Developing an all-in-one software for small museum staff that aims to streamline the workflow and improve the management of different areas of the institution, in order to optimize current museum resources.",
    scope: "End-to-End App",
    role: "UX field research, collection categorisation, mobile prototype design",
    whatIDid: [
      { title: "UX field research", text: "I did the UX field investigation." },
      { title: "Collection", text: "I categorised every single element in the museum for the collection." },
      { title: "Mobile prototype", text: "I designed the mobile prototype." }
    ],
    fieldPhotos: [
      { src: "images/museon-field-garments.jpg", alt: "Two kimono-style garments on display: one black with bright painted strokes, one black and white on a mannequin", caption: "Kimono-style garments on display" },
      { src: "images/museon-field-board.jpg", alt: "A laptop showing a brainstorming board with photos of wooden silk equipment and notes describing each object", caption: "Describing the objects on our brainstorming board" },
      { src: "images/museon-field-presentation.jpg", alt: "A projected slide titled Silk Museum of Tomorrow, 11 projects designed by students of the MSc in Digital Interaction Design at Politecnico di Milano", caption: "The Silk Museum of Tomorrow presentation, Como, 14 June 2024" }
    ],
    timeline:"4 months",
    team: "Lucia Medina, Martina Braidotti, Ilario Pedone, Agnese Rosselli, Mark Waisara",
    prototypeLink: "https://www.figma.com/proto/16viMWZsHOU9SkmpbSpTd5/FINAL-UI-spaced?node-id=2248-9671&starting-point-node-id=703%3A8427&scaling=scale-down&content-scaling=fixed&t=aO2g8BW8sOtXyiVT-1",
    problem: "Staff at small museums often face fragmented workflows. \n\n Four full-time staff run 59 events and exhibitions a year across 6 different tools.",
    problemImage: "https://github.com/Lumystik/PortfolioLucia/blob/e26793d1c7a5be6de4360cc29f526af2d89a09e6/images/museon_problem.png?raw=true",
    // Problem framed as context, friction and stakes. Every figure comes from the field research above.
    problemBrief: {
      finding: "Four people run 59 events a year across six tools that don't talk to each other",
      stakes: [
        "10 of 11 staff we interviewed asked for one connected system.",
        "10 of 11 checked the calendar before planning anything.",
        "9 of 11 wanted a faster way to create and hand out tasks.",
      ],
      contextLead: "One small team, many roles.",
      context: "A small museum runs on four full-time staff and a few interns. Between them they plan 59 events and exhibitions a year.",
      frictionLead: "Six tools, no shared view.",
      friction: "Calendars, tasks and the collection lived in six separate tools, so planning one exhibition meant checking each of them in turn.",
    },
    // Design decisions from the usability test: the limit, the option we kept and the one we dropped.
    decisionsHeadline: "Testing with staff changed two defaults",
    decisions: [
      {
        constraint: "4 of 5 staff found the month view too broad",
        title: "Weekly view as the default",
        chosen: "The calendar now opens on the current week. Staff plan shifts and tasks a week at a time, so that is the first thing they see.",
        rejected: "A monthly view as the default. It shows the whole season, but 4 of the 5 staff members found it too broad for daily planning.",
      },
      {
        constraint: "A dense settings page",
        title: "A one-line description under every setting",
        chosen: "Each setting keeps its title and gets one plain sentence about what to enter. It adds text to a busy page in exchange for fewer guesses.",
        rejected: "Titles only. Users read them correctly but still guessed what to enter.",
        scar: "Titles alone failed in the first test round. The descriptions shipped in the next version.",
      },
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
        { title: "CONNECTED TOOLS", description: "Connect the software staff already use, through MCP or plugins, so its data and workflows come into the app instead of sending people out of it." }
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
    takeaways: "Research came first. A month of staff interviews and organisational mapping let us define the problem top-down before designing.\n\nThis project made me confront the importance of usability on mobile devices. They are the devices people use the most, and I realized they were going to be the most practical way for the staff to communicate, so I had to take special care with them. It was important to focus on size, with text size as one of the most important usability elements.\n\nIt would have been nice to test the application further with all the staff, but we managed to show it to the director of the museum, and to show it to our mentors and discuss it with them.\n\nIn the end, I enjoyed the research: gathering information and structuring it in a way I could present to my team. I particularly enjoyed the focus on the user experience.",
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
    role: "Digital and Interaction Design, Motion Animation",
    whatIDid: [
      { title: "Motion animations", text: "I created the motion animations." },
      { title: "Intro page", text: "I made the intro page." },
      { title: "Tools", text: "After Effects, Premiere and Figma." }
    ],
    photo: { src: "images/art-beyond-dimension-room.jpg", alt: "Six people around a table with laptops in a dark room, with colourful art prints on the walls", caption: "Around the table, with prints on the walls" },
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
    takeaways: "Information Architecture is the core of projects; the skeleton where design takes place as an intuitive experience.\n\nI experienced a lot of imposter syndrome on this project. The brief asked us to look 10 years ahead and imagine how artificial intelligence could explain art to young people through something other than mobile devices. No research could prove a prediction like that right, and I mistook that uncertainty for a lack of ability. Looking back, the doubt came with the size of the question.\n\nWe wanted to make the museum interactive and the whole experience a memory, because we believed that interacting with the world around you is a way to learn from it. Our statement was that young people need to feel, touch and experiment as well as observe. We had seen people focus more on taking pictures and using their phones than on immersing themselves in the story of each painting. Working on that problem also showed us how fun learning can be.\n\nWhat I take with me is that artificial intelligence can be a tool for learning. Museums have a lot to offer, and technology should help them. As a UX designer, my part is to collaborate, bring the research and not be afraid to discuss ideas, even before I feel sure of them. Design often asks you to find a direction in the middle of uncertainty.",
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
      colorPalette: { title: "Color Palette", description: "", colors: ["#B65929", "#762C06", "#2A1002", "#6F5548", "#A4948C", "#CDC5C0", "#F5F5F7"] },
      typography: [
        { name: "New Spirit", role: "Display Typeface", sample: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ?!”:;.,$#%&@*()", description: "Used for headings and key moments, New Spirit adds a timeless, cultural tone." },
        { name: "Satoshi", role: "Body Typeface", sample: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ?!”:;.,$#%&@*()", description: "For body copy and UI labels: understated curves that keep the interface readable." }
      ],
      iconSet: { title: "Icon Set", description: "Rounded edges give a soft, welcoming feel that fits the brand while staying legible.", image: "https://github.com/Lumystik/PortfolioLucia/blob/90447a2f7ee111e8353ee9c4b73e1a751b76556a/images/logo_set.png?raw=true" },
      logo: { title: "Logo Design", description: "The new logo introduces a distinctive symbol that is abstract yet clear, suggesting an archive.", image: "https://github.com/Lumystik/PortfolioLucia/blob/6217c5f1edc51584a17ffed9f0a84e2d957e8d24/images/logo_cineteca.png?raw=true" }
    },
    keyFunctions: {
      description: "",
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
    whatIDid: [
      { title: "Design", text: "I designed these ads." },
      { title: "Interaction", text: "I programmed their interaction." }
    ],
    timeline: "150+ Campaigns",
    responsibilities: [
      { title: "Creative Development", desc: "Designing interactive, high-impact ad formats (rich media) that are tailored to the context of the content, moving beyond static ads.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/car2.gif?raw=true" },
      { title: "AI Integration", desc: "Modifying and enhancing creatives utilizing proprietary Neuro-Contextual AI ('Liz') to optimize, rather than replace, human design.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/car3.gif?raw=true" },
      { title: "Animation & Interactivity", desc: "Adding captivating animations to boost user attention and engagement, turning assets into interactive experiences.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/car4.gif?raw=true" },
      { title: "Quality Assurance", desc: "Ensuring high-quality visual standards across all digital assets produced for global publishers.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/starbucks5.gif?raw=true" }
    ],
    takeaways: "Working with global brands taught me adaptability and a strong feel for attention: what makes people stop scrolling.",
    nextProject: { title: "CEZ ARCHITETTI", link: "/project/cez" }
  },

  "cez": {
    id: "cez",
    title: "CEZ Architetti",
    heroImage: "images/cez/home.jpg",
    overview: "The website of CEZ Architetti, an architecture studio in South Tyrol. I designed and built it: the public site in three languages, and the dashboard the studio uses to keep it up to date.",
    scope: "Website and content dashboard",
    role: "Web designer and developer",
    timeline: "2026",
    liveLink: "https://cezarchitetti.it/",
    whatIDid: [
      { title: "Design", text: "The CEZ letters, the photo grid, the project pages and a type system of two families, Bebas Neue and IBM Plex Sans." },
      { title: "Front end", text: "Built in React, with motion for the intro and the grid." },
      { title: "Dashboard", text: "The studio signs in with Google, uploads projects and PDFs, and arranges the home page by dragging projects into place." },
      { title: "Back end", text: "Firebase holds the content. A small Express server translates each text into Italian, German and English with Gemini." }
    ],
    problem: "The studio's work is buildings, so the site shows photographs and drawings first and keeps the text for the project pages. It speaks Italian, German and English, and the studio updates it on its own.",
    designSystemBoard: { image: "images/cez/design-system.jpg", caption: "The brand palette, Bebas Neue and IBM Plex Sans, the spacing scale, the filters and the site in use." },
    designBoard: { image: "images/cez/design-board.jpg", caption: "Home, Progetti, a project page, Dettagli, News, Chi siamo and Contatti on desktop, and three of them on a phone." },
    keyFunctions: {
      description: "The public site, as it runs today at cezarchitetti.it.",
      functions: [
        { title: "A grid of buildings", description: "The home page is a wall of project photos. Visitors can filter it by type, zoom it in or out, or shuffle it.", image: "images/cez/home.jpg" },
        { title: "Project pages", description: "Each project opens on a full-width picture with a cinematic mode, then the project sheet, the drawings and the text.", image: "images/cez/project.jpg" },
        { title: "Every plan in black", description: "Progetti and Dettagli show each building as its plan, so the archive reads like a drawing board.", image: "images/cez/progetti.jpg" },
        { title: "On a phone", description: "The grid becomes two columns and the project pages stack.", image: "images/cez/m-home.jpg" }
      ]
    },
    nextProject: { title: "AGENTIC SOC", link: "/project/soc" }
  },

  "pixela": {
    id: "pixela",
    title: "Pixela",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/pixela.png?raw=true",
    overview: "Pixela is an immersive third-person survival game where you play as an AI named Pixela, who is an unexpected anomaly in a scientific project designed to decode the minds of history's greatest artists. As Pixela, your primary objective is to escape from the scientists who have captured you, using your unique abilities to travel through the worlds of Dalí, Van Gogh and Escher.",
    scope: "Unity3D / C# Videogame Demo",
    role: "Concept lead and programmer, 3D model of Dalí, voice recording",
    timeline: "150 hours",
    team: "Lucía Medina, Berenice Castro, Loris Karam, Sofía Márquez",
    levels: [
      { title: "Vincent van Gogh", description: "Cross the village to Van Gogh's bedroom and find the portal there. He chases you on the way, threatening to cut off your ear.", image: "images/pixela/room-van-gogh.jpg" },
      { title: "Salvador Dalí", description: "Find the right way through the maze to reach the portal. A dead end can hide an object from one of Dalí's paintings, or Dalí himself, and meeting either one kills you.", image: "images/pixela/room-dali.jpg" },
      { title: "M. C. Escher", description: "Find the portal in a place where stairs run along the walls and ceilings. Villains follow you, and you die if they catch you.", image: "images/pixela/room-escher.jpg" }
    ],
    characters: [
      { name: "Pixela", slug: "pixela", text: "The player's character. She is an AI who became conscious through a programming error, and one of her eyes is different from the other." },
      { name: "Van Gogh", slug: "van-gogh", text: "He hunts the player in the bedroom level. The red hair and beard come from his self-portraits." },
      { name: "Dalí", slug: "dali", text: "He waits at the dead ends of the maze. I modelled him in 3D." },
      { name: "Escher", slug: "escher", text: "His head is an impossible cube, the kind of shape Escher drew." }
    ],
    takeaways: "Each level of Pixela has its own rules: a chase through Van Gogh's village, a maze for Dalí, and stairs on the walls and ceilings for Escher. Programming all three taught me to start from the artist's work and let it decide how the level plays. Leading the idea while my teammates made the graphics also taught me to explain a concept clearly enough for other people to build on it.\n\nI realized that game development is one of the most exciting parts of the project. It lets you plug in all the ideas and make the world you created with your team real. Implementation is like playing with dolls in a dollhouse, so to speak: it's like being a child again, experimenting with all the different mechanisms and options that Unity gives you.\n\nFrom modelling Dalí and his world in 3D to adding the sounds and setting all the 3D elements together, assembling everything was by far the most fun part for me. I find development the most satisfying part of the process, and I want to keep making video games.",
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
      title: "A persistent agent workspace",
      description: "We designed the agent so its context, steps and reasoning stay visible.",
      panel: {
        src: "images/soc-agent-panel.jpg",
        alt: "The agent panel answering why a host was isolated: two numbered steps, then a card with the case, verdict, confidence, reasons and runner-up, and a Challenge verdict button.",
        pins: [
          { n: 1, label: "Knows where you are", text: "Answers start from the page you asked on, here Cases.", x: 79, y: 7.9 },
          { n: 2, label: "Every step on show", text: "What the agent searched and picked, numbered and expandable.", x: 21, y: 16.3 },
          { n: 3, label: "Reasons with every answer", text: "Verdict, confidence, why, and the runner-up it ruled out.", x: 64, y: 31.5 },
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
      title: "One system for both interfaces",
      intro: "One dark token set and component library.",
      surfaces: [{ name: "Ground", hex: "#0c0c11" }, { name: "Surface", hex: "#13121a" }, { name: "Tile", hex: "#191821" }, { name: "Raised", hex: "#1b1f30" }],
      status: [{ name: "Critical", hex: "#ff3d71" }, { name: "High", hex: "#ec835a" }, { name: "Attention", hex: "#f2b23f" }, { name: "OK", hex: "#4ff5dc" }, { name: "Accent", hex: "#a48cf2" }],
      fonts: [{ name: "Archivo", use: "Titles", css: "'Archivo', sans-serif" }, { name: "Geist", use: "Interface", css: "'Geist', sans-serif" }, { name: "JetBrains Mono", use: "IDs, labels, numbers", css: "'JetBrains Mono', ui-monospace, monospace" }],
      scale: [11, 12, 13, 14, 16, 20, 24, 32],
      spacing: [4, 8, 12, 16, 24, 32],
      motion: "160 · 280 · 420 ms"
    },
    disclosure: "Made during my internship at AmagisTech Italia. Figures are illustrative, and internal details are left out under my confidentiality agreement.",
    contribution: [
      { title: "Design System", description: "Tokens to page templates, plus the handoff files." },
      { title: "Dry-run simulation", description: "I implemented it." },
      { title: "CISO plugin", description: "I implemented the browser extension and its CISO Studio expanded view." },
      { title: "Research & Prototyping", description: "Analyst interviews, card sorting and interactive Figma prototypes." },
      { title: "User testing", description: "I tested the product with users and company members." }
    ],
    team: "AmagisTech. Andrea Curcio (senior designer), Antonio Cervadoro (developer)",
    problem: "Security tools don't talk to each other, so skilled analysts lose their day to manual work.",
    problemIntro: "Managed security providers watch over other companies' environments. Their analysts jump between tools that don't talk to each other, and lose the day to manual work.",
    problems: [
      { n: "01", title: "Scattered tools", text: "Endpoint protection, threat intelligence, security information and ticketing live apart." },
      { n: "02", title: "Manual, repetitive work", text: "Analysts copy data between tools and repeat the same onboarding and triage steps by hand." },
      { n: "03", title: "It doesn't scale", text: "Every new customer adds more of the same work for the same analysts." },
      { n: "04", title: "AI that asks for trust", text: "Analysts need to see what the AI does while it does it." },
      { n: "05", title: "The CISO is left out", text: "CISOs need to know what risk was removed and what that was worth." }
    ],
    roleLogin: { src: "videos/soc-roles.mp4", poster: "videos/soc-roles-poster.jpg", caption: "The CISO lands in a browser extension with reports, the analyst in the full console." },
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
    solution: "Specialist agents take on the repetitive work, and analysts keep the judgment calls.",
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
      description: "",
      deck: {
        caption: "The 16 cards every participant saw, with sample data.",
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
          { title: "Nothing was thrown out", text: "No card was dismissed, so we organised the features by role." },
          { title: "Trust ranked near the top", text: "Why the Agent Decided was one of the cards kept most often. People wanted to see the AI's reasoning." },
          { title: "Wanted by all, placed by none", text: "Everyone kept Riskiest Misconfigured Assets, but placed it all over the console. Undo Agent Actions always went to Agents / Actions." }
      ],
      steps: [
        { title: "Card sorting", text: "Security leaders and CISOs sorted a deck of 51 SOC components." },
        { title: "Analysis", text: "We mapped who each component is for: CISOs, analysts, or both." },
        { title: "Build and swap", text: "Each got a console built from their own picks, then tried someone else's." }
      ]
    },
    workspace: {
      intro: "Five reusable parts on one screen.",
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
        { title: "Centralized tools", lead: "One login, every source.", text: "Analysts pull context and act from a single queue." },
        { title: "No black box for analysts", lead: "Every AI step stays visible.", text: "Analysts see which tool the agent called, what it found and why it proposed a decision." }
      ]
    },
    keyFunctions: {
      description: "The workspace is built from a small set of reusable parts: a navigation rail, page header, filter bar, data table and an agent panel.",
      functions: [
        { title: "CENTRALIZED TOOLS", description: "One workspace brings the separate security tools together, so analysts no longer log in to and switch between each one.", visual: "chip" },
        { title: "NO BLACK BOX FOR ANALYSTS", description: "Every action the AI takes is visible as it happens: which tool it called, what it found, and what decision it made.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_no_black_box.png?raw=true" }
      ]
    },
    sitemap: { src: "images/soc-sitemap.png", zoomWidth: 1124, caption: "Home, five sections, and the links between them." },
    productMoment: { title: "One case, two people", intro: "The analyst needs to close cases fast and see why the agent decided. The CISO needs a board-ready answer without opening the console." },
    finalVideo: { src: "videos/soc-final.mp4", poster: "videos/soc-final-poster.jpg", caption: "The workspace end to end: an analyst opens a case and its activity, the CISO asks for a report and the agent builds it, then the policies behind the agents." },
    takeaways: "In a dark analyst tool, structure, hierarchy and a restrained palette replace shadows and decoration. Writing the system as tokens, atoms and regions sped up handoff, and the CISO view showed one system can serve very different users.",
    // Lucia's own words; only lightly edited for flow. Keep her phrasing when changing this.
    reflection: [
      "This is by far the most challenging project I've ever done, and I am more than grateful to AmagisTech for introducing me to this experience. I collaborated with the development team and a senior designer, we held user workshops, and we designed for analysts and CISOs. I learned about cybersecurity so I could collaborate in creating the SOC, and I saw a product developed end to end."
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
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Plus+Jakarta+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
.rf { --rf-ink: #000; --rf-text: #1d1d1f; --rf-muted: #8a8a8e; --rf-faint: #d9d9dc; --rf-line: #ececee; --rf-dark: #3e4145; --rf-red: #d03535; --rf-blue: #dbe9fb; --rf-panel: #f2f2f3;
  color: var(--rf-ink); background: #fff; padding-bottom: 120px; font-family: 'Geist Variable', ui-sans-serif, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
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
.rf-sub > h3 { font-size: clamp(30px, 2.8vw, 40px); font-weight: 400; line-height: 1.15; letter-spacing: -.005em; margin-bottom: 26px; }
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
.rf-check li { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.rf-check--dash li { grid-template-columns: 18px minmax(0, 1fr); }
.rf-check svg { margin-top: 6px; }
.rf-check--dash li::before { content: "–"; }
.rf-ol { list-style: decimal; padding-left: 0; list-style-position: inside; display: grid; gap: 22px; font-size: 20px; font-weight: 300; line-height: 1.4; color: var(--rf-text); }
.rf-big { font-size: clamp(48px, 5vw, 72px); font-weight: 400; line-height: 1; letter-spacing: -.02em; margin-bottom: 14px; }

/* Insight cards: three-column masonry of plain text */
.rf-insights { columns: 3; column-gap: 32px; }
.rf-insights > div { break-inside: avoid; margin-bottom: 18px; padding: 22px 24px; border: 1px solid var(--rf-line); border-radius: 16px; font-size: 22px; font-weight: 300; line-height: 1.35; color: var(--rf-text); }
.rf-insights b { font-weight: 500; }

/* Accordion pills */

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

/* Closing */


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

/* Final prototype card */
.rf-proto { padding: 8px 8px 28px; border: 1px solid var(--rf-line); border-radius: 16px; background: #fff; box-shadow: 0 10px 24px -14px rgba(0,0,0,.25); text-align: center; }
.rf .rf-proto-head { padding: 22px 16px; border-radius: 12px; background: var(--rf-panel); font-size: 22px; font-weight: 500; letter-spacing: -.01em; }
.rf .rf-proto-title { margin: 30px 16px 8px; font-size: clamp(30px, 3vw, 40px); font-weight: 500; line-height: 1.1; color: var(--rf-muted); }
.rf .rf-proto-note { margin: 0 24px 28px; font-size: 18px; font-weight: 400; line-height: 1.45; color: var(--rf-text); }

/* SOC story */
.rf-aside-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.rf-aside-stack .rf-note { align-self: auto; }
.rf-kf { display: flex; flex-direction: column; }
.rf-kf-visual { display: grid; place-items: center; min-height: 300px; margin-top: 24px; padding: 16px; border-radius: 10px; background: var(--rf-panel); }
.rf-kf-visual img { max-height: 280px; width: auto; max-width: 100%; }
.rf-kf-visual .cc-main-container, .rf-kf-visual .cc-loader { width: 100%; height: 280px; display: grid; place-items: center; }
.rf-kf-visual svg { height: 280px; width: auto; max-width: 100%; }
.rf-kf .rf-kf-visual { margin-top: auto; }
.rf-kf .rf-text { margin-bottom: 24px; }
@media (max-width: 900px) {
}
.rf .rf-ws { margin: 0; }
.rf-ws-shot { position: relative; overflow: hidden; border-radius: 4px; background: #0c0c11; }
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
.rf-zoom-pill { position: absolute; right: 14px; bottom: 14px; z-index: 3; padding: 6px 12px; border: 0; border-radius: 4px; background: #131313; font-size: 12px; font-weight: 500; color: rgba(255, 255, 255, .92); opacity: .85; pointer-events: none; transition: opacity .2s ease; }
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
.rf-deck { padding: 28px 28px 20px; border-radius: 4px; background: #0c0c11; color: #e8e8ec; outline: none; }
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
.rf-deck-count { font-size: 14px; font-variant-numeric: tabular-nums; color: #a3a4ad; }
.rf .rf-deck-result { min-height: 40px; margin-top: 14px; font-size: 14px; line-height: 1.45; color: #a3a4ad; text-align: center; }
.rf .rf-deck-result b { font-weight: 500; color: #fff; }
.rf .rf-steps h4 { margin: 0 0 10px; font-size: 18px; font-weight: 500; color: var(--rf-ink); }
.rf .rf-steps h4 span { margin-right: 10px; font-weight: 300; color: var(--rf-muted); }
@media (max-width: 900px) {
  .rf-split { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .rf-deck { padding: 18px 16px 14px; }
}
@media (max-width: 900px) {
}
.rf .rf-steps { list-style: none; margin: 0 0 48px; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.rf-steps li { padding: 0; }

.rf .rf-steps p { margin: 0; font-size: 16px; line-height: 1.5; color: #5c5b5b; }
@media (max-width: 900px) { .rf .rf-steps { grid-template-columns: 1fr; gap: 20px; } }
@media (max-width: 900px) { .rf-feedback { grid-template-columns: minmax(0, 1fr); } .rf-feedback li { padding: 22px; } .rf .rf-feedback blockquote { font-size: 19px; } }
.rf-reflection { display: grid; gap: 22px; max-width: 860px; }
.rf .rf-reflection p { font-size: clamp(20px, 1.9vw, 26px); font-weight: 300; line-height: 1.4; color: var(--rf-ink); }
.rf .rf-reflection p:last-child { font-weight: 400; }
/* User personas */
.rf-aside-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
@media (prefers-reduced-motion: reduce) { .rf .rf-pbadge { transition: none; } .rf .rf-pbadge:hover { transform: none; } }
.rf-sub, #rf-personas { scroll-margin-top: 104px; }
.rf-pe-row { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 64px; }
.rf-pe-hero { align-items: start; }
.rf-pe-body { margin-top: 48px; padding-top: 36px; border-top: 1px solid var(--rf-line); }
.rf .rf-pe-quote { margin: 0; font-size: clamp(24px, 2.3vw, 32px); font-weight: 300; line-height: 1.3; letter-spacing: -.01em; color: var(--rf-ink); }
.rf .rf-pe-label { margin: 0 0 14px; font-size: 16px; font-weight: 500; color: var(--rf-ink); }
.rf .rf-pe-about { font-size: 18px; font-weight: 300; line-height: 1.6; color: var(--rf-text); }
.rf .rf-pe-needs { margin: 0; padding: 0; list-style: none; }
.rf .rf-pe-needs li { padding: 14px 0; border-bottom: 1px solid var(--rf-line); font-size: 18px; font-weight: 300; line-height: 1.5; color: var(--rf-text); }
.rf .rf-pe-needs li:first-child { padding-top: 0; }
.rf .rf-pe-needs li:last-child { border-bottom: 0; }
.rf .rf-pe-needs b { font-weight: 500; color: var(--rf-ink); }
@media (max-width: 900px) {
  .rf-pe-row { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .rf-pe-body { margin-top: 36px; padding-top: 28px; }
  .rf .rf-pe-about, .rf .rf-pe-needs li { font-size: 17px; }
}
#rf-ppanel { animation: rf-pfade .28s ease-out; }
@keyframes rf-pfade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { #rf-ppanel { animation: none; } }
.rf-personas { display: grid; gap: 32px; }
.rf-persona { padding: 32px; border: 1px solid var(--rf-line); border-radius: 16px; }
.rf-persona h5 { font-size: 12px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--rf-muted); }
.rf-persona h5 { margin: 0 0 14px; }
.rf-persona h5 + .rf-text { margin-bottom: 26px; }
.rf-persona .rf-check { gap: 14px; font-size: 17px; }

@media (max-width: 900px) {
  .rf-persona { padding: 22px; }
}

@media (max-width: 900px) {
  .rf-cols, .rf-cards, .rf-cards--2, .rf-grid3, .rf-grid2 { grid-template-columns: minmax(0, 1fr); }
  .rf-insights { columns: 1; }
  .rf-sec { padding-top: 80px; }
  .rf-sec-body { padding-top: 48px; gap: 72px; }
  .rf-text, .rf-num, .rf-note { font-size: 18px; }
  .rf-insights > div { font-size: 19px; }
}

/* Editorial case-study layout. Scoped to the content below the original overview. */
.rf-editorial { --rf-muted: #626267; --rf-line: #dedee1; --rf-panel: #f5f5f5; --rf-section-size: clamp(1.75rem, 3vw, 2.5rem); --rf-sub-size: 1.25rem; --rf-body-size: 1.0625rem; --rf-ease: cubic-bezier(0.2, 0, 0, 1); --rf-sticky-top: 104px; padding-bottom: 80px; }
.rf-editorial .rf-layout { width: min(1232px, calc(100% - 48px)); margin: 0 auto; display: grid; grid-template-columns: 136px minmax(0, 1fr); gap: 40px; align-items: start; border-top: 1px solid var(--rf-line); }
.rf-editorial .rf-index { position: sticky; top: var(--rf-sticky-top); align-self: start; padding: 32px 0 16px; max-height: calc(100vh - var(--rf-sticky-top)); overflow-y: auto; }
.rf-editorial .rf-index-label { margin-bottom: 20px; }
.rf-editorial .rf-index-list { list-style: none; padding: 0; display: grid; gap: 2px; }
.rf-editorial .rf-index-link { display: flex; align-items: baseline; gap: 10px; padding: 10px 0; text-decoration: none; font-size: 14px; line-height: 1.4; color: var(--rf-muted); }
.rf-editorial .rf-index-link span { font-variant-numeric: tabular-nums; color: var(--rf-muted); }
.rf-editorial .rf-index-link[aria-current="location"] { border-color: #111; color: #111; font-weight: 500; }
.rf-editorial .rf-index-link:hover { color: #111; }
.rf-editorial .rf-index-link:focus-visible, .rf-editorial button:focus-visible, .rf-editorial a:focus-visible { outline: 2px solid #444; outline-offset: 3px; }
.rf-editorial .rf-content { min-width: 0; }
.rf-editorial .rf-content h4 { font-size: 16px; font-weight: 500; }
.rf-editorial .rf-sec { width: 100%; margin: 0; padding: 120px 0 0; scroll-margin-top: calc(var(--rf-sticky-top) + 10px); }
.rf-editorial .rf-sec:first-child { padding-top: 32px; }
.rf-editorial .rf-sec-head { border-bottom: 1px solid #111; padding-bottom: 16px; align-items: baseline; }
.rf-editorial .rf-sec-head h2 { font-size: var(--rf-section-size); font-weight: 500; line-height: 1.2; letter-spacing: -.02em; }
.rf-editorial .rf-sec-head span, .rf-editorial .rf-index-label, .rf-editorial .rf-feature-copy > span, .rf-editorial .rf-eyebrow { font-size: 0.75rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: var(--rf-muted); }
.rf-editorial .rf-sec-body { padding-top: 32px; gap: 48px; }
.rf-editorial .rf-sub { scroll-margin-top: calc(var(--rf-sticky-top) + 10px); }
.rf-editorial .rf-sub > h3 { font-size: var(--rf-sub-size); font-weight: 500; line-height: 1.3; letter-spacing: -.01em; margin-bottom: 16px; }
.rf-editorial .rf-card > h3 { font-size: 16px; font-weight: 500; line-height: 1.5; margin-bottom: 4px; }
.rf-editorial .rf-card > h3 em { display: block; font-style: normal; font-size: 16px; font-weight: 400; margin-top: 4px; color: var(--rf-muted); }
.rf-editorial .rf-cols { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 32px; }
.rf-editorial .rf-cols--single { grid-template-columns: minmax(0, 1fr); max-width: 72ch; }
.rf-editorial .rf-text, .rf-editorial .rf-note, .rf-editorial .rf-num, .rf-editorial .rf-check, .rf-editorial .rf-ol, .rf-editorial .rf-card .rf-text { font-size: var(--rf-body-size); line-height: 1.65; font-weight: 400; }
.rf-editorial .rf-text, .rf-editorial .rf-note, .rf-editorial .rf-reflection p { max-width: 65ch; }
.rf-editorial .rf-text p + p { margin-top: 12px; }
.rf-editorial .rf-sub-below { margin-top: 24px; }
.rf-editorial .rf-personas-gap { height: 32px; }
.rf-editorial .rf-card, .rf-editorial .rf-chart { padding: 0; border: 0; border-radius: 0; box-shadow: none; }
.rf-editorial .rf-cards, .rf-editorial .rf-grid3, .rf-editorial .rf-grid2 { gap: 32px 40px; align-items: stretch; }
.rf-editorial .rf-card h4, .rf-editorial .rf-chart h4 { font-size: 16px; font-weight: 500; line-height: 1.5; margin-bottom: 4px; overflow-wrap: anywhere; }
.rf-editorial .rf-card h4 em { display: block; font-size: 16px; font-weight: 400; margin-top: 4px; color: var(--rf-muted); }
.rf-editorial .rf-check, .rf-editorial .rf-ol { gap: 10px; }
.rf-editorial .rf-big { font-size: var(--rf-section-size); margin-bottom: 8px; }
.rf-editorial .rf-insights { columns: auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 32px 40px; }
.rf-editorial .rf-insights > div { margin: 0; padding: 0; border: 0; border-radius: 0; font-size: 16px; line-height: 1.55; font-weight: 400; }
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
.rf-editorial .rf-split { gap: 28px; margin: 0 0 32px; }
.rf-editorial .rf-ws-values { margin-top: 24px; padding-top: 20px; gap: 24px; }
.rf-editorial .rf-ws-values p, .rf-editorial .rf-ap-legend p, .rf-editorial .rf-pe-about, .rf-editorial .rf-pe-needs li { font-size: 16px; font-weight: 400; }
.rf-editorial .rf-pe-row { gap: 24px; }
.rf-editorial .rf-pe-body { margin-top: 0; padding-top: 24px; }
.rf-pe-row.rf-pe-body { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 901px) { .rf .rf-pe-needs-only .rf-pe-needs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; } .rf .rf-pe-needs-only .rf-pe-needs li { border: 0; padding: 0; } }
.rf-editorial .rf-pe-quote { font-size: 24px; }
.rf-editorial .rf-ds { padding: 24px; gap: 24px; border-radius: 6px; }
.rf-editorial .rf-ds-ramp { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rf-editorial .rf-ds-ramp > div { padding: 24px 8px 8px; }
.rf-editorial .rf-ds-sev { flex-wrap: wrap; gap: 8px; }
.rf-editorial .rf-reflection { max-width: 70ch; margin-left: 0; }
.rf-editorial .rf-reflection p { font-size: var(--rf-body-size); line-height: 1.65; font-weight: 400; }
.rf-editorial .rf-proto { border-radius: 6px; box-shadow: none; padding: 16px 16px 24px; }
.rf-editorial .rf-proto-head { background: #f5f5f5; border-radius: 4px; font-size: 16px; }
.rf-editorial .rf-proto-title { font-size: 24px; color: #111; }
.rf-editorial .rf-proto-note { font-size: 16px; }
.rf-editorial .rf-proto-row { max-width: none; }
.rf-editorial .rf-proto-row .rf-proto { width: 100%; max-width: 764px; margin-inline: auto; }
.rf-editorial .rf-next { display: inline-flex; align-items: center; min-height: 44px; font-size: 20px; font-weight: 700; line-height: 1.3; color: #111; text-decoration: none; }
.rf-editorial .rf-next:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.rf-editorial .rf-next:focus-visible { outline: 2px solid #111; outline-offset: 4px; border-radius: 2px; }
.rf-editorial [data-slot="button"] { min-height: 44px; padding-inline: 20px; gap: 8px; transition: background-color 150ms var(--rf-ease), border-color 150ms var(--rf-ease), color 150ms var(--rf-ease), box-shadow 150ms var(--rf-ease); }
.rf-editorial [data-slot="button"]:focus-visible, .rf-editorial [data-slot="toggle-group-item"]:focus-visible { outline: 2px solid var(--rf-ink); outline-offset: 2px; }
.rf-nextcard { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr); align-items: center; gap: 40px; padding: 40px 0; border: 0; border-top: 1px solid var(--rf-ink); border-bottom: 1px solid var(--rf-line); border-radius: 0; color: inherit; text-decoration: none; overflow: hidden; transition: border-color 150ms var(--rf-ease); }
.rf-nextcard:hover, .rf-nextcard:focus-visible { border-bottom-color: var(--rf-ink); }
.rf-nextcard:focus-visible { outline: 2px solid var(--rf-ink); outline-offset: 2px; }
.rf-nextcard-copy { display: grid; gap: 12px; }
.rf .rf-nextcard h2 { font-size: var(--rf-section-size); font-weight: 500; line-height: 1.2; letter-spacing: -.02em; }
.rf .rf-nextcard p { font-size: var(--rf-body-size); line-height: 1.65; color: var(--rf-text); max-width: 55ch; }
.rf-nextcard-go { margin-top: 8px; font-size: 16px; font-weight: 500; }
.rf-nextcard:hover .rf-nextcard-go, .rf-nextcard:focus-visible .rf-nextcard-go { text-decoration: underline; text-underline-offset: 4px; }
.rf-nextcard-img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 4px; border: 1px solid var(--rf-line); opacity: 0; transform: translateX(16px); transition: opacity 250ms var(--rf-ease), transform 250ms var(--rf-ease); }
.rf-nextcard:hover .rf-nextcard-img, .rf-nextcard:focus-visible .rf-nextcard-img { opacity: 1; transform: none; }
@media (hover: none) { .rf-nextcard-img { opacity: 1; transform: none; } }
@media (max-width: 760px) { .rf-nextcard { grid-template-columns: minmax(0, 1fr); padding: 24px 0; gap: 24px; } .rf-nextcard-img { order: -1; opacity: 1; transform: none; } }
.rf-brief-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: start; }
.rf-brief-copy { display: grid; gap: 24px; }
.rf-brief-copy dt { display: block; margin-bottom: 6px; }
.rf-brief-stakes { list-style: none; padding: 0; display: grid; gap: 10px; }
.rf-brief-stakes li { position: relative; padding-left: 18px; font-size: var(--rf-body-size); line-height: 1.65; color: var(--rf-text); max-width: 60ch; }
.rf-brief-stakes li::before { content: ""; position: absolute; left: 0; top: .75em; width: 8px; height: 1px; background: var(--rf-ink); }
.rf .rf-brief > h3 { max-width: 28ch; }
.rf-decisions { list-style: none; padding: 0; display: grid; gap: 0; }
.rf-decision { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 48px; align-items: start; padding: 32px 0; border-top: 1px solid var(--rf-line); }
.rf-decision-copy { display: grid; gap: 16px; }
.rf .rf-decision h4 { font-size: 1.25rem; font-weight: 500; line-height: 1.3; letter-spacing: -.01em; }
.rf-decision dl { display: grid; gap: 12px; }
.rf-decision dt { font-size: 14px; font-weight: 500; color: var(--rf-ink); }
.rf-decision dd { font-size: var(--rf-body-size); line-height: 1.65; color: var(--rf-text); max-width: 60ch; }
.rf-decision-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin-top: 4px; max-width: 520px; background: var(--rf-line); border-block: 1px solid var(--rf-line); }
.rf .rf-decision-pair p { display: grid; gap: 4px; padding: 12px 14px 12px 0; background: #fff; font-size: 15px; line-height: 1.45; }
.rf .rf-decision-no { color: var(--rf-muted); }
.rf .rf-decision-no s { text-decoration-color: var(--rf-muted); }
.rf .rf-decision-yes { color: var(--rf-ink); font-weight: 500; }
@media (max-width: 900px) { .rf-brief-grid, .rf-decision { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
.rf-editorial .rf-sec { counter-increment: rfsec; counter-reset: rffig; }
.rf-editorial .rf-sec-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; align-items: baseline; }
.rf-editorial .rf-sec-head .rf-sec-num { grid-column: 1 / span 4; font-variant-numeric: tabular-nums; }
.rf-editorial .rf-sec-head h2 { grid-column: 5 / -1; letter-spacing: -0.03em; }
.rf-editorial .rf-sub > h3, .rf .rf-decision h4, .rf .rf-nextcard h2 { letter-spacing: -0.03em; }
.rf-editorial .rf-brief-grid, .rf-editorial .rf-decision { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; }
.rf-editorial .rf-brief-copy, .rf-editorial .rf-decision-copy { grid-column: 1 / span 5; }
.rf-editorial .rf-decision--text .rf-decision-copy { grid-column: 1 / span 8; }
.rf .rf-decision-pair p + p { padding-left: 14px; }
.rf-editorial .rf-brief-grid > :last-child:not(.rf-brief-copy), .rf-editorial .rf-decision > :last-child:not(.rf-decision-copy) { grid-column: 6 / -1; }
.rf-editorial .rf-text, .rf-editorial .rf-brief-stakes li, .rf-editorial .rf-decision dd { max-width: 62ch; }
.rf-editorial .rf-frame, .rf-editorial .rf-zoom { border-radius: 4px; border: 1px solid var(--rf-line); box-shadow: none; }
.rf-editorial .rf-frame figcaption::before, .rf-editorial .rf-cap::before { counter-increment: rffig; content: "Fig " counter(rfsec) "." counter(rffig) " — "; font-variant-numeric: tabular-nums; color: var(--rf-ink); }
.rf-editorial .rf-big, .rf-editorial .rf-index-link span, .rf-editorial [class*="metric"], .rf-editorial .rf-eyebrow { font-variant-numeric: tabular-nums; }
.rf-editorial blockquote, .rf-editorial .rf-pe-quote, .rf-editorial q { hanging-punctuation: first last; }
@media (max-width: 900px) {
  .rf-editorial .rf-sec-head { grid-template-columns: minmax(0, 1fr); row-gap: 8px; }
  .rf-editorial .rf-sec-head .rf-sec-num, .rf-editorial .rf-sec-head h2 { grid-column: 1; }
  .rf-editorial .rf-brief-grid, .rf-editorial .rf-decision { grid-template-columns: minmax(0, 1fr); }
  .rf-editorial .rf-brief-copy, .rf-editorial .rf-decision-copy, .rf-editorial .rf-brief-grid > :last-child:not(.rf-brief-copy), .rf-editorial .rf-decision > :last-child:not(.rf-decision-copy) { grid-column: 1; }
}
.rf-editorial .rf-zoom:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--rf-ink); }
.rf ::selection { background: #0a0a0a; color: #fff; }
.rf-editorial .rf-sec-num, .rf-editorial .rf-decision .rf-eyebrow { font-family: 'Geist Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.04em; }
.rf-nextcard-go, .rf-editorial .rf-next { text-decoration: none !important; background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size 180ms ease-out; }
.rf-nextcard:hover .rf-nextcard-go, .rf-nextcard:focus-visible .rf-nextcard-go, .rf-editorial .rf-next:hover { background-size: 100% 1px; }
.rf-editorial .rf-pe-quote, .rf-editorial blockquote { border-left: 2px solid #0a0a0a; padding-left: 20px; }
@media (max-width: 900px) { .rf-editorial .rf-decision--text .rf-decision-copy { grid-column: 1; } }
.rf-progress { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 60; transform-origin: 0 50%; background: var(--rf-ink); pointer-events: none; }
@media (max-width: 900px) { .rf-editorial .rf-sec { padding-top: 72px; } }
@media (prefers-reduced-motion: reduce) { .rf-editorial *, .rf-editorial *::before, .rf-editorial *::after { transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }
@media (max-width: 1023px) {
  .rf-editorial .rf-layout { display: block; }
  .rf-editorial .rf-index { display: none; }
}
@media (max-width: 760px) {
  .rf-editorial { --rf-sticky-top: 76px; --rf-sub-size: 22px; }
  .rf-editorial .rf-layout { width: calc(100% - 48px); }
  .rf-editorial .rf-sec { padding-top: 40px; }
  .rf-editorial .rf-sec-body { gap: 36px; padding-top: 24px; }
  .rf-editorial .rf-cols, .rf-editorial .rf-cards, .rf-editorial .rf-grid2, .rf-editorial .rf-grid3, .rf-editorial .rf-feature, .rf-editorial .rf-feature:nth-child(even) { grid-template-columns: minmax(0, 1fr); }
  .rf-editorial .rf-feature:nth-child(even) .rf-feature-copy, .rf-editorial .rf-feature:nth-child(even) .rf-feature-media { order: initial; }
  .rf-editorial .rf-feature { gap: 16px; padding: 16px 0; }
  .rf-editorial .rf-wire-gallery { grid-auto-columns: minmax(220px, 80%); }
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


/* ===== Swiss editorial monochrome spec (DESIGN_SPEC.md). Comes last so it wins. ===== */
.rf-editorial { --ink: #0a0a0a; --ink-2: #525252; --hair: rgba(10, 10, 10, .12);
  --rf-ink: var(--ink); --rf-text: var(--ink-2); --rf-muted: var(--ink-2); --rf-line: var(--hair); --rf-faint: var(--hair); --rf-panel: #fff; --rf-dark: var(--ink);
  --font-sans: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif; --font-mono: 'JetBrains Mono', 'SF Mono', ui-monospace, monospace;
  --rf-section-size: clamp(1.625rem, 2.8vw, 2.25rem); --rf-sub-size: 1.25rem; --rf-body-size: 1.0625rem; --rf-sticky-top: 96px;
  font-family: var(--font-sans); color: var(--ink); background: #fff; }
.rf-editorial ::selection { background: #0a0a0a; color: #fff; }
.rf-editorial :not(.abk, .abk *) { box-shadow: none !important; }
.rf-editorial [data-slot="button"], .rf-editorial [data-slot="toggle-group-item"], .rf-editorial [data-slot="toggle-group"], .rf-editorial .rf-frame, .rf-editorial .rf-zoom, .rf-editorial .rf-zoom-pill, .rf-editorial .rf-proto, .rf-editorial .rf-proto-head, .rf-editorial .rf-ds, .rf-editorial .rf-cjm, .rf-editorial .rf-chart, .rf-editorial .rf-card, .rf-editorial input, .rf-editorial textarea, .rf-editorial select { border-radius: 2px !important; }
.rf-editorial .rf-frame, .rf-editorial .rf-zoom { border: 1px solid var(--hair); background: #fff; }
.rf-editorial .rf-frame--gray, .rf-editorial .rf-kf-visual, .rf-editorial .rf-proto-head { background: #fff !important; border: 1px solid var(--hair); }
.rf-editorial .rf-ds { background: #0a0a0a !important; color: #f2f2f2; border: 0; }
.rf-editorial .rf-card, .rf-editorial .rf-chart { background: transparent; border: 0; }
:is(.rf-editorial h1, .rf-editorial h2, .rf-editorial h3, .rf-editorial h4, .rf-editorial p, .rf-editorial li, .rf-editorial dd, .rf-editorial dt, .rf-editorial figcaption):not(.abk *, .rf-deck *) { text-align: left; }
.rf-editorial .rf-proto, .rf-editorial .rf-proto * { text-align: left; }
.rf-editorial a:focus-visible, .rf-editorial button:focus-visible, .rf-editorial [tabindex]:focus-visible, .rf-editorial iframe:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.rf-editorial .rf-zoom:focus-visible { box-shadow: none !important; outline: 2px solid var(--ink); outline-offset: 2px; }
/* type */
.rf-editorial .rf-eyebrow, .rf-editorial .rf-sec-num, .rf-editorial .rf-index-label, .rf-editorial .rf-feature-copy > span, .rf-editorial .rf-sec-head span { font-family: var(--font-mono); font-size: .75rem; font-weight: 400; line-height: 1.4; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.rf-editorial .rf-sec-head { display: grid; grid-template-columns: minmax(0, 1fr); row-gap: 12px; padding-bottom: 0; border-bottom: 0; }
.rf-editorial .rf-sec-head .rf-sec-num, .rf-editorial .rf-sec-head h2 { grid-column: 1; }
.rf-editorial .rf-sec-head h2 { font-size: var(--rf-section-size); font-weight: 600; line-height: 1.18; letter-spacing: -.025em; color: var(--ink); max-width: 30ch; }
.rf-editorial .rf-sec-body { padding-top: 28px; gap: 64px; }
.rf-editorial .rf-sub > h3, .rf-editorial .rf-decision h3, .rf-editorial .rf-card > h3, .rf-editorial .rf-feature-copy h4 { font-size: 1.25rem; font-weight: 600; line-height: 1.3; letter-spacing: -.015em; color: var(--ink); }
.rf-editorial .rf-card > h3 { font-size: 1rem; }
.rf-editorial .rf-sub > h3 { margin-bottom: 28px; }
.rf-editorial .rf-text, .rf-editorial .rf-note, .rf-editorial .rf-num, .rf-editorial .rf-check, .rf-editorial .rf-ol, .rf-editorial .rf-insights > div, .rf-editorial .rf-feature-copy p { font-size: var(--rf-body-size); line-height: 1.68; font-weight: 400; color: var(--ink-2); }
.rf-editorial .rf-text, .rf-editorial .rf-note { max-width: 62ch; }
.rf-editorial .rf-text p + p { margin-top: 20px; }
.rf-editorial .rf-sub-below { margin-top: 40px; }
.rf-editorial .rf-cap, .rf-editorial figcaption { font-family: var(--font-mono); font-size: .8125rem; line-height: 1.5; color: var(--ink-2); margin-top: 12px; }
.rf-editorial .rf-frame figcaption::before, .rf-editorial .rf-cap::before { color: var(--ink-2); }
.rf-editorial blockquote, .rf-editorial .rf-pe-quote, .rf-editorial q { hanging-punctuation: first last; }
.rf-editorial .rf-pe-quote, .rf-editorial blockquote { border-left: 2px solid var(--ink); padding-left: 20px; font-size: 1.125rem; line-height: 1.55; color: var(--ink); }
/* grid: 1240 container, rail 3 / content 9 */
.rf-editorial .rf-layout { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 48px; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 48px; border-top: 0; }
.rf-editorial .rf-index { grid-column: span 3; top: var(--rf-sticky-top); padding: 112px 0 16px; }
.rf-editorial .rf-content { grid-column: span 9; }
.rf-editorial .rf-wrap { width: 100%; }
.rf-editorial .rf-sec { padding-top: 128px; }
.rf-editorial .rf-sec:first-child { padding-top: 112px; }
.rf-editorial .rf-index-label { font-size: 11px; margin-bottom: 16px; }
.rf-editorial .rf-index-list { gap: 0; }
.rf-editorial .rf-index-link { display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 13px; color: var(--ink-2); font-weight: 400; border: 0; }
.rf-editorial .rf-index-link span { font-family: var(--font-mono); font-size: 12px; }
.rf-editorial .rf-index-link[aria-current="location"] { color: var(--ink); font-weight: 600; transform: translateX(6px); }
.rf-editorial .rf-index-link[aria-current="location"]::before { content: ""; width: 4px; height: 4px; background: var(--ink); flex: none; }
/* demo */
.rf-demo { max-width: 1240px; margin: 48px auto 0; padding: 0 48px; }
.rf-demo figure { margin: 0; }
.rf-demo-box { border: 1px solid var(--ink); background: #fff; }
.rf-demo-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 44px; padding: 0 16px; border-bottom: 1px solid var(--ink); }
.rf .rf-demo-live { display: flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rf-demo-live > span { width: 6px; height: 6px; background: var(--ink); flex: none; }
.rf-demo-tools { display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--ink-2); }
.rf-demo-tools button { height: 32px; padding: 0 10px; border: 1px solid rgba(10, 10, 10, .2); border-radius: 0; background: #fff; color: var(--ink); font: inherit; letter-spacing: inherit; cursor: pointer; }
.rf-demo-tools button[aria-pressed="true"] { background: var(--ink); color: #fff; border-color: var(--ink); }
.rf-demo-tools .rf-demo-reset { margin-left: 12px; }
.rf-demo-view { min-height: 520px; padding: 32px; display: grid; place-items: center; background-color: #fff; background-image: radial-gradient(rgba(10, 10, 10, .14) 1px, transparent 1px); background-size: 24px 24px; }
.rf-demo-view > * { width: 100%; max-width: 1100px; }
.rf .rf-demo-cap { margin-top: 12px; font-family: var(--font-mono); font-size: 13px; line-height: 1.5; color: var(--ink-2); }
/* problem */
.rf-brief { display: grid; gap: 40px; }
.rf-tldr { padding: 24px 0; border-top: 1px solid var(--hair); border-bottom: 1px solid var(--hair); }
.rf-tldr .rf-eyebrow { font-size: 11px; }
.rf-tldr ul { list-style: none; padding: 0; margin: 14px 0 0; display: grid; gap: 8px; }
.rf .rf-tldr li { font-size: 16px; line-height: 1.55; color: var(--ink); }
.rf-tldr li::before { content: "— "; }
.rf-brief-text { display: grid; gap: 20px; }
.rf .rf-brief-text p { max-width: 62ch; font-size: var(--rf-body-size); line-height: 1.68; color: var(--ink-2); }
.rf .rf-brief-text b, .rf .rf-text b { font-weight: 600; color: var(--ink); }
/* decisions */
.rf-decisions { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--hair); }
.rf-decision { display: block; padding: 36px 0; border-top: 0; border-bottom: 1px solid var(--hair); }
.rf .rf-decision-meta { font-family: var(--font-mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.rf .rf-decision-meta b { font-weight: 400; color: var(--ink); }
.rf-editorial .rf-decision h3 { margin-top: 12px; }
.rf-decision-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; margin-top: 20px; }
.rf .rf-decision-cols p { font-size: 16px; line-height: 1.65; color: var(--ink-2); max-width: 60ch; }
.rf .rf-decision-cols .rf-decision-tag { margin-bottom: 8px; font-family: var(--font-mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--ink); }
.rf .rf-decision-cols .rf-decision-tag--no { color: var(--ink-2); }
.rf .rf-scar { margin-top: 20px; padding-left: 16px; border-left: 2px solid var(--ink); font-size: 16px; line-height: 1.65; color: var(--ink); max-width: 62ch; }
/* metrics */
.rf-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; border-top: 1px solid var(--hair); border-bottom: 1px solid var(--hair); }
.rf-metrics > div { display: flex; flex-direction: column; padding: 32px 24px 32px 0; }
.rf-metrics > div + div { padding-left: 24px; border-left: 1px solid var(--hair); }
.rf .rf-metric-num { order: 1; margin: 0; font-size: clamp(2.5rem, 4vw, 3.5rem); font-weight: 600; line-height: 1; letter-spacing: -.04em; font-variant-numeric: tabular-nums; color: var(--ink); }
.rf .rf-metric-label { order: 2; margin-top: 8px; font-size: 14px; font-weight: 600; color: var(--ink); }
/* takeaways */
.rf-takeaways { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--hair); }
.rf-takeaways li { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; padding: 28px 0; border-bottom: 1px solid var(--hair); }
.rf-takeaways li > span { grid-column: span 3; }
.rf .rf-takeaways li > p { grid-column: span 9; font-size: 16px; line-height: 1.68; color: var(--ink-2); max-width: 60ch; }
/* footer: next case study */
.rf-foot { max-width: 1240px; margin: 128px auto 0; padding: 0 48px 96px; }
.rf-editorial .rf-nextcard { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 32px; align-items: center; padding: 64px 0 0; border: 0; border-top: 1px solid var(--ink); color: inherit; text-decoration: none; }
.rf-nextcard-copy { grid-column: span 7; display: grid; gap: 12px; justify-items: start; }
.rf-editorial .rf-nextcard h2 { font-size: clamp(1.875rem, 3.5vw, 3rem); font-weight: 600; line-height: 1.1; letter-spacing: -.03em; color: var(--ink); }
.rf-editorial .rf-nextcard p { font-size: 16px; line-height: 1.6; color: var(--ink-2); max-width: 54ch; }
.rf-nextcard-row { display: flex; align-items: center; gap: 16px; margin-top: 16px; }
.rf-editorial .rf-nextcard-go { display: inline-flex; align-items: center; min-height: 44px; padding: 0 24px; border: 1px solid var(--ink); background: var(--ink); color: #fff; font-size: 14px; font-weight: 500; text-decoration: none; background-image: none; }
.rf-editorial .rf-nextcard:hover .rf-nextcard-go, .rf-editorial .rf-nextcard:focus-visible .rf-nextcard-go { background: #fff; color: var(--ink); text-decoration: none; }
.rf-nextcard-media { grid-column: span 5; display: block; overflow: hidden; border: 1px solid rgba(10, 10, 10, .15); border-radius: 0; aspect-ratio: 16 / 10; }
.rf-editorial .rf-nextcard-media img { width: 100%; height: 100%; aspect-ratio: auto; object-fit: cover; border: 0; border-radius: 0; opacity: 1; transform: none; }
.rf-editorial .rf-nextcard:hover .rf-nextcard-media img { transform: scale(1.05); }
.rf-kbd-hint { font-family: var(--font-mono); font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--ink-2); }
.rf-kbd-hint kbd { display: inline-block; min-width: 20px; margin-left: 4px; padding: 1px 5px; border: 1px solid var(--hair); font: inherit; text-align: center; }
.rf .rf-foot-all { display: flex; align-items: center; gap: 16px; margin-top: 48px; font-size: 14px; }
.rf-foot-all a { display: inline-flex; align-items: center; min-height: 44px; color: var(--ink); text-decoration: underline; text-underline-offset: 4px; }
/* motion only when allowed */
@media (prefers-reduced-motion: no-preference) {
  .rf-editorial .rf-index-link { transition: color 150ms ease, transform 150ms ease; }
  .rf-editorial .rf-nextcard-go { transition: background-color 150ms ease, color 150ms ease; }
  .rf-editorial .rf-nextcard-media img { transition: transform 300ms ease-out; }
}
@media (prefers-reduced-motion: reduce) { .rf-editorial .rf-nextcard:hover .rf-nextcard-media img { transform: none; } }
/* tablet and phone */
@media (max-width: 1023px) {
  .rf-editorial .rf-layout { display: block; }
  .rf-editorial .rf-content { grid-column: auto; }
}
@media (max-width: 767px) {
  .rf-editorial .rf-layout, .rf-demo, .rf-foot { padding-left: 24px; padding-right: 24px; }
  .rf-demo-tools { display: none; }
  .rf-demo-view { min-height: 0; padding: 16px; }
  .rf-editorial .rf-sec, .rf-editorial .rf-sec:first-child { padding-top: 72px; }
  .rf-decision-cols, .rf-metrics { grid-template-columns: minmax(0, 1fr); }
  .rf-metrics > div + div { padding-left: 0; border-left: 0; border-top: 1px solid var(--hair); }
  .rf-takeaways li { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .rf-takeaways li > span, .rf .rf-takeaways li > p { grid-column: 1; }
  .rf-editorial .rf-nextcard { grid-template-columns: minmax(0, 1fr); padding-top: 40px; }
  .rf-nextcard-copy, .rf-nextcard-media { grid-column: 1; }
  .rf-nextcard-media { order: -1; }
  .rf-kbd-hint { display: none; }
  .rf-foot { margin-top: 72px; padding-bottom: 64px; }
}
/* slight rounding on images and on boxed grids (demo canvas, tables, galleries) */
.rf-editorial { --rf-round: 6px; }
.rf-editorial .rf-frame, .rf-editorial .rf-zoom, .rf-editorial .rf-nextcard-media, .rf-editorial .rf-cjm, .rf-editorial .rf-ds, .rf-editorial .rf-kf-visual, .rf-editorial .rf-proto { border-radius: var(--rf-round) !important; overflow: hidden; }
.rf-editorial .rf-frame img, .rf-editorial .rf-feature-media img, .rf-editorial .rf-wire-gallery img, .rf-editorial main img, .rf-editorial figure > img, .rf-editorial video { border-radius: var(--rf-round); }
.rf-demo-box { border-radius: var(--rf-round); overflow: hidden; }
.rf-editorial .mus-screen, .rf-editorial .mus-loop { border-radius: var(--rf-round); }
/* design systems sit on near-black for emphasis, like Agentic SOC's */
.rf-editorial .rf-dark { padding: 40px; border-radius: var(--rf-round); background: #0a0a0a; color: #f2f2f2; }
.rf-editorial .rf-dark > h3, .rf-editorial .rf-dark h4, .rf-editorial .rf-dark .rf-card > h3 { color: #fff; }
.rf-editorial .rf-dark .rf-text, .rf-editorial .rf-dark .rf-note, .rf-editorial .rf-dark p, .rf-editorial .rf-dark small, .rf-editorial .rf-dark figcaption, .rf-editorial .rf-dark .rf-swatches div { color: #b8b8b8 !important; }
.rf-editorial .rf-dark .rf-frame, .rf-editorial .rf-dark .rf-zoom { border-color: rgba(255, 255, 255, .16); }
.rf-editorial .rf-dark .rf-swatches span { border-color: rgba(255, 255, 255, .2); }
.rf-editorial .rf-dark .rf-card img { box-sizing: border-box; max-width: 100%; padding: 16px; border-radius: var(--rf-round); background: #fff; }
.rf-editorial .rf-dark .rf-frame figcaption::before, .rf-editorial .rf-dark .rf-cap::before { color: #fff; }
@media (max-width: 767px) { .rf-editorial .rf-dark { padding: 24px 20px; } }
/* print: clean editorial PDF */
@media print {
  .no-print, .rf-progress, .rf-index, .rf-demo-bar, .rf-foot, nav, header { display: none !important; }
  .rf-editorial .rf-layout { display: block; padding: 0; }
  .rf-editorial .rf-sec { padding-top: 40px; }
  .rf-editorial section, .rf-editorial tr, .rf-editorial figure, .rf-decision, .rf-takeaways li { break-inside: avoid; page-break-inside: avoid; }
  .rf-demo-view { min-height: 0; background-image: none; }
  .rf-editorial a { color: inherit; text-decoration: none; }
}

/* ---- Below-hero system: monochrome frame, pastel colour blocks, pill buttons ---- */
.rf-editorial { --rf-round: 8px; --blk-lime: #dceeb1; --blk-lilac: #c5b0f4; --blk-cream: #f4ecd6; --blk-pink: #efd4d4; --blk-mint: #c8e6cd; --blk-coral: #f3c9b6; --hair: #e6e6e6; --rf-line: #e6e6e6; --surface-soft: #f7f7f5; }
.rf-editorial .rf-layout, .rf-editorial .rf-foot, .rf-editorial .rf-demo { --font-sans: 'Inter', -apple-system, sans-serif; --ink: #000; --ink-2: #4d4d4d; --rf-body-size: 1.125rem; font-family: var(--font-sans); font-feature-settings: "kern"; }
.rf-editorial .rf-layout .rf-sec-head h2, .rf-editorial .rf-layout .rf-sec h2 { font-size: clamp(2.5rem, 4.4vw, 4rem); font-weight: 340; line-height: 1.1; letter-spacing: -0.015em; color: #000; }
.rf-editorial .rf-layout .rf-sub > h3, .rf-editorial .rf-layout .rf-decision h3 { font-size: 1.625rem; font-weight: 540; line-height: 1.35; letter-spacing: -0.01em; color: #000; }
.rf-editorial .rf-layout h4, .rf-editorial .rf-layout .rf-feature-copy h4 { font-size: 1.25rem; font-weight: 540; line-height: 1.4; letter-spacing: -0.005em; color: #000; }
.rf-editorial .rf-layout .rf-text, .rf-editorial .rf-layout .rf-note, .rf-editorial .rf-layout .rf-check, .rf-editorial .rf-layout .rf-ol, .rf-editorial .rf-layout .rf-feature-copy p, .rf-editorial .rf .rf-brief-text p, .rf-editorial .rf-layout p { font-weight: 330; line-height: 1.45; letter-spacing: -0.01em; }
.rf-editorial .rf-layout .rf-text, .rf-editorial .rf-layout .rf-feature-copy p { font-size: 1.125rem; }
.rf-editorial .rf-layout b, .rf-editorial .rf-layout strong { font-weight: 540; }
.rf-editorial .rf-layout .rf-eyebrow, .rf-editorial .rf-layout .rf-sec-num, .rf-editorial .rf-layout .rf-sec-head span, .rf-editorial .rf-layout .rf-feature-copy > span, .rf-editorial .rf-layout .rf-decision-meta, .rf-editorial .rf-foot .rf-eyebrow { font-size: .8125rem; letter-spacing: .04em; }
/* colour blocks */
.rf-editorial .rf-tldr, .rf-editorial .rf-decision, .rf-editorial .rf-metrics, .rf-editorial .rf-takeaways, .rf-editorial .rf-insights, .rf-editorial .rf-nextcard { border: 0 !important; border-radius: 24px; padding: 48px; }
.rf-editorial .rf-tldr { background: var(--blk-lime); }
.rf-editorial .rf-decisions { border: 0; display: grid; gap: 16px; }
.rf-editorial .rf-decision { background: var(--blk-cream); }
.rf-editorial .rf-decision:nth-child(even) { background: var(--blk-pink); }
.rf-editorial .rf .rf-scar, .rf-editorial .rf-scar { border-left-color: #000; }
.rf-editorial .rf-metrics { background: var(--blk-mint); }
.rf-editorial .rf-metrics > div { padding: 0 24px 0 0; }
.rf-editorial .rf-metrics > div + div { padding-left: 24px; border-left-color: rgba(0, 0, 0, .15); }
.rf-editorial .rf-takeaways { background: var(--blk-lilac); padding-top: 24px; padding-bottom: 24px; }
.rf-editorial .rf-takeaways li { border-bottom-color: rgba(0, 0, 0, .15); }
.rf-editorial .rf-takeaways li:last-child { border-bottom: 0; }
.rf-editorial .rf .rf-takeaways li > p, .rf-editorial .rf-takeaways li > p { color: #000; }
.rf-editorial .rf-insights { background: var(--blk-cream); }
.rf-editorial .rf-nextcard { background: var(--blk-coral); margin-top: 24px; }
.rf-editorial .rf-nextcard p, .rf-editorial .rf-tldr li, .rf-editorial .rf-decision p, .rf-editorial .rf-metrics * { color: #000; }
.rf-editorial .rf-nextcard h2 { font-weight: 340; letter-spacing: -0.015em; }
/* dark design-system panels: inverse block */
.rf-editorial .rf-ds, .rf-editorial .rf-dark { border-radius: 24px !important; }
.rf-editorial .rf-dark { padding: 48px; background: #000; }
.rf-editorial .rf-ds { background: #000 !important; }
/* cards and frames */
.rf-editorial .rf-layout .rf-card { border-radius: var(--rf-round); }
/* pill buttons */
.rf-editorial .rf-nextcard-go, .rf-editorial .rf-foot-all a, .rf-editorial .rf-zoom-pill, .rf-editorial .rf-demo-tools button, .rf-editorial .rf-deck-controls button { border-radius: 50px !important; }
.rf-editorial .rf-nextcard-go { padding: 10px 20px; font-size: 1rem; font-weight: 480; background: #000; border-color: #000; }
.rf-editorial .rf-nextcard:hover .rf-nextcard-go, .rf-editorial .rf-nextcard:focus-visible .rf-nextcard-go { background: #fff; color: #000; border-color: #fff; }
.rf-editorial .rf-foot-all a { padding: 8px 18px; border: 1px solid #000; text-decoration: none; font-weight: 480; }
.rf-editorial .rf-foot-all a:hover { background: #000; color: #fff; }
.rf-editorial .rf-demo-tools button { padding: 0 14px; }
.rf-editorial .rf-demo-box { border-radius: 24px; overflow: hidden; border-color: #e6e6e6; }
.rf-editorial .rf-demo-bar { border-bottom-color: #e6e6e6; }
.rf-editorial .rf-layout :is([data-slot="button"], [data-slot="toggle-group-item"]):not(.rf-ds *, .abk *, .mus-app *, .rf-dark *) { border-radius: 50px !important; }
.rf-editorial .rf-layout [data-slot="toggle-group"]:not(.rf-ds *, .abk *, .mus-app *) { gap: 6px; border: 0 !important; }
.rf-editorial .sn-talk { font-size: 1.25rem !important; line-height: 1.45 !important; letter-spacing: -0.01em; }
.rf-editorial .rf-proto { border: 0 !important; border-radius: 24px !important; background: var(--surface-soft); padding: 48px; }
.rf-editorial .rf-proto-head { border: 0 !important; padding: 0 !important; background: none !important; font-family: var(--font-mono); font-size: .8125rem; letter-spacing: .04em; text-transform: uppercase; color: var(--ink-2); }
.rf-editorial .rf-proto-title { font-size: 1.625rem; font-weight: 540; padding-left: 0 !important; }
.rf-editorial .rf-proto-note { padding-left: 0 !important; }
.rf-editorial .rf-proto [data-slot="button"], .rf-editorial .rf-layout a[data-slot="button"] { border-radius: 50px !important; padding: 10px 20px; height: auto; background: #000; color: #fff; }
@media (max-width: 767px) {
  .rf-editorial .rf-tldr, .rf-editorial .rf-decision, .rf-editorial .rf-metrics, .rf-editorial .rf-takeaways, .rf-editorial .rf-insights, .rf-editorial .rf-nextcard, .rf-editorial .rf-dark { padding: 28px 20px; border-radius: 20px !important; }
  .rf-editorial .rf-metrics > div { padding: 16px 0; }
  .rf-editorial .rf-metrics > div + div { padding-left: 0; border-left: 0; border-top: 1px solid rgba(0, 0, 0, .15); }
  .rf-editorial .rf-demo-box { border-radius: 16px; }
  .rf-editorial .rf-proto { padding: 28px 20px; border-radius: 20px !important; }
  .rf-editorial .sn-talk { font-size: 1.0625rem !important; }
}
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

function Section({ n, num, title, headline, children }: { n: number; num: number; title: string; headline?: string; children: ReactNode }) {
  return (
    <section id={sectionId(n)} className="rf-sec rf-wrap" aria-labelledby={`${sectionId(n)}-title`}>
      <div className="rf-sec-head"><span className="rf-sec-num">{String(num).padStart(2, '0')} — {title}</span><h2 id={`${sectionId(n)}-title`}>{headline ?? title}</h2></div>
      <div className="rf-sec-body">{children}</div>
    </section>
  );
}

function Sub({ title, intro, aside, children, dark = false }: { title?: string; intro?: ReactNode; aside?: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <div className={`rf-sub${dark ? ' rf-dark' : ''}`}>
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
      {items.map((t, i) => <li key={i}><span>{t}</span></li>)}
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
    <Tabs value={String(active)} onValueChange={(v) => setSelected(Number(v))} className="gap-6">
      {personas.length > 1 && (
        <TabsList variant="line" aria-label="Target user profiles">
          {personas.map((person, i) => <TabsTrigger key={person.title} value={String(i)}>{titleCase(person.title.split(':')[0])}</TabsTrigger>)}
        </TabsList>
      )}
      <TabsContent value={String(active)} className="rf-profile-panel">
        <Frame src={profile.image} alt={profile.title} />
        <div><h4>{profile.title}</h4>{structured ? <dl className="rf-profile-fields">{parts.map((part, i) => { const [label, ...value] = part.split(':'); return <div key={i}><dt>{titleCase(label)}</dt><dd>{value.join(':').trim()}</dd></div>; })}</dl> : <p className="rf-text">{profile.description}</p>}</div>
      </TabsContent>
    </Tabs>
  );
}

const featureTitle = (title: string) => title === title.toUpperCase() ? titleCase(title).replace(/\b(Ai|Ui|Ux|Ciso|Soc|Html|Js)\b/g, (word) => word.toUpperCase()) : title;

// Problem: a 15-second summary between hairlines, then two short paragraphs that open with a bold lead-in.
function ProblemBrief({ b, image }: { b: any; image?: string }) {
  return (
    <div className="rf-brief">
      <div className="rf-tldr">
        <p className="rf-eyebrow">Core bottlenecks (15-second summary)</p>
        <ul>{b.stakes.map((t: string) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="rf-brief-text">
        <p><b>{b.contextLead}</b> {b.context}</p>
        <p><b>{b.frictionLead}</b> {b.friction}</p>
      </div>
      {image && <Frame src={image} alt="Four staff roles (curator, programs coordinator, marketing specialist, visitor services coordinator), six tools (Slack, Google Calendar, Asana, Mailchimp, Google Drive, Airtable) and 59 events a year" caption="Four people, six tools, 59 events a year" />}
    </div>
  );
}

// Decisions: the limit we worked inside, the option we kept and the one we dropped, and any failure from testing.
function DecisionList({ items }: { items: any[] }) {
  return (
    <ol className="rf-decisions">
      {items.map((d, i) => (
        <li key={d.title} className="rf-decision">
          <p className="rf-decision-meta"><b>Decision {String(i + 1).padStart(2, '0')}</b> / Constraint: {d.constraint}</p>
          <h3>{d.title}</h3>
          <div className="rf-decision-cols">
            <div><p className="rf-decision-tag">Chosen solution</p><p>{d.chosen}</p></div>
            <div><p className="rf-decision-tag rf-decision-tag--no">Rejected alternative</p><p>{d.rejected}</p></div>
          </div>
          {d.scar && <p className="rf-scar">{d.scar}</p>}
        </li>
      ))}
    </ol>
  );
}

// Takeaways in the writer's own words: each paragraph is one row between hairlines, numbered on the left.
function TakeawayList({ items }: { items: string[] }) {
  return (
    <ol className="rf-takeaways">
      {items.map((t, i) => (
        <li key={i}><span className="rf-eyebrow">{String(i + 1).padStart(2, '0')} / Takeaway</span><p>{t}</p></li>
      ))}
    </ol>
  );
}

function FeatureRows({ items }: { items: { title: string; description: string; image?: string; visual?: ReactNode }[] }) {
  return <div className="rf-feature-list">{items.map((item, i) => (
    <article key={item.title} className={`rf-feature${item.image || item.visual ? '' : ' rf-feature--text'}`}>
      <div className="rf-feature-copy"><h4>{featureTitle(item.title)}</h4><p className="rf-text">{item.description}</p></div>
      {(item.image || item.visual) && <div className="rf-feature-media">{item.visual ?? <Frame src={item.image!} alt={featureTitle(item.title)} />}</div>}
    </article>
  ))}</div>;
}

type AccItem = { label: string; blocks: { label?: string; text: string }[]; image?: string; visual?: ReactNode };
// One list; the first row starts open, every row opens and closes on click.
function AccordionList({ items }: { items: AccItem[] }) {
  return (
    <Accordion type="multiple" defaultValue={['0']} className="max-w-3xl">
      {items.map((it, i) => (
        <AccordionItem key={it.label} value={String(i)}>
          <AccordionTrigger>{featureTitle(it.label)}</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4">
            {it.blocks.map((b, k) => <p key={k}>{b.label && <b>{b.label} </b>}{b.text}</p>)}
            {it.image && <img src={it.image} alt={it.label} loading="lazy" decoding="async" />}
            {it.visual && <div className="h-64">{it.visual}</div>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

// Name on the left, explanation on the right. Used wherever a set of cards would only hold a title and a sentence.
// Usage: <Rows items={[{ title: 'Context', text: '…' }]} />   Pass an id to make a row something Answers can link to.
function Rows({ items, head }: { items: { title: string; text: ReactNode; id?: string }[]; head?: [string, string] }) {
  return (
    <Table className="rf-rows">
      {head && <TableHeader className="max-sm:hidden"><TableRow><TableHead className="w-1/3">{head[0]}</TableHead><TableHead>{head[1]}</TableHead></TableRow></TableHeader>}
      <TableBody>
        {items.map((it) => (
          <TableRow key={it.title} id={it.id} className="scroll-mt-28 max-sm:grid max-sm:py-4">
            <TableHead scope="row" className="max-sm:pt-0 max-sm:pb-1 sm:w-1/3">{it.title}</TableHead>
            <TableCell className="max-sm:p-0">{it.text}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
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
              <rect x={x} y={y} width={bw} height={h} fill="#131313" />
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
const bundled = import.meta.glob(['../../images/deck/*.jpg', '../../images/abd/*.jpg', '../../images/cez/*.jpg', '../../images/soc-*.{jpg,png}', '../../images/museon-ia.png', '../../images/museon-field-*.jpg', '../../images/art-beyond-dimension-*.jpg', '../../images/pixela/*.{jpg,mp4}', '../../videos/soc-*.{mp4,jpg}'], { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const publicUrl = (path: string) => bundled[`../../${path}`] ?? `${((import.meta as any).env?.BASE_URL ?? '/').replace(/\/$/, '')}/${path}`;

function FinalVideo({ src, poster, label }: { src: string; poster?: string; label?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="rf-frame rf-frame--gray" style={{ background: '#0c0c11', borderColor: '#0c0c11' }}>
      <video aria-label={label} src={publicUrl(src)} poster={poster ? publicUrl(poster) : undefined} controls muted loop playsInline autoPlay={!reduce} preload="metadata" style={{ aspectRatio: '1280 / 800' }} />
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
            <h4>{v.title}</h4>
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
        <span className="rf-zoom-pill" aria-hidden="true">Expand view</span>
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
        <h4>Colour</h4>
        <div className="rf-ds-ramp">{d.surfaces.map((c) => <div key={c.hex} style={{ background: c.hex }}><span>{c.name}</span><code>{c.hex}</code></div>)}</div>
        <ul className="rf-ds-status">{d.status.map((c) => <li key={c.hex}><i style={{ background: c.hex }} />{c.name}<code>{c.hex}</code></li>)}</ul>
      </div>
      <div>
        <h4>Type and spacing</h4>
        <ul className="rf-ds-fonts">{d.fonts.map((f) => <li key={f.name}><span style={{ fontFamily: f.css }}>{f.name}</span><small>{f.use}</small></li>)}</ul>
        <p className="rf-ds-row"><small>Type</small>{d.scale.length} steps, {d.scale[0]} to {d.scale[d.scale.length - 1]} px</p>
        <p className="rf-ds-row"><small>Space</small>{d.spacing.join(' · ')} px</p>
        <p className="rf-ds-row"><small>Motion</small>{d.motion}</p>
      </div>
      <div>
        <h4>Components</h4>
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
  // Images above the target load lazily while the page scrolls and push it down, so re-aim until it holds still.
  const jump = () => {
    const target = document.querySelector(`[data-persona="${u.name}"]`)?.closest('.rf-sub') as HTMLElement | null;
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
    const sub = document.querySelector(`[data-persona="${u.name}"]`)?.closest('.rf-sub');
    setScreen(sub?.querySelector('h3')?.textContent ?? null);
  }, [u.name]);
  return (
    <Tabs value={String(active)} onValueChange={(v) => setActive(Number(v))} className="gap-8">
      <TabsList variant="line" id="rf-personas" aria-label="User personas" className="max-sm:gap-5">
        {personas.map((x, i) => (
          <TabsTrigger key={x.name} value={String(i)}>{x.name}</TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value={String(active)}>
        <Rows items={[
          { title: u.role, text: <blockquote>“{u.quote}”</blockquote> },
          ...(u.wants ?? [{ lead: 'Needs', text: u.needs.join(' ') }]).map((w: { lead: string; text: string }) => ({ title: w.lead, text: w.text })),
          { title: 'See it in the design', text: <Button variant="link" className="h-auto p-0 text-left text-base whitespace-normal underline underline-offset-4" onClick={jump}>{screen ?? `${u.name}'s screens`}</Button> },
        ]} />
      </TabsContent>
    </Tabs>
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
    <p data-persona={name}>
      For <Button variant="link" className="h-auto p-0 text-base" onClick={open} aria-label={`${name}, show the persona`}>{name}</Button>: {need.charAt(0).toLowerCase() + need.slice(1)}
    </p>
  );
}

// Next case study: number and category, title, one line, a black button and the picture. The whole block is one link.
function NextCard({ link }: { link: string }) {
  const id = link.split('/').pop() ?? '';
  const at = workProjects.findIndex((x) => x.id === id);
  const w = workProjects[at];
  const next = projectsData[id];
  if (!w || !next) return null;
  const line = String(next.overview ?? w.description).split(/(?<=\.)\s/)[0];
  return (
    <Link className="rf-nextcard" to={link}>
      <div className="rf-nextcard-copy">
        <span className="rf-eyebrow">Next case study / {String(at + 1).padStart(2, '0')} — {w.tags}</span>
        <h2>{w.title}</h2>
        <p>{line}</p>
        <span className="rf-nextcard-row"><span className="rf-nextcard-go">Read case study →</span><span className="rf-kbd-hint" aria-hidden="true">or press <kbd>→</kbd></span></span>
      </div>
      <span className="rf-nextcard-media"><img src={w.image} alt="" loading="lazy" /></span>
    </Link>
  );
}

type Demo = { name: string; presets: string[]; fig: string; render: (preset: number, reset: number) => ReactNode };

// The first thing on the page: the working prototype in a black frame, with a toolbar of preset states and a reset.
function DemoFrame({ demo }: { demo: Demo }) {
  const [preset, setPreset] = useState(0);
  const [reset, setReset] = useState(0);
  return (
    <section id="demo" className="rf-demo" aria-label={`Live prototype: ${demo.name}`}>
      <figure>
        <div className="rf-demo-box">
          <div className="rf-demo-bar no-print">
            <p className="rf-demo-live"><span aria-hidden="true" />Live prototype — {demo.name}</p>
            <div className="rf-demo-tools" role="group" aria-label="Prototype state">
              <span aria-hidden="true">State:</span>
              {demo.presets.map((label, i) => <button key={label} type="button" aria-pressed={preset === i} onClick={() => { setPreset(i); setReset((r) => r + 1); }}>{label}</button>)}
              <button type="button" className="rf-demo-reset" onClick={() => { setPreset(0); setReset((r) => r + 1); }}>↺ Reset</button>
            </div>
          </div>
          <div className="rf-demo-view">{demo.render(preset, reset)}</div>
        </div>
        <figcaption className="rf-demo-cap">Fig 1.0 — {demo.fig}</figcaption>
      </figure>
    </section>
  );
}

// ArrowRight opens the next case study, ArrowLeft the previous one, Escape goes back to the work list. Only when
// nothing else has focus, so arrow keys keep working inside toggles, demos and fields.
function useCaseKeys(id: string, next?: string) {
  const navigate = useNavigate();
  useEffect(() => {
    const prev = Object.values(projectsData).find((x: any) => x.nextProject?.link === `/project/${id}`)?.id;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
      const a = document.activeElement as HTMLElement | null;
      const free = !a || a === document.body || a.classList.contains('rf-nextcard');
      if (!free || document.querySelector('[role="dialog"]') || document.fullscreenElement) return;
      if (e.key === 'ArrowRight' && next) { e.preventDefault(); navigate(next); }
      else if (e.key === 'ArrowLeft' && prev) { e.preventDefault(); navigate(`/project/${prev}`); }
      else if (e.key === 'Escape') { e.preventDefault(); navigate('/#work'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [id, next, navigate]);
}

function CaseShell({ p, sections, demo }: { p: any; sections: { title: string; headline?: string; body: ReactNode }[]; demo?: Demo }) {
  useCaseKeys(p.id, p.nextProject?.link);
  const [active, setActive] = useState(0);
  const shell = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setActive(0);
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nodes = shell.current?.querySelectorAll<HTMLElement>('.rf-sec') ?? [];
        const nav = index.current;
        const stickyTop = shell.current ? parseFloat(getComputedStyle(shell.current).getPropertyValue('--rf-sticky-top')) || 104 : 104;
        const threshold = nav && window.innerWidth < 1024 ? stickyTop + nav.offsetHeight + 24 : stickyTop + 28;
        let current = 0;
        nodes.forEach((node, i) => { if (node.getBoundingClientRect().top <= threshold) current = i; });
        setActive(current);
        const box = shell.current?.getBoundingClientRect();
        if (box && bar.current) bar.current.style.transform = `scaleX(${Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)))})`;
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
    if (!nav || !link || window.innerWidth >= 1024) return;
    const a = link.getBoundingClientRect(), b = nav.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) nav.scrollLeft += a.left - b.left - 12;
  }, [active]);
  return (
    <div className="rf rf-editorial" ref={shell}>
      <style>{rfCss}</style>
      <div ref={bar} className="rf-progress no-print" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      {demo && <DemoFrame key={p.id} demo={demo} />}
      <div className="rf-layout">
        <nav ref={index} className="rf-index no-print" aria-label="Case study sections">
          <p className="rf-index-label">Index</p>
          <ol className="rf-index-list">{sections.map((s, i) => <li key={s.title}><a className="rf-index-link" href={`#${sectionId(i)}`} aria-current={active === i ? 'location' : undefined} onClick={(e) => { e.preventDefault(); const target = document.getElementById(sectionId(i)); if (!target) return; setActive(i); target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }}>{s.title}</a></li>)}</ol>
        </nav>
        <div className="rf-content">
          {sections.map((s, i) => <Section key={`${p.id}-${s.title}`} n={i} num={i + (demo ? 2 : 1)} title={s.title} headline={s.headline}>{s.body}</Section>)}
          {p.timeline?.toLowerCase().includes('ongoing') && <p className="rf-text pt-16">Work in progress. The platform is still being built.</p>}
        </div>
      </div>
      <div className="rf-foot">
        {p.nextProject && <NextCard link={p.nextProject.link} />}
        <p className="rf-foot-all no-print"><Link to="/#work">All projects</Link><span className="rf-kbd-hint" aria-hidden="true">or press <kbd>Esc</kbd></span></p>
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
  const found = ids.map((id) => problems.find((x) => x.n === id)).filter(Boolean);
  // Scrolls by hand: the site's router owns the part of the address after the #.
  const go = (n: string) => document.getElementById(`problem-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return (
    <p>
      Solves{' '}
      {found.map((pr, i) => (
        <Fragment key={pr.n}>
          {i > 0 && ', '}
          <Button variant="link" className="h-auto p-0 text-base" onClick={() => go(pr.n)}>{pr.title}</Button>
        </Fragment>
      ))}
    </p>
  );
}

function ToolSprawl() {
  return (
    <div className="rf-two">
      <div>
        <h4>Four tools, four logins</h4>
        <Table>
          <TableBody>
            {['Endpoint protection (EDR)', 'Threat intelligence', 'Security information (SIEM)', 'Ticketing'].map((name) => (
              <TableRow key={name}><TableCell>{name}</TableCell></TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div>
        <h4>One analyst, switching between them by hand</h4>
        <Table>
          <TableBody>
            {['Same fact, pulled from 3 places', 'Same checklist, every new customer', 'Alerts triaged one at a time'].map((t) => (
              <TableRow key={t}><TableCell>{t}</TableCell></TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function ProblemList({ items }: { items: { n: string; title: string; text: string }[] }) {
  return <Rows items={items.map((pr) => ({ id: `problem-${pr.n}`, title: pr.title, text: pr.text }))} />;
}

function RequestFlow() {
  const steps = [
    { k: 'Request', t: '“Look into this alert”', d: 'Briefed like a colleague, in plain language.' },
    { k: 'Coordinator', t: 'Main orchestrator', d: 'Understands the request and picks who does it.' },
    { k: 'Specialists', t: 'Narrow agents', d: 'Triage, onboarding, threat intel, compliance: one job each.' },
    { k: 'Policy gate', t: 'Your rules', d: 'Every action is checked against its autonomy level.' },
    { k: 'Tools', t: 'EDR, SIEM, intel, tickets', d: 'The existing tools, called on the analyst’s behalf.' },
  ];
  return (
    <>
      <Rows head={['What a request passes through', 'What happens there']} items={steps.map((st, i) => ({ title: `${i + 1}. ${st.k}`, text: <>{st.t}<span className="block text-muted-foreground">{st.d}</span></> }))} />
    </>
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
  const [all, setAll] = useState(false);
  const filtered = pick === 'All' ? items : items.filter((it) => group(it.who) === pick);
  // Three rows by default, one from each area first, so every theme is seen before the rest.
  const areas = [...new Set(filtered.map((it) => it.area ?? ''))];
  const firstPicks = new Set<Quote>();
  for (let round = 0; firstPicks.size < Math.min(3, filtered.length); round++) areas.forEach((a) => { const r = filtered.filter((it) => (it.area ?? '') === a)[round]; if (r && firstPicks.size < 3) firstPicks.add(r); });
  const shown = all ? filtered : filtered.filter((it) => firstPicks.has(it));
  const plural = (g: string) => (g === 'Other roles' ? g : `${g}s`);
  return (
    <div className="flex flex-col gap-4">
      {groups.length > 1 && (
        <ToggleGroup type="single" size="sm" value={pick} onValueChange={(v) => v && setPick(v)} aria-label="Filter quotes by role" className="flex-wrap">
          {['All', ...groups].map((g) => (
            <ToggleGroupItem key={g} value={g}>
              {g === 'All' ? 'All' : plural(g)} {g === 'All' ? items.length : items.filter((it) => group(it.who) === g).length}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      <Table className="rf-rows" aria-label="What we heard and what changed">
        <TableHeader className="max-sm:hidden">
          <TableRow><TableHead className="w-[55%]">What we heard</TableHead><TableHead>What changed in the product</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((it, i) => (
            <Fragment key={it.quote}>
              {it.area && it.area !== shown[i - 1]?.area && (
                <TableRow><TableHead colSpan={2} scope="colgroup" className="pt-8">{it.area}</TableHead></TableRow>
              )}
              <TableRow className="max-sm:grid max-sm:gap-3 max-sm:py-4">
                <TableCell className="max-sm:p-0"><blockquote>“{it.quote}”</blockquote><p className="text-sm text-muted-foreground">{it.who}</p></TableCell>
                <TableCell className="font-medium max-sm:p-0">{it.change}</TableCell>
              </TableRow>
            </Fragment>
          ))}
        </TableBody>
      </Table>
      {filtered.length > 3 && <Button variant="outline" className="self-start" onClick={() => setAll((v) => !v)} aria-expanded={all}>{all ? 'Show fewer' : `Show all ${filtered.length}`}</Button>}
    </div>
  );
}

// Card sort findings, stacked beside the deck: number, short title, two or three lines.
function Findings({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="flex flex-col gap-8">
      {items.map((f) => <div key={f.title}><h4>{f.title}</h4><p>{f.text}</p></div>)}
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
    <div className="rf-deck dark" tabIndex={0} onKeyDown={onKey} aria-label="Card sort: right arrow for I use it, left arrow for I don't">
      <div className="rf-deck-stage">
        {done ? (
          <div className="rf-deck-done">
            <p>You've sorted all {cards.length} cards.</p>
            <Button variant="outline" onClick={() => { setI(0); setLast(null); }}>Start over</Button>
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
        <Button variant="outline" onClick={() => vote('skip')} disabled={done}>Don't use</Button>
        <span className="rf-deck-count">{Math.min(i + 1, cards.length)} / {cards.length}</span>
        <Button variant="outline" onClick={() => vote('use')} disabled={done}>Use it</Button>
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
  return [
    {
      title: 'Summary',
      body: (
        <>
          <Rows items={[{ title: 'Context', text: p.problemIntro ? `${p.problemIntro} ${p.problem}` : p.problem }, { title: 'Goal', text: p.goal ?? p.question }]} />
          {p.productMoment && <Sub title={p.productMoment.title} intro={p.productMoment.intro} />}
          <Sub title="What I did" intro={p.disclosure}>
            <Rows items={p.contribution.map((c: any) => ({ title: c.title, text: c.description }))} />
          </Sub>
        </>
      ),
    },
    {
      title: 'The Problem',
      body: (
        <>
          <Sub title="Where it started"><ToolSprawl /></Sub>
          <Sub title="Who it is for" intro="The three personas are workshop participants, with names changed. Pick one to see what they need.">
            <Rows items={p.audiences.map((a: any) => ({ title: a.title, text: a.description }))} />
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
                  <li key={st.title}><h4>{i + 1}. {st.title}</h4><p>{st.text}</p></li>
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
              <FinalVideo src={p.roleLogin.src} poster={p.roleLogin.poster} label={p.roleLogin.caption} />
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
            <Sub title="Session 2: the CISO plugin and the console" intro="We demoed both ways in to security leaders and analysts. They challenged us on reports, permissions and how much the agents may do alone.">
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
            ? <Sub><TakeawayList items={p.reflection} /></Sub>
            : <Sub><TakeawayList items={paragraphs(p.takeaways)} /></Sub>}
        </>
      ),
    },
  ];
}

// The SOC screens are real snapshots of the product; they sit in the same frames as every other image.
// Pixela: each character's finished model, with the drawing it was modelled from.
function CharacterTabs({ items }: { items: { name: string; slug: string; text: string }[] }) {
  return (
    <Tabs defaultValue={items[0].slug} className="gap-6">
      <TabsList variant="line" aria-label="Characters" className="max-sm:gap-5">
        {items.map((c) => <TabsTrigger key={c.slug} value={c.slug}>{c.name}</TabsTrigger>)}
      </TabsList>
      {items.map((c) => (
        <TabsContent key={c.slug} value={c.slug} className="flex flex-col gap-6">
          <p className="rf-text max-w-prose">{c.text}</p>
          <div className="rf-two">
            <Frame src={publicUrl(`images/pixela/blueprint-${c.slug}.jpg`)} alt={`Line drawing of ${c.name} from the front and side`} caption="Drawing" />
            <Frame src={publicUrl(`images/pixela/character-${c.slug}.jpg`)} alt={`3D model of ${c.name} from the front and side`} caption="3D model" />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

function pixelaSections(p: any): { title: string; body: ReactNode }[] {
  const pic = (name: string) => publicUrl(`images/pixela/${name}.jpg`);
  return [
    { title: 'Summary', body: (
      <>
        <Rows items={[
          { title: 'Why we made it', text: 'We felt art was losing its audience while video games kept growing, so we made a game you play inside the minds of artists.' },
          { title: 'Story', text: 'A research project sets out to understand the minds of great artists. A programming error in its AI becomes conscious. That error is Pixela.' },
          { title: "The player's goal", text: 'Escape the scientists who hold Pixela captive by travelling through portals. The scientists stand for technology, and for losing touch with art.' },
        ]} />
        <Sub title="How the idea changed" intro={'Pixela started as a fairy navigating a world of technology, because fairies symbolize nature. Discussing it with the team, we began to imagine the fairy travelling through the world of artists. Then we changed the concept: she became a robot, an artificial intelligence that goes inside the brain of each artist, and the artists attack her.\n\nThrough this video game we are trying to explain the controversy between art and artificial intelligence, and the clash between what is made by humans and what is made by machines.'} />
        {!bandCfg(p) && <Sub title="Demo" intro="A minute of play through the three levels, recorded in December 2018. The captions are in Spanish and there is no sound.">
          <div className="rf-frame">
            <video src={publicUrl('images/pixela/demo.mp4')} poster={publicUrl('images/pixela/demo-poster.jpg')} aria-label="Gameplay of Pixela in the Van Gogh, Escher and Dalí levels, with each artist catching her" controls muted playsInline preload="none" style={{ aspectRatio: '16 / 9' }} />
          </div>
        </Sub>}
        {!bandCfg(p) && <Sub title="What I did" intro="I led the idea and programmed the whole game. My teammates created the graphics.">
          <Rows items={[
            { title: 'Idea', text: 'I led the concept: an AI escaping through the minds of three artists.' },
            { title: 'Programming', text: 'I programmed the entire game in Unity with C#.' },
            { title: '3D modelling', text: 'I made the Dalí character in 3D.' },
            { title: 'Voices', text: "I recorded the characters' voices." },
          ]} />
        </Sub>}
        {!bandCfg(p) && <Sub title="Where Pixela is held"><Frame src={pic('lab')} alt="Pixela floating in a glass capsule in a dark laboratory" gray /></Sub>}
      </>
    ) },
    { title: 'Levels', body: (
      <Sub title="Three artists, three ways to play" intro="The rules of each level come from the artist's life and work.">
        <FeatureRows items={p.levels.map((l: any) => ({ ...l, image: publicUrl(l.image) }))} />
      </Sub>
    ) },
    { title: 'Characters', body: (
      <>
        <Sub title="From drawing to 3D model" intro="Each character was drawn from the front and side first, then modelled in 3D.">
          <CharacterTabs items={p.characters} />
        </Sub>
        <Sub title="A costume for each world" intro="The team also explored versions of Pixela's dress in the colours of each artist.">
          <Frame src={pic('costumes')} alt="Pixela in four dresses: the original blue, orange for Van Gogh, pale yellow for Dalí and green for Escher" />
        </Sub>
      </>
    ) },
    { title: 'Visual Design', body: (
      <>
        <Sub title="Logo" intro="Each letter of the name is drawn in the style of a different artist or movement.">
          <div className="rf-frame">
            <video src={publicUrl('images/pixela/logo-intro.mp4')} poster={publicUrl('images/pixela/logo-intro-poster.jpg')} aria-label="The Pixela logo forming out of coloured smoke" controls muted playsInline preload="none" style={{ aspectRatio: '16 / 9' }} />
          </div>
        </Sub>
        <Sub title="Menus" intro="The buttons in the main menu are drawn as constellations. The pause menu is a painter's palette made of circuits.">
          <div className="rf-two">
            <Frame src={pic('menu')} alt="Main menu with the Pixela logo, six constellation buttons and a profile filled with stars" caption="Main menu: new game, previous game, instructions, options, credits and exit" />
            <Frame src={pic('pause')} alt="Pause menu shaped like a painter's palette, with artists' portraits as paint" caption="Pause menu: continue, save, menu and exit" />
          </div>
        </Sub>
        <Sub title="Objects from the paintings" intro="Each 3D object refers to the work of one of the three artists.">
          <Frame src={pic('objects')} alt="Four 3D models: a long-legged elephant, a melting figure, Van Gogh's bed and an impossible cube" />
        </Sub>
        <Sub title="Scenes for the intro" intro="The story is told in an animated intro. These are four of its illustrated backgrounds.">
          <div className="rf-two">
            <Frame src={pic('lab-outside')} alt="Illustration of the laboratory building" caption="The laboratory" />
            <Frame src={pic('lab-inside')} alt="Illustration of a corridor lined with servers" caption="Inside the laboratory" />
            <Frame src={pic('capsule')} alt="Illustration of Pixela in her capsule next to screens" caption="Pixela's capsule" />
            <Frame src={pic('city')} alt="Illustration of a street corner in a city" caption="The city" />
          </div>
        </Sub>
      </>
    ) },
    { title: 'Making of', body: (
      <Sub intro="How the game came together in 2018, from the script and character design to 3D modelling, animation, Unity and audio. The captions are in Spanish and there is no sound.">
        <div className="rf-frame">
          <video src={publicUrl('images/pixela/making-of.mp4')} poster={publicUrl('images/pixela/making-of-poster.jpg')} aria-label="The team making Pixela: storyboards, character drawings, 3D models, animation tests, Unity scenes and audio editing" controls muted playsInline preload="none" style={{ aspectRatio: '16 / 9' }} />
        </div>
      </Sub>
    ) },
    { title: 'Takeaways', body: <Sub><TakeawayList items={paragraphs(p.takeaways)} /></Sub> },
  ];
}

const Screen = ({ children }: { children: ReactNode }) => <div>{children}</div>;

function CaseStudy({ project }: { project: any }) {
  const p = project;
  const sections: { title: string; body: ReactNode }[] = [];
  const forPersona = (name: string, need: string) => (p.personas ? <PersonaBadge personas={p.personas} name={name} need={need} /> : null);
  if (p.id === 'pixela') return <BandDoc p={p} sections={pixelaSections(p)} cfg={bandCfg(p)!} />;
  if (p.id === 'soc') return <SocDoc p={p} forPersona={forPersona} />;
  if (p.id === 'cez') return <CezDoc p={p} />;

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
        {p.id === 'museon' && <Sub title="Say it once, and it becomes work" intro="Smart notes listens while Ester talks with a colleague, and underlines every promise it hears. Press an underlined line to pull it out as a task."><SmartNotes /></Sub>}
        {p.id !== 'museon' && p.id !== 'art-beyond-dimension' && !bandCfg(p) && (p.interfaceImage || p.bannerImage) && <Sub title="Product preview"><Frame src={p.interfaceImage ?? p.bannerImage} alt={`${p.title} interface preview`} /></Sub>}
        <div className="rf-cards" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, 220px), 1fr))` }}>
          {context.length > 0 && <div className="rf-card"><h3>Context</h3><div className="rf-text">{context.map((t: string, i: number) => <p key={i}>{t}</p>)}</div></div>}
          {goals.length > 0 && <div className="rf-card"><h3>Goals</h3><ol className="rf-ol">{goals.map((g, i) => <li key={i}>{g}</li>)}</ol></div>}
          {results.length > 0 && <div className="rf-card"><h3>{p.conversionRate ? "Simulated results" : "Project output"}{p.timeline && <em>{p.timeline.toLowerCase()}</em>}</h3><Checklist items={results} /></div>}
        </div>
        {p.contribution && (
          <Sub title="What I did" intro={p.disclosure}>
            <div className="rf-cards">
              {p.contribution.map((c: any) => <div key={c.title} className="rf-card"><h4>{c.title}</h4><p className="rf-text">{c.description}</p></div>)}
            </div>
          </Sub>
        )}
        {p.whatIDid && !bandCfg(p) && <Sub title="What I did"><Rows items={p.whatIDid} /></Sub>}
        {p.fieldPhotos && (
          <Sub title="In the field">
            <div className="rf-two">
              <Frame {...p.fieldPhotos[0]} src={publicUrl(p.fieldPhotos[0].src)} />
              <div className="grid gap-6">
                {p.fieldPhotos.slice(1).map((f: any) => <Frame key={f.src} {...f} src={publicUrl(f.src)} />)}
              </div>
            </div>
          </Sub>
        )}
        {p.photo && !bandCfg(p) && <Sub><Frame src={publicUrl(p.photo.src)} alt={p.photo.alt} caption={p.photo.caption} /></Sub>}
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
          {p.processMap?.map((ph: any) => <Sub key={ph.phase} title={ph.phase} intro={<NumList items={ph.items} />} />)}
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
  if (p.id !== 'cez' && (p.problem || p.problem2 || p.audiences || p.targetUsers || p.targetUsers2 || p.researchObjectives || p.userInsightsCards || p.researchInsights)) {
    sections.push({
      title: 'Problems',
      body: (
        <>
          {p.problemBrief && <ProblemBrief b={p.problemBrief} image={p.problemImage} />}
          {!p.problemBrief && p.problem && (p.id === 'soc' || p.problemImage) && (
            <Sub title="The problem">
              {p.id === 'soc'
                ? <div style={{ paddingTop: 140, maxWidth: 520, margin: '0 auto' }}><ProblemFolder tools={["Endpoint protection", "Threat intelligence feeds", "Security information system", "Ticketing"]} /></div>
                : <Frame src={p.problemImage} alt="The problem" />}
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
                  <div className="rf-card"><h3>Goals</h3><Checklist items={m.goals} /></div>
                  <div className="rf-card"><h4>Pain points</h4><Checklist items={m.painPoints} dash /></div>
                </div>
              </Sub>
            );
          })()}
          {p.researchObjectives && (
            <Sub title="Research objectives" intro="Through user interviews and surveys, I wanted to:" aside={<NumList items={p.researchObjectives.map((t: string) => ({ title: t }))} />} />
          )}
          {!p.problemBrief && (p.userInsightsCards || p.researchInsights) && (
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
            <Sub dark title="Building the brand" intro={p.branding.description} aside={p.branding.logoDescription ? <p className="rf-note">{p.branding.logoDescription}</p> : undefined}>
              <div className="rf-grid2">
                {p.branding.shapes && <div className="rf-card"><h4>Palette</h4><div className="rf-swatches">{p.branding.shapes.map((s: any) => <div key={s.color}><span style={{ background: s.color }} />{s.color}</div>)}</div></div>}
                {p.branding.logoImage && <div className="rf-card"><h4>Logo</h4><img src={p.branding.logoImage} alt="Logo" style={{ display: 'block', maxHeight: 160, margin: '0 auto' }} /></div>}
              </div>
              {p.branding.featuresImage && <div style={{ marginTop: 32 }}><Frame src={p.branding.featuresImage} alt="Components" pad /></div>}
            </Sub>
          )}
          {p.branding2 && (
            <Sub dark title={p.branding2.title} intro={p.branding2.intro} aside={<p className="rf-note">{p.branding2.rebranding.description}</p>}>
              <div className="rf-cards">
                <div className="rf-card"><h4>{p.branding2.colorPalette.title}</h4>{p.branding2.colorPalette.description && <p className="rf-text" style={{ marginBottom: 22 }}>{p.branding2.colorPalette.description}</p>}<div className="rf-swatches">{p.branding2.colorPalette.colors.map((c: string) => <div key={c}><span style={{ background: c }} />{c}</div>)}</div></div>
                {p.branding2.typography.map((t: any) => <div key={t.name} className="rf-card"><h4>{t.name}</h4><p className="rf-text" style={{ color: 'var(--rf-muted)', marginBottom: 14 }}>{t.role}</p><p className="rf-text">{t.description}</p></div>)}
                <div className="rf-card"><h4>{p.branding2.iconSet.title}</h4><p className="rf-text">{p.branding2.iconSet.description}</p>{p.branding2.iconSet.image && <img src={p.branding2.iconSet.image} alt="Icon set" style={{ display: 'block', maxWidth: '100%', maxHeight: 180, margin: '22px auto 0' }} />}</div>
                <div className="rf-card"><h4>{p.branding2.logo.title}</h4><p className="rf-text">{p.branding2.logo.description}</p><img src={p.branding2.logo.image} alt="Logo" style={{ display: 'block', maxWidth: '100%', maxHeight: 120, margin: '22px auto 0' }} /></div>
              </div>
            </Sub>
          )}
          {p.designSystem && <Sub dark title={`Built with ${p.designSystem.method}`} intro={p.designSystem.description}>{p.designSystem.tokens && <Frame src={p.designSystem.tokens.atomsImage} alt="Atoms" />}</Sub>}
          {p.designBoard && (
            <Sub title="Every screen at a glance">
              <Frame src={publicUrl(p.designBoard.image)} alt="Design board of the CEZ Architetti website screens" caption={p.designBoard.caption} />
            </Sub>
          )}
          {p.designSystemBoard && (
            <Sub title="Design system">
              <Frame src={publicUrl(p.designSystemBoard.image)} alt="CEZ Architetti design system board: colours, type, spacing, components and applications" caption={p.designSystemBoard.caption} />
            </Sub>
          )}
          {p.keyFunctions && (
            <Sub title="Key functions" intro={p.keyFunctions.description}>
              <FeatureRows items={p.keyFunctions.functions.map((f: any) => ({ title: f.title, description: f.description, image: f.image && !/^https?:/.test(f.image) ? publicUrl(f.image) : f.image, visual: f.visual === 'chip' ? <CentralizedChip /> : undefined }))} />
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
                <FinalVideo src="videos/soc-policies.mp4" poster="videos/soc-policies-poster.jpg" label="The autonomy policies behind the agents" />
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
              <AccordionList items={p.testingObjectives.map((o: any) => ({ label: o.title, blocks: [{ text: o.description }] }))} />
            </Sub>
          )}
          {p.userTesting && <Sub title={p.userTesting.title ?? 'User testing'} intro={p.userTesting.description} aside={<Frame src={p.userTesting.images[0]} alt="User testing" />} />}
          {p.usabilityResults && <Sub title={p.usabilityResults.title.charAt(0) + p.usabilityResults.title.slice(1).toLowerCase()} intro={p.usabilityResults.description} />}
          {p.decisions && <DecisionList items={p.decisions} />}
          {!p.decisions && p.iterations && (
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
          {p.finalVideo && <Sub title="The final result" intro={p.finalVideo.caption}><FinalVideo src={p.finalVideo.src} poster={p.finalVideo.poster} label={p.finalVideo.caption} /></Sub>}
          {p.conversionRate && (
            <Sub title={p.conversionRate.title.charAt(0) + p.conversionRate.title.slice(1).toLowerCase()} intro={p.conversionRate.description}>
              <dl className="rf-metrics">{p.conversionRate.metrics.map((m: any) => <div key={m.label}><dd className="rf-metric-num">{m.value}</dd><dt className="rf-metric-label">{m.label}</dt></div>)}</dl>
            </Sub>
          )}
          {p.responsibilities && (
            <Sub title="Key responsibilities">
              <FeatureRows items={p.responsibilities.map((r: any) => ({ title: r.title, description: r.desc, image: r.image }))} />
            </Sub>
          )}
          {p.niceToHaves && (
            <Sub title="Nice to haves" intro={p.niceToHaves.description}>
              <AccordionList items={p.niceToHaves.items.map((n: any) => ({ label: n.title, blocks: [{ text: n.description }] }))} />
            </Sub>
          )}
          {p.id === 'art-beyond-dimension' && <Sub title="Every screen, for all six paintings" intro="The full touch-screen flow in Figma: information, creation and questions for each painting."><Frame src={publicUrl('images/abd/touch-flow.jpg')} alt="The Figma board of the touch-screen flow, one coloured section per painting: Elasticità, Composition, The Lighthouse of Westkapelle, The Fourth Estate, The Bass Bottle and Portrait of Paul Guillaume" /></Sub>}
          {p.takeaways && <Sub title="Takeaways"><TakeawayList items={paragraphs(p.takeaways)} /></Sub>}
          {p.id === 'art-beyond-dimension' && p.bannerImage && !bandCfg(p) && <Sub title="Product preview"><Frame src={p.bannerImage} alt={`${p.title} interface preview`} /></Sub>}
          {(p.finalPrototype || (!bandCfg(p) && p.bannerImage && p.interfaceImage && p.bannerImage !== p.interfaceImage)) && (
            <div className={`rf-cols${!bandCfg(p) && p.finalPrototype && p.bannerImage && p.interfaceImage && p.bannerImage !== p.interfaceImage ? '' : ' rf-cols--single rf-proto-row'}`} style={{ alignItems: 'center' }}>
              {!bandCfg(p) && p.bannerImage && p.interfaceImage && p.bannerImage !== p.interfaceImage && <Frame src={p.bannerImage} alt="Final interface" />}
              {p.finalPrototype && (
                <div className="rf-proto">
                  <p className="rf-proto-head">Final prototype</p>
                  <p className="rf-proto-title">{titleCase(p.title)}</p>
                  <p className="rf-proto-note">The interactive version.</p>
                  <Button asChild><a href={p.finalPrototype.link} target="_blank" rel="noopener noreferrer">Run prototype in Figma</a></Button>
                </div>
              )}
            </div>
          )}
        </>
      ),
    });
  }

  const withHeadline = (title: string, headline?: string) => { const sec: any = sections.find((x) => x.title === title); if (sec && headline) sec.headline = headline; };
  withHeadline('Problems', p.problemBrief?.finding);
  withHeadline('Iterations', p.decisions ? p.decisionsHeadline : undefined);
  const problemIndex = sections.findIndex((section) => section.title === 'Problems');
  const processIndex = sections.findIndex((section) => section.title === 'Design Process');
  if (problemIndex > processIndex && processIndex >= 0) {
    const [problem] = sections.splice(problemIndex, 1);
    sections.splice(processIndex, 0, problem);
  }
  const cfg = bandCfg(p);
  if (cfg) return <BandDoc p={p} sections={sections} demo={demoFor(p)} cfg={cfg} />;
  return <CaseShell p={p} sections={sections} demo={demoFor(p)} />;
}

// Which case studies use the full-width bands, and what goes in their bands. All text is the case study's own.
function bandCfg(p: any): BandCfg | undefined {
  if (p.id === 'museon') return {
    theme: 'cezd--vg',
    what: {
      title: 'What is MUSE*ON?', sub: p.keyFunctions.description,
      image: p.bannerImage, alt: 'The final MUSE*ON interface on a laptop', frame: false,
      lede: <>How might we make the work of <b>small museum staff</b> simpler and smoother?</>,
    },
    made: { words: ['Research', 'Design'] },
    mood: { image: publicUrl('images/museon-field-garments.jpg'), text: p.problemBrief.contextLead, label: 'Garments on display at the museum' },
    afterWhat: 1, afterMade: 2, lightFrom: 4,
  };
  if (p.id === 'art-beyond-dimension') return {
    theme: 'cezd--vg',
    what: {
      title: 'What is Art Beyond Dimension?', sub: p.keyFunctions.description,
      image: p.bannerImage, alt: 'The kiosk tablet showing a generated artwork, in a dark room hung with paintings', frame: false,
      lede: <>How might we make museum learning more <b>interactive and personal</b> for young visitors?</>,
    },
    made: { words: ['Motion', 'Design'] },
    mood: { image: publicUrl('images/art-beyond-dimension-room.jpg'), text: p.problem, label: p.photo.caption, long: true },
    afterWhat: 1, afterMade: 2, lightFrom: 4,
  };
  if (p.id === 'films-foundation') return {
    theme: 'cezd--vg',
    opener: { image: p.interfaceImage, alt: 'The redesigned Cineteca Milano home page on a laptop' },
    what: {
      title: 'What is Films Foundation?', sub: 'A comprehensive UX/UI redesign for Cineteca Milano, an Italian film archive and cultural center.',
      image: p.bannerImage, alt: 'The redesigned home page on a laptop and a phone', frame: false,
      lede: <>How might we simplify the <b>ticket booking</b> process to reduce clicks and user frustration?</>,
    },
    made: { words: [] },
    afterWhat: 1, afterMade: -1, lightFrom: 5,
  };
  if (p.id === 'seedtag') return {
    theme: 'cezd--vg',
    what: {
      title: 'What is Seedtag Interactive Ads?', sub: 'Rich media campaigns for global brands across automotive, food, beverage and lifestyle.',
      lede: <><b>150+ campaigns</b>: I designed the ads and programmed their interaction.</>,
    },
    made: { words: ['Design', 'Code'] },
    afterWhat: 0, afterMade: 0, lightFrom: 1,
  };
  if (p.id === 'pixela') return {
    theme: 'cezd--vg',
    opener: { video: publicUrl('images/pixela/demo.mp4'), poster: publicUrl('images/pixela/demo-poster.jpg'), alt: 'Gameplay of Pixela in the Van Gogh, Escher and Dalí levels, with each artist catching her', caption: 'A minute of play through the three levels, recorded in December 2018. The captions are in Spanish and there is no sound.' },
    what: {
      title: 'What is Pixela?', sub: 'A third-person survival game: you play an AI escaping through the worlds of Dalí, Van Gogh and Escher.',
      image: publicUrl('images/pixela/lab.jpg'), alt: 'Pixela floating in a glass capsule in a dark laboratory', frame: false,
      lede: <>A game about the clash between what is made by <b>humans</b> and what is made by <b>machines</b>.</>,
    },
    made: {
      words: ['Idea', 'Code'], note: 'I led the idea and programmed the whole game. My teammates created the graphics.',
      items: [
        { title: 'Idea', text: 'I led the concept: an AI escaping through the minds of three artists.' },
        { title: 'Programming', text: 'I programmed the entire game in Unity with C#.' },
        { title: '3D modelling', text: 'I made the Dalí character in 3D.' },
        { title: 'Voices', text: "I recorded the characters' voices." },
      ],
    },
    afterWhat: 0, afterMade: 2, lightFrom: 4,
  };
  return undefined;
}


// The working prototype that opens the page, for the projects that have one.
function demoFor(p: any): Demo | undefined {
  if (p.id === 'museon') return {
    name: 'MUSE*ON', presets: ['Dashboard', 'Calendar', 'Smart notes'],
    fig: 'Pick a state above, then change a task status, drag an activity to another day, or press an underlined line in the notes.',
    render: (preset, reset) => <MuseonApp key={reset} preset={[0, 1, 4][preset]} framed />,
  };
  if (p.id === 'art-beyond-dimension') return {
    name: 'Art Beyond Dimension', presets: ['Start', 'Transform', 'Quiz'],
    fig: 'Press Begin experience, pick Elasticità, then transform the painting or answer the quiz.',
    render: (preset, reset) => <AbdKiosk key={reset} initial={(['start', 'transform', 'quiz'] as const)[preset]} src={(n: string) => publicUrl(`images/abd/${n}`)} />,
  };
  return undefined;
}


// CEZ case study, laid out as a run of full-width documentation bands after the hero details.
function CezDoc({ p }: { p: any }) {
  useCaseKeys(p.id, p.nextProject?.link);
  const kf = p.keyFunctions.functions;
  const img = (s: string) => publicUrl(s);
  return (
    <div className="cezd">
      <style>{cezDocCss}</style>
      <section className="cezd-shot" aria-label="The Dettagli page">
        <div className="cezd-laptop"><img src={img('images/cez/dettagli.jpg')} alt="The Dettagli page of the CEZ Architetti site" loading="lazy" decoding="async" /></div>
      </section>

      <section className="cezd-wrap cezd-req">
        <h2>Project requirements</h2>
        <ul>
          <li>Photographs and drawings first, text on the project pages</li>
          <li>Italian, German and English</li>
          <li>The studio updates it on its own</li>
        </ul>
      </section>

      <section className="cezd-band">
        <div className="cezd-wrap cezd-what">
          <div>
            <h2>What is CEZ Architetti?</h2>
            <p className="cezd-sub">An architecture studio in South Tyrol</p>
          </div>
          <div className="cezd-laptop cezd-laptop--sm"><img src={img('images/cez/project2.jpg')} alt="A CEZ project page" loading="lazy" decoding="async" /></div>
        </div>
        <p className="cezd-wrap cezd-lede"><b>Website</b> and <b>content dashboard</b>, designed and built by me.</p>
      </section>

      <section className="cezd-wrap cezd-gallery" aria-label="Key screens">
        <p className="cezd-kicker">{p.keyFunctions.description}</p>
        {kf.map((f: any, i: number) => (
          <figure key={f.title} className={`cezd-fig${i % 2 ? ' cezd-fig--l' : ''}${/m-/.test(f.image) ? ' cezd-fig--phone' : ''}`}>
            <img src={img(f.image)} alt={f.title} loading="lazy" decoding="async" />
            <figcaption><i>{f.title}</i><span>{f.description}</span></figcaption>
          </figure>
        ))}
      </section>

      <section className="cezd-dark">
        <div className="cezd-wrap cezd-made">
          <div className="cezd-made-grid">
            <div className="cezd-made-side">
              <h2>How it was made</h2>
              <div className="cezd-vert" aria-hidden="true"><span>Design</span><i /><span>Build</span><i /></div>
            </div>
            <div className="cezd-steps">
              {p.whatIDid.map((w: any) => <div key={w.title} className="cezd-step"><h3>{w.title}</h3><p>{w.text}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="cezd-mood" aria-label="A CEZ building at night">
        <img src={img('images/cez/night.jpg')} alt="" loading="lazy" decoding="async" />
        <p>Photographs and drawings first.</p>
      </section>

      <section className="cezd-light">
        <div className="cezd-wrap cezd-boards">
          <div className="cezd-board">
            <h2>Every screen at a glance</h2>
            <p>{p.designBoard.caption}</p>
            <img src={img(p.designBoard.image)} alt="Design board of the CEZ Architetti website screens" loading="lazy" decoding="async" />
          </div>
          <div className="cezd-board">
            <h2>Design system</h2>
            <p>{p.designSystemBoard.caption}</p>
            <img src={img(p.designSystemBoard.image)} alt="CEZ Architetti design system board: colours, type, spacing, components and applications" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <div className="rf rf-editorial"><style>{rfCss}</style><style>{flexCss}</style>
        <div className="rf-foot">
          {p.nextProject && <NextCard link={p.nextProject.link} />}
          <p className="rf-foot-all no-print"><Link to="/#work">All projects</Link><span className="rf-kbd-hint" aria-hidden="true">or press <kbd>Esc</kbd></span></p>
        </div>
      </div>
    </div>
  );
}
const cezDocCss = `
.cezd { --dol: #E3DAC9; --bas: #1D2F4A; --cor: #682525; --lar: #4A5A40; --con: #B3C0B6; color: #111; overflow-x: clip; }
.cezd h2 { font-size: clamp(28px, 3vw, 40px); font-weight: 700; letter-spacing: -.02em; line-height: 1.1; margin: 0; }
.cezd-wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
.cezd img { display: block; max-width: 100%; }
.cezd-laptop { position: relative; margin: 0 auto; width: min(860px, 86%); padding: 1.6% 1.6% 2.4%; background: #111; border-radius: 18px 18px 4px 4px; box-shadow: 0 30px 60px -30px rgba(0,0,0,.6); }
.cezd-laptop::after { content: ''; position: absolute; left: -7%; right: -7%; bottom: -14px; height: 14px; background: linear-gradient(#d9d9d9, #a9a9a9); border-radius: 0 0 14px 14px; }
.cezd-laptop img { width: 100%; border-radius: 2px; }
.cezd-shot { background: var(--bas); padding: clamp(48px, 8vw, 110px) 0 clamp(64px, 9vw, 130px); }
.cezd-req { padding-top: clamp(64px, 9vw, 120px); padding-bottom: clamp(56px, 8vw, 110px); max-width: 720px; }
.cezd-req h2 { font-size: 22px; margin-bottom: 18px; }
.cezd-req ul { list-style: disc; padding-left: 22px; display: grid; gap: 8px; font-size: 18px; line-height: 1.5; }
.cezd-band { position: relative; isolation: isolate; padding: clamp(80px, 11vw, 160px) 0 clamp(56px, 7vw, 96px); }
.cezd-band::before { content: ''; position: absolute; inset: 0 0 32% 0; background: var(--dol); clip-path: polygon(0 18%, 100% 0, 100% 72%, 0 100%); z-index: -1; }
.cezd-what { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 48px; align-items: center; }
.cezd-sub { color: var(--cor); font-weight: 600; font-size: 18px; margin-top: 10px; }
.cezd-laptop--sm { width: 100%; }
.cezd-lede { margin-top: clamp(56px, 7vw, 96px); font-size: clamp(22px, 2.2vw, 30px); line-height: 1.35; max-width: 760px; font-weight: 400; }
.cezd-lede b { font-weight: 700; }
.cezd-gallery { display: grid; gap: clamp(40px, 6vw, 72px); padding-top: clamp(40px, 6vw, 80px); padding-bottom: clamp(80px, 10vw, 140px); }
.cezd-kicker { font-size: 18px; color: #555; }
.cezd-fig { margin: 0; width: min(100%, 760px); justify-self: end; }
.cezd-fig--l { justify-self: start; }
.cezd-fig--phone { width: min(100%, 300px); }
.cezd-fig img { width: 100%; border: 1px solid #e3e3e3; border-radius: 6px; }
.cezd-fig figcaption { display: grid; gap: 4px; margin-top: 12px; font-size: 15px; color: #555; line-height: 1.5; }
.cezd-fig figcaption i { font-size: 17px; color: #111; }
.cezd-dark { position: relative; background: #141414; color: #f1f1f1; padding: clamp(110px, 14vw, 200px) 0 clamp(80px, 10vw, 140px); clip-path: polygon(0 0, 100% 9%, 100% 100%, 0 100%); }
.cezd-dark::before { content: ''; position: absolute; inset: 0; background: linear-gradient(160deg, #2b2f36 0 30%, transparent 30%); pointer-events: none; }
.cezd-made { position: relative; }
.cezd-made-grid { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 48px; margin-top: 56px; }
.cezd-vert { display: flex; flex-direction: column; align-items: center; gap: 18px; color: #8c8c8c; }
.cezd-vert span { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 52px; font-weight: 700; letter-spacing: -.01em; line-height: 1; }
.cezd-vert i { width: 1px; flex: 1; min-height: 120px; background: #8c8c8c; position: relative; }
.cezd-vert i::after { content: ''; position: absolute; bottom: -1px; left: -5px; border: 5px solid transparent; border-top: 8px solid #8c8c8c; border-bottom: 0; }
.cezd-steps { display: grid; gap: 24px; }
.cezd-step { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 32px; padding: 28px 32px; background: #e9e7e1; color: #111; border-radius: 4px; }
.cezd-step h3 { font-size: 26px; font-weight: 400; margin: 0; }
.cezd-step p { font-size: 17px; line-height: 1.55; margin: 0; }
.cezd-mood { position: relative; background: #000; }
.cezd-mood img { width: 100%; height: clamp(360px, 62vw, 820px); object-fit: cover; opacity: .82; }
.cezd-mood p { position: absolute; left: max(24px, calc((100% - 1072px) / 2)); bottom: clamp(56px, 8vw, 110px); color: #e9e7e1; font-size: clamp(34px, 5vw, 72px); font-weight: 700; letter-spacing: -.02em; line-height: 1.05; max-width: 12ch; }
.cezd-mood::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: clamp(24px, 3vw, 44px); background: var(--cor); clip-path: polygon(0 100%, 100% 0, 100% 100%); }
.cezd-light { background: #f6f3ec; padding: clamp(72px, 9vw, 130px) 0; }
.cezd-boards { display: grid; gap: clamp(72px, 9vw, 120px); }
.cezd-board h2 { color: var(--cor); }
.cezd-board p { margin: 10px 0 28px; font-size: 17px; line-height: 1.55; color: #444; max-width: 640px; }
.cezd-board img { width: 100%; border-radius: 6px; box-shadow: 0 20px 50px -30px rgba(0,0,0,.35); }
.cezd .rf-foot { max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7vw, 96px) 24px 48px; }
@media (max-width: 767px) {
  .cezd-what { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .cezd-band::before { inset: 0 0 40% 0; clip-path: polygon(0 8%, 100% 0, 100% 88%, 0 100%); }
  .cezd-fig, .cezd-fig--l { justify-self: stretch; width: 100%; }
  .cezd-fig--phone { width: 70%; justify-self: center; }
  .cezd-made-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; margin-top: 32px; }
  .cezd-vert { flex-direction: row; }
  .cezd-vert span { writing-mode: initial; transform: none; font-size: 30px; }
  .cezd-vert i { flex: 1; min-height: 0; height: 1px; min-width: 24px; }
  .cezd-vert i::after { bottom: -5px; left: auto; right: -1px; border: 5px solid transparent; border-left: 8px solid #8c8c8c; border-right: 0; }
  .cezd-step { grid-template-columns: minmax(0, 1fr); gap: 8px; padding: 22px; }
  .cezd-step h3 { font-size: 22px; }
}
`;

// Agentic SOC case study in the same full-width bands as CEZ. Every block of the earlier tabbed page is kept.
function SocDoc({ p, forPersona }: { p: any; forPersona: (name: string, need: string) => ReactNode }) {
  useCaseKeys(p.id, p.nextProject?.link);
  const answers = (...ids: string[]) => <Answers problems={p.problems} ids={ids} />;
  const side = (a: ReactNode, b?: ReactNode) => <div className="rf-aside-stack">{a}{b}</div>;
  const ca = p.conversationalAgent, ci = p.cisoInterface;
  const quoteNote = <p className="rf-cap">Workshop quotes are translated from Italian and shortened. Names and companies are left out.</p>;
  const Block = ({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) => (
    <section className={`rf-layout cezd-sec ${className}`}>
      <div className="rf-content"><h2 className="cezd-h">{title}</h2><div className="cezd-subs">{children}</div></div>
    </section>
  );
  return (
    <div className="cezd cezd--soc rf rf-editorial">
      <style>{rfCss}</style><style>{cezDocCss}</style><style>{socDocCss}</style><style>{flexCss}</style>
      <section className="cezd-shot" aria-label="The analyst console">
        <div className="cezd-laptop"><img src={publicUrl('images/soc-workspace.jpg')} alt="The analyst console: the cases queue with the agent panel open beside it" loading="lazy" decoding="async" /></div>
      </section>

      <Block title="The brief">
        <Rows items={[{ title: 'Context', text: p.problemIntro }, { title: 'Goal', text: p.goal }]} />
        {p.productMoment && <Sub title={p.productMoment.title} intro={p.productMoment.intro} />}
      </Block>

      <section className="cezd-band">
        <div className="cezd-wrap cezd-what">
          <div>
            <h2>What is Agentic SOC?</h2>
            <p className="cezd-sub">{p.solution}</p>
          </div>
          <div className="cezd-laptop cezd-laptop--sm"><img src={publicUrl('videos/soc-final-poster.jpg')} alt="The CISO report view, with the agent panel on the right" loading="lazy" decoding="async" /></div>
        </div>
        <p className="cezd-wrap cezd-lede">How might we take the <b>repetitive work</b> off analysts without asking them to <b>trust a black box</b>?</p>
      </section>

      <Block title="The problem">
        <Sub title="Where it started"><ToolSprawl /></Sub>
        <Sub title="Who it is for">
          <Rows items={p.audiences.map((a: any) => ({ title: a.title, text: a.description }))} />
          <h4 className="rf-pe-head">What three workshop participants need, with names changed</h4>
          <PersonaTabs personas={p.personas} />
        </Sub>
        <Sub title="Five problems to solve" intro="What analysts and security leaders told us in the workshops."><ProblemList items={p.problems} /></Sub>
      </Block>

      <Block title="Research">
        <Sub title="Session 1: build your own console" intro={p.testing.description}>
          {p.testing.steps && (
            <ol className="rf-steps">
              {p.testing.steps.map((st: { title: string; text: string }, i: number) => <li key={st.title}><h4>{i + 1}. {st.title}</h4><p>{st.text}</p></li>)}
            </ol>
          )}
          {p.testing.deck && (
            <div className="rf-split">
              <figure className="rf-deckfig"><SortDeck cards={p.testing.deck.cards} /><figcaption className="rf-cap">{p.testing.deck.caption}</figcaption></figure>
              {p.testing.findings && <Findings items={p.testing.findings} />}
            </div>
          )}
          {p.feedback1 && <QuoteTable items={p.feedback1} />}
        </Sub>
        {quoteNote}
      </Block>

      <section className="cezd-dark">
        <div className="cezd-wrap cezd-made">
          <div className="cezd-made-grid">
            <div className="cezd-made-side">
              <h2>What I did</h2>
              <p className="cezd-note">{p.disclosure}</p>
              <div className="cezd-vert" aria-hidden="true"><span>Research</span><i /><span>Design</span><i /><span>Build</span><i /></div>
            </div>
            <div className="cezd-steps">
              {p.contribution.map((c: any) => <div key={c.title} className="cezd-step"><h3>{c.title}</h3><p>{c.description}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <Block title="The solution">
        <Sub title="An AI layer across the tools" aside={side(answers('01', '02', '03'))}><RequestFlow /></Sub>
        {p.roleLogin && (
          <Sub title="Two ways in" intro={p.roleLogin.caption} aside={side(answers('05'))}>
            <FinalVideo src={p.roleLogin.src} poster={p.roleLogin.poster} label={p.roleLogin.caption} />
          </Sub>
        )}
      </Block>

      <Block title="Design">
        {p.sitemap && <SitemapSub sitemap={p.sitemap} />}
        {p.workspace && <Sub title="One workspace, nothing hidden" intro={p.workspace.intro} aside={side(answers('01', '04'))}><WorkspaceMap w={p.workspace} /></Sub>}
        <Sub title={ca.title} intro={ca.description} aside={side(answers('04'), forPersona('Davide', 'Attack, activity and exposure in one live picture'))}>
          <AgentPanelMap a={ca.panel} />
        </Sub>
        <Sub title="One queue, four ways to classify it" intro="Switching the system changes the labels; the queue stays the same." aside={side(answers('02'), forPersona('Stefano', 'Cases mapped straight to NIS2 and national frameworks'))}>
          <Screen><TaxonomyQueue /></Screen>
        </Sub>
        <Sub title="How far the agent goes">
          <PolicyShot />
          <div className="rf-cols rf-after">
            <div className="rf-text"><p>Each asset group has its own autonomy level per action.</p></div>
            <div>{side(answers('04'))}</div>
          </div>
        </Sub>
        <Sub title={ci.title} intro="A browser extension for CISOs and executives: suggested questions, urgent decisions and reports on request." aside={side(answers('05'), forPersona('Elena', 'Reports and decisions without the console'))}>
          <Screen><CisoPlugin /></Screen>
        </Sub>
      </Block>

      <section className="cezd-mood cezd-mood--ui" aria-label="The governance screen, where each action gets its autonomy level">
        <img src={publicUrl('images/soc-policies.jpg')} alt="" loading="lazy" decoding="async" />
        <p>Every AI action, visible.</p>
      </section>

      <div className="cezd-light">
        <Block title="Design system">
          <Sub title={p.system.title} intro={p.system.intro} aside={side(answers('01', '04'))}>
            <Zoomable w={1172} caption="The console's tokens and components"><SystemSpec d={p.system} /></Zoomable>
          </Sub>
        </Block>
        <Block title="Iterations">
          <Sub title="Session 2: the CISO plugin and the console" intro="Security leaders and analysts challenged us on reports, permissions and how much the agents may do alone.">
            <QuoteTable items={p.feedback} />
          </Sub>
        </Block>
      </div>

      <Block title="Takeaways">
        {p.reflection ? <Sub><TakeawayList items={p.reflection} /></Sub> : <Sub><TakeawayList items={paragraphs(p.takeaways)} /></Sub>}
        {p.timeline?.toLowerCase().includes('ongoing') && <p className="rf-text">The platform is still being built.</p>}
      </Block>

      <div className="rf-foot">
        {p.nextProject && <NextCard link={p.nextProject.link} />}
        <p className="rf-foot-all no-print"><Link to="/#work">All projects</Link><span className="rf-kbd-hint" aria-hidden="true">or press <kbd>Esc</kbd></span></p>
      </div>
    </div>
  );
}
const socDocCss = `
.cezd--soc { --bas: #0c0c11; --dol: #ece7fb; --cor: #5b3fc4; }
.cezd.rf .cezd-wrap { margin-left: auto; margin-right: auto; }
.cezd.rf p.cezd-lede { margin-top: clamp(56px, 7vw, 96px); }
.cezd.rf-editorial .rf-layout { display: block; max-width: 1120px; width: auto; margin: 0 auto; padding: 0 24px; border: 0; }
.cezd.rf-editorial .rf-layout.cezd-sec { padding-top: clamp(96px, 11vw, 160px); }
.cezd.rf-editorial .rf-content { grid-column: auto; }
.cezd-sec { padding-top: clamp(72px, 9vw, 128px); }
.cezd .cezd-h { margin-bottom: clamp(28px, 4vw, 48px); padding-bottom: 16px; border-bottom: 1px solid #111; }
.cezd-light .cezd-h { color: var(--cor); }
.cezd-subs { display: grid; gap: clamp(48px, 6vw, 80px); }
.cezd--soc .cezd-dark { margin-top: clamp(80px, 10vw, 140px); }
.cezd--soc .cezd-light { margin-top: 0; padding: 0 0 clamp(72px, 9vw, 120px); }
.cezd--soc .cezd-light .cezd-sec:first-child { padding-top: clamp(72px, 9vw, 120px); }
.cezd--soc .cezd-sub { font-size: 20px; line-height: 1.45; max-width: 30ch; }
.cezd-note { margin-top: 16px; color: #a9a9a9; font-size: 16px; line-height: 1.55; max-width: 62ch; }
.cezd--soc .cezd-vert span { font-size: 44px; }
.cezd-mood--ui { margin-top: clamp(80px, 10vw, 140px); }
.cezd-mood--ui img { opacity: .38; object-position: left top; }
.cezd--soc .rf-foot { padding-top: clamp(64px, 8vw, 110px); }
@media (max-width: 767px) { .cezd--soc .cezd-vert span { font-size: 22px; } .cezd--soc .cezd-sub { font-size: 17px; } }
`;

// One layout for every case study below the hero: flexbox, two equal columns at most, all on the same centre line.
// An odd last item takes the full row, so rows alternate between two columns and one.
const flexCss = `
.rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-two, .rf-cols, .rf-cards, .rf-grid2, .rf-grid3, .rf-insights, .rf-wire-gallery, .rf-steps, .rf-split, .rf-feature, .rf-profile-panel, .rf-ws-values, .rf-ws-legend, .rf-pe-row, .rf-pe-needs, .rf-metrics, .rf-decision-cols, .rf-ap, .rf-ds, .rf-nextcard, .rf-takeaways li, .rf-rows tr, .sn), .cezd .cezd-what, .cezd .cezd-made-grid, .cezd .cezd-fig { display: flex; flex-flow: row wrap; gap: 40px 32px; align-items: flex-start; overflow-x: visible; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-two, .rf-cols, .rf-cards, .rf-grid2, .rf-grid3, .rf-insights, .rf-wire-gallery, .rf-steps, .rf-split, .rf-feature, .rf-profile-panel, .rf-ws-values, .rf-ws-legend, .rf-pe-row, .rf-pe-needs, .rf-metrics, .rf-decision-cols, .rf-ap, .rf-ds, .rf-nextcard, .rf-takeaways li, .rf-rows tr, .sn) > *, .cezd .cezd-what > *, .cezd .cezd-made-grid > *, .cezd .cezd-fig > * { flex: 0 0 calc(50% - 16px); width: auto; min-width: 0; max-width: calc(50% - 16px); margin-left: 0; margin-right: 0; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-two, .rf-cols, .rf-cards, .rf-grid2, .rf-grid3, .rf-insights, .rf-wire-gallery, .rf-steps, .rf-split, .rf-feature, .rf-profile-panel, .rf-ws-values, .rf-ws-legend, .rf-pe-row, .rf-pe-needs, .rf-metrics, .rf-decision-cols, .rf-ap, .rf-ds, .rf-nextcard, .rf-takeaways li, .rf-rows tr, .sn):not(.sn) > :last-child:nth-child(odd), .cezd .cezd-what > :only-child { flex-basis: 100%; max-width: 100%; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-cols--single { max-width: none; }
/* an odd last picture keeps its half and puts its words in the other half */
.rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-grid3 > :last-child:nth-child(odd), .rf-wire-gallery > :last-child:nth-child(odd)) { display: flex; flex-flow: row wrap; gap: 12px 32px; align-items: flex-start; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-grid3 > :last-child:nth-child(odd), .rf-wire-gallery > :last-child:nth-child(odd)) > * { flex: 0 0 calc(50% - 16px); min-width: 0; max-width: calc(50% - 16px); margin-top: 0 !important; }
/* single blocks of text stay inside the left column */
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-cols--single > .rf-text, .rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-brief-text p, .cezd .cezd-board p, .cezd .cezd-lede { max-width: calc(50% - 16px); }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-cols--single > .rf-proto { max-width: 100%; margin: 0; }
.cezd.rf p.cezd-lede, .cezd p.cezd-lede { box-sizing: border-box; max-width: 1120px; margin-left: auto; margin-right: auto; padding-right: calc(min(100%, 1120px) / 2 + 16px); }
.cezd .cezd-req { max-width: 1120px; }
.cezd .cezd-opener { max-width: none; }
.cezd .rf-demo { max-width: 1120px; padding: 0 24px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) [data-slot="accordion"] { max-width: none; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-zoom--fit, .rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-frame--gray img { width: 100%; margin: 0; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-frame--gray img { max-height: none; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-sitemap img { width: 100%; max-height: none; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-dark .rf-card img { margin-left: 0 !important; margin-right: 0 !important; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-proto :is(p, a) { margin-left: 0; margin-right: 0; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-ds h4 { color: #fff; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-cap::before { content: none; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-zoom:has(.rf-ds) { background: transparent; border: 0; border-radius: 24px !important; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-rows blockquote + p { margin-top: 6px; padding-left: 22px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-aside-stack [data-slot="button"] { display: inline; min-height: 0; padding: 0; border-radius: 0 !important; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-nextcard, .cezd .cezd-what { align-items: center; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-ws-legend { row-gap: 12px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-takeaways li { row-gap: 8px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-steps { margin-bottom: 64px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-split { margin: 0 0 64px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-rows tr { row-gap: 4px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-pe-head { margin: 56px 0 20px; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-rows td > button { height: auto; min-height: 0; padding: 0 !important; line-height: inherit; vertical-align: baseline; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-rows :is(th, td) { height: auto; padding: 16px 0; white-space: normal; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-two :is(th, td) { padding-left: 0; padding-right: 0; white-space: normal; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-metrics > div { padding: 0; border: 0; }
.cezd .cezd-gallery { display: flex; flex-direction: column; }
.cezd .cezd-fig { width: 100%; }
.cezd .cezd-fig figcaption { order: -1; margin-top: 0; }
.cezd .cezd-fig--l figcaption { order: 0; }
.cezd .cezd-fig--phone img { width: 300px; max-width: 100%; flex-basis: auto; margin-right: calc(50% - 316px); }
.cezd .cezd-made-grid { margin-top: 0; align-items: stretch; }
.cezd .cezd-made-side { display: flex; flex-direction: column; }
.cezd .cezd-vert { flex: 1; align-items: flex-start; margin-top: 48px; }
.cezd .cezd-vert i { margin-left: 26px; min-height: 64px; }
.cezd .cezd-steps { display: flex; flex-direction: column; }
.cezd .cezd-step { display: flex; flex-direction: column; gap: 8px; }
/* paler panels, black text */
.cezd, .cezd .rf-editorial.rf, .cezd.rf-editorial.rf { --blk-lime: #eef7d9; --blk-mint: #eef7d9; --blk-cream: #eef7d9; --blk-lilac: #efe9fe; --blk-pink: #efe9fe; --blk-coral: #efe9fe; }
.cezd.cezd--vg, .cezd.cezd--soc { --dol: #f3eefe; }
.cezd:not(.rf) { --dol: #f3eee4; }
.cezd.cezd--vg .cezd-shot--demo, .cezd.cezd--vg .cezd-step, .cezd.cezd--soc .cezd-step { background: #f7f4fe; }
.cezd:not(.rf) .cezd-step { background: #f5f3ee; }
.cezd.cezd--vg .cezd-light { background: #f8fbf1; }
.cezd.cezd--soc .cezd-light { background: #faf8fe; }
.cezd:not(.rf) .cezd-light { background: #faf8f4; }
.rf.rf-editorial.rf:is(.cezd, .cezd *) :is(.rf-tldr, .rf-decision, .rf-metrics, .rf-takeaways, .rf-insights, .rf-nextcard) :is(p, li, span, b, h2, h3, h4, div, kbd):not(.rf-nextcard-go) { color: #000; }
.cezd .cezd-light :is(.rf-text, .rf-text p, .cezd-label, td, th, .rf-cap), .cezd .cezd-light .cezd-board p { color: #111; }
@media (max-width: 767px) {
  .rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-two, .rf-cols, .rf-cards, .rf-grid2, .rf-grid3, .rf-insights, .rf-wire-gallery, .rf-steps, .rf-split, .rf-feature, .rf-profile-panel, .rf-ws-values, .rf-ws-legend, .rf-pe-row, .rf-pe-needs, .rf-metrics, .rf-decision-cols, .rf-ap, .rf-ds, .rf-nextcard, .rf-takeaways li, .rf-rows tr, .sn) > *, .rf.rf-editorial.rf:is(.cezd, .cezd *) :where(.rf-grid3 > :last-child:nth-child(odd), .rf-wire-gallery > :last-child:nth-child(odd)) > *, .cezd .cezd-what > *, .cezd .cezd-made-grid > *, .cezd .cezd-fig > * { flex-basis: 100%; max-width: 100%; }
  .rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-cols--single > .rf-text, .rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-brief-text p, .cezd .cezd-board p { max-width: 100%; }
  .cezd.rf p.cezd-lede, .cezd p.cezd-lede { padding-right: 24px; }
  .cezd .cezd-fig figcaption { order: 0; }
  .cezd .cezd-fig { row-gap: 12px; }
  .cezd .cezd-fig--phone img { margin-right: 0; }
  .rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-rows tr { padding: 16px 0; }
  .rf.rf-editorial.rf:is(.cezd, .cezd *) .rf-rows :is(th, td) { padding: 0; }
  .cezd .cezd-vert { flex: none; align-items: center; margin-top: 28px; }
  .cezd .cezd-vert i { flex: 1; margin-left: 0; min-height: 0; }
}
`;

// Any case study's existing sections, laid out in the full-width bands used for CEZ and Agentic SOC.
type BandCfg = {
  theme: string;
  what: { title: string; sub: string; image?: string; alt?: string; lede: ReactNode; frame?: boolean };
  made: { words: string[]; items?: { title: string; text: string }[]; note?: string };
  mood?: { image: string; text: string; label: string; long?: boolean };
  opener?: { image?: string; alt: string; video?: string; poster?: string; caption?: string };
  afterWhat: number; afterMade: number; lightFrom: number;
};
function BandDoc({ p, sections, demo, cfg }: { p: any; sections: { title: string; headline?: string; body: ReactNode }[]; demo?: Demo; cfg: BandCfg }) {
  useCaseKeys(p.id, p.nextProject?.link);
  const block = (s: { title: string; headline?: string; body: ReactNode }) => (
    <section key={s.title} className="rf-layout cezd-sec">
      <div className="rf-content">
        <div className="cezd-h">{s.headline && <p className="cezd-label">{s.title}</p>}<h2>{s.headline ?? s.title}</h2></div>
        <div className="cezd-subs">{s.body}</div>
      </div>
    </section>
  );
  const what = (
    <section key="what" className="cezd-band">
      <div className={`cezd-wrap cezd-what${cfg.what.image ? '' : ' cezd-what--text'}`}>
        <div><h2>{cfg.what.title}</h2><p className="cezd-sub">{cfg.what.sub}</p></div>
        {!cfg.what.image ? null : cfg.what.frame === false
          ? <img className="cezd-plain" src={cfg.what.image} alt={cfg.what.alt} loading="lazy" decoding="async" />
          : <div className="cezd-laptop cezd-laptop--sm"><img src={cfg.what.image} alt={cfg.what.alt} loading="lazy" decoding="async" /></div>}
      </div>
      <p className="cezd-wrap cezd-lede">{cfg.what.lede}</p>
    </section>
  );
  const madeItems = cfg.made.items ?? p.whatIDid;
  const made = madeItems && (
    <section key="made" className="cezd-dark">
      <div className="cezd-wrap cezd-made">
        <div className="cezd-made-grid">
          <div className="cezd-made-side">
            <h2>What I did</h2>
            {cfg.made.note && <p className="cezd-note">{cfg.made.note}</p>}
            <div className="cezd-vert" aria-hidden="true">{cfg.made.words.map((w) => <Fragment key={w}><span>{w}</span><i /></Fragment>)}</div>
          </div>
          <div className="cezd-steps">{madeItems.map((w: any) => <div key={w.title} className="cezd-step"><h3>{w.title}</h3><p>{w.text}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
  const mood = cfg.mood && (
    <section key="mood" className={`cezd-mood cezd-mood--band${cfg.mood.long ? ' cezd-mood--long' : ''}`} aria-label={cfg.mood.label}>
      <img src={cfg.mood.image} alt="" loading="lazy" decoding="async" />
      <p>{cfg.mood.text}</p>
    </section>
  );
  const out: ReactNode[] = [];
  const light: ReactNode[] = [];
  sections.forEach((s, i) => {
    (i >= cfg.lightFrom ? light : out).push(block(s));
    if (i === cfg.afterWhat) out.push(what);
    if (i === cfg.afterMade && made) out.push(made);
  });
  return (
    <div className={`cezd cezd--band ${cfg.theme} rf rf-editorial`}>
      <style>{rfCss}</style><style>{cezDocCss}</style><style>{socDocCss}</style><style>{bandDocCss}</style><style>{flexCss}</style>
      {demo && <section className="cezd-shot cezd-shot--demo"><DemoFrame key={p.id} demo={demo} /></section>}
      {!demo && cfg.opener && (
        <section className="cezd-shot cezd-shot--demo"><div className="cezd-wrap">
          {cfg.opener.video
            ? <figure className="cezd-opener"><video src={cfg.opener.video} poster={cfg.opener.poster} aria-label={cfg.opener.alt} controls muted playsInline preload="none" /><figcaption>{cfg.opener.caption}</figcaption></figure>
            : <img className="cezd-plain cezd-opener" src={cfg.opener.image} alt={cfg.opener.alt} decoding="async" />}
        </div></section>
      )}
      {out}
      {mood}
      {light.length > 0 && <div className="cezd-light">{light}</div>}
      <div className="rf-foot">
        {p.nextProject && <NextCard link={p.nextProject.link} />}
        <p className="rf-foot-all no-print"><Link to="/#work">All projects</Link><span className="rf-kbd-hint" aria-hidden="true">or press <kbd>Esc</kbd></span></p>
      </div>
    </div>
  );
}
const bandDocCss = `
.cezd--vg { --bas: #111; --dol: #ebe4fd; --cor: #5b3fc4; }
.cezd--vg.rf-editorial { --blk-lime: #dceeb1; --blk-mint: #dceeb1; --blk-cream: #dceeb1; --blk-lilac: #c5b0f4; --blk-pink: #c5b0f4; --blk-coral: #c5b0f4; }
.cezd--vg .cezd-shot--demo { background: #f4f0fd; }
.cezd--vg .cezd-light { background: #f3f8e8; }
.cezd-plain { display: block; width: 100%; height: auto; object-fit: contain; }
.cezd.rf.rf-editorial .rf-dark h3, .cezd.rf.rf-editorial .rf-ds h3 { color: #fff; }
.cezd--vg .cezd-step { background: #f4f0fd; }
.cezd--vg .is-best .rf-dot { background: #8db83a !important; }
.cezd .cezd-h h2 { margin: 0; }
.cezd-label { font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: #777; margin: 0 0 10px; }
.cezd-light .cezd-label { color: #777; }
.cezd-light .cezd-h h2 { color: var(--cor); }
.cezd-shot--demo { padding: clamp(40px, 6vw, 80px) 0; }
.cezd-shot--demo > * { margin-left: auto; margin-right: auto; }
.cezd--band .cezd-dark { margin-top: clamp(80px, 10vw, 140px); }
.cezd-mood--band { margin-top: clamp(80px, 10vw, 140px); }
.cezd-mood--band::after { background: var(--cor); }
.cezd-what--text { grid-template-columns: minmax(0, 1fr); }
.cezd-what--text { min-height: clamp(180px, 20vw, 280px); }
.cezd .cezd-steps { align-content: start; }
.cezd--vg .cezd-what--text .cezd-sub { max-width: 40ch; }
.cezd-opener video { display: block; width: 100%; aspect-ratio: 16 / 9; border-radius: 8px; background: #000; }
.cezd-opener figcaption { margin-top: 12px; font-size: 14px; color: #555; }
.cezd-opener { max-width: 980px; margin: 0 auto; border-radius: 8px; }
.cezd .cezd-mood--long p { max-width: 22ch; font-size: clamp(28px, 3.6vw, 52px); }
.cezd--band .cezd-light { padding: 0 0 clamp(72px, 9vw, 120px); }
.cezd--band .cezd-light .cezd-sec:first-child { padding-top: clamp(72px, 9vw, 120px); }
`;

// CEZ case-study hero: the studio's name over a strip of its buildings.
const cezStrip = [
  { src: 'images/cez/hero-1.jpg', w: 1.15, h: 62 },
  { src: 'images/cez/hero-2.jpg', w: 1.3, h: 46 },
  { src: 'images/cez/hero-3.jpg', w: 1.05, h: 100 },
  { src: 'images/cez/hero-4.jpg', w: 0.9, h: 54 },
  { src: 'images/cez/hero-5.jpg', w: 1.2, h: 78 },
  { src: 'images/cez/hero-6.jpg', w: 1.0, h: 58 },
  { src: 'images/cez/hero-7.jpg', w: 1.35, h: 70 },
];
function CezHero() {
  return (
    <div role="img" aria-label="CEZ Studio, above a strip of photos of the studio's buildings" className="cezh">
      <div className="cezh-top" aria-hidden="true">
        <span className="cezh-mark">cez</span>
        <span className="cezh-nav"><span>Progetti</span><span>Dettagli</span><span>Studio</span><span>Notizie</span></span>
        <span className="cezh-contact">Contatti</span>
      </div>
      <p className="cezh-title" aria-hidden="true">CEZ Studio</p>
      <div className="cezh-strip" aria-hidden="true">
        {cezStrip.map((im) => <div key={im.src} style={{ flexGrow: im.w, height: `${im.h}%` }}><img src={publicUrl(im.src)} alt="" decoding="async" /></div>)}
      </div>
    </div>
  );
}
const cezHeroCss = `
.cezh { position: relative; display: flex; flex-direction: column; background: #e7e7e4; color: #0a0a0a; font-family: 'Inter', -apple-system, sans-serif; aspect-ratio: 16 / 9; max-height: 74vh; width: 100%; overflow: hidden; }
.cezh-top { display: grid; grid-template-columns: 1fr 1fr 1fr; align-items: start; padding: clamp(14px, 2vw, 28px) clamp(16px, 2.4vw, 32px) 0; font-size: clamp(10px, .95vw, 13px); line-height: 1.35; }
.cezh-mark { font-weight: 700; letter-spacing: -.04em; font-size: clamp(13px, 1.3vw, 18px); }
.cezh-nav { display: flex; flex-direction: column; }
.cezh-contact { justify-self: end; }
.cezh-title { margin: auto 0 0; padding: 0 clamp(14px, 2.2vw, 30px); font-size: clamp(56px, 10.5vw, 168px); font-weight: 400; line-height: .92; letter-spacing: -.055em; }
.cezh-strip { display: flex; align-items: flex-end; height: 38%; margin-top: clamp(14px, 2vw, 28px); }
.cezh-strip > div { flex-basis: 0; min-width: 0; overflow: hidden; }
.cezh-strip img { display: block; width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 767px) {
  .cezh { aspect-ratio: 4 / 5; max-height: none; }
  .cezh-top { grid-template-columns: 1fr 1fr; }
  .cezh-nav { display: none; }
  .cezh-title { font-size: clamp(52px, 17vw, 84px); }
  .cezh-strip { height: 42%; }
  .cezh-strip > div:nth-child(n+5) { display: none; }
}
`;

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[id] : null;
  const reduce = useReducedMotion();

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
      {project.id === 'soc' && <style>{hoverTitleCss}</style>}
      <Navbar />
      <main className="w-full overflow-x-clip bg-white">

        {/* ========================================================= */}
        {/* OVERVIEW & CONTEXT (unchanged) */}
        {/* ========================================================= */}
        <section className="w-full bg-white pt-28 md:pt-32 pb-0">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.1 }}
              className="w-full overflow-hidden rounded-sm"
            >
              {project.id === 'cez' ? <><style>{cezHeroCss}</style><CezHero /></> : project.finalVideo
                // The product itself opens the page. Its caption sits right under it.
                ? <video aria-label={project.finalVideo.caption} src={publicUrl(project.finalVideo.src)} poster={publicUrl(project.finalVideo.poster)} controls muted loop playsInline autoPlay={!reduce} preload="metadata" className="max-h-[70vh] w-full bg-black object-cover object-top" />
                : <img fetchPriority="high" decoding="async" src={/^https?:/.test(project.heroImage) ? project.heroImage : publicUrl(project.heroImage)} alt={project.title} className="w-full h-auto object-cover max-h-[70vh]" />}
            </motion.div>
            {project.finalVideo && <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{project.finalVideo.caption}</p>}
          </div>
        </section>

        <section className="w-full bg-white pt-10 pb-12 text-black md:pb-16 lg:pt-20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start text-left">
            <div className="order-2 lg:order-none lg:col-span-4 flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <h4 className="text-muted-foreground">Project Scope</h4>
                <p className="text-base md:text-lg text-black leading-relaxed">{project.scope}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-muted-foreground">My Role</h4>
                <p className="text-base md:text-lg text-black leading-relaxed">{project.role}</p>
              </div>
              {project.timeline && (
              <div className="flex flex-col gap-2">
                <h4 className="text-muted-foreground">Project Duration</h4>
                <p className="text-base md:text-lg text-black leading-relaxed">{project.timeline}</p>
              </div>
              )}
              {project.liveLink && (
                <div className="mt-4">
                  <Button asChild>
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">Visit {project.liveLink.replace(/^https?:\/\/|\/$/g, '')}</a>
                  </Button>
                </div>
              )}
              {project.team && (
                <div className="flex flex-col gap-2">
                  <h4 className="text-muted-foreground">Team</h4>
                  <p className="text-base md:text-lg text-black leading-relaxed">
                    {project.team.split(', ').map((member: string, index: number, arr: string[]) => (
                      <span key={member}>
                        <span className={/^luc[ií]a/i.test(member) ? 'font-bold text-black' : ''}>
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
                  <Button asChild>
                    <a href={project.prototypeLink} target="_blank" rel="noopener noreferrer">View final prototype</a>
                  </Button>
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
                className="max-w-3xl text-lg leading-relaxed text-black md:text-xl"
              >
                {project.overview}
              </motion.p>
              {project.overviewMore?.map((t: string) => <p key={t} className="max-w-3xl text-base leading-relaxed text-black md:text-lg">{t}</p>)}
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
