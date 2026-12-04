import { motion, useReducedMotion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useEffect, useRef, useState } from 'react';

const projectsData: Record<string, any> = {
  "museon": {
    id: "museon",
    title: "MUSE*ON",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/988251ade7a50360d870b2b630818e7291a7d458/images/museon_hero.jpg?raw=true",
    overview: "Developing an all-in-one software for small museum staff that aims to streamline the workflow and improve the management of different areas of the institution, in order to optimize current museum resources.",
    scope: "End-to-End App",
    role: "UX Research, Branding, UX/UI Design",
    timeline:"4 months",
    team: "Lucia Medina, Martina Braidotti, Ilario Pedone, Agnese Rosselli, Mark Waisara",
    prototypeLink: "https://www.figma.com/proto/16viMWZsHOU9SkmpbSpTd5/FINAL-UI-spaced?node-id=2248-9671&starting-point-node-id=703%3A8427&scaling=scale-down&content-scaling=fixed&t=aO2g8BW8sOtXyiVT-1",
    problem: "Staff at small museums often face fragmented workflows. \n\n With only 4 full-time staff managing 59 events and exhibitions a year across 6 different tools, the team is constantly stretched thin.",
    problemImage: "https://github.com/Lumystik/PortfolioLucia/blob/e26793d1c7a5be6de4360cc29f526af2d89a09e6/images/museon_problem.png?raw=true",
    processMap: [
      { phase: "Research", steps: ["Desk research", "On-site research", "Ecosystem map", "Research key findings"] },
      { phase: "Define", steps: ["Design brief", "Personas & scenarios", "Hero flow & wireflow", "User test results"] },
      { phase: "Develop", steps: ["Design system", "Prototype"] }
    ],
    howMightWe: [ "solve the complexity of creating a smooth experience for small museum staff?", "streamline the workflow and improve the management of different areas of the institution?", "optimize the current museum resources to help staff develop a better experience for visitors?" ],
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
      { title: "VALIDATE CONCEPT", description: "I wanted to ensure that the features are everything the user expects and wants out of this app. Hearing additional feedback and suggestions helped better tailor it towards the staff's needs." },
      { title: "OBSERVE USER FLOW", description: "Watching first-time users navigate the dashboard determined if the onboarding screens were helpful and if users were able to easily complete their tasks without errors." },
      { title: "BENCHMARK BRANDING", description: "As a new brand, I wanted to gauge how users responded to the name, color palette, and general aesthetics of the application." }
    ],
    usabilityResults: {
      title: "USABILITY RESULTS",
      description: "Both museum staff and interns had very positive reactions to the app. Staff had follow-up questions about connecting their existing calendars and internal databases, which indicates that they were considering real-life integration. All of the above were slated on the product roadmap which was extremely validating."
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
        { title: "UPDATING PRESET VIEWS", description: "4 out of the 5 staff members felt that the default monthly view was too broad and preferred a weekly view. Seeing as the majority chose this length, I updated the preset to reflect their preference.", image: "https://github.com/Lumystik/PortfolioLucia/blob/465f291d0d01afb736e1502a28db9b14b236e818/images/collection_museon1.png?raw=true" }
      ]
    },
    niceToHaves: {
      title: "NICE TO HAVES",
      description: "These ideas are not reflected in the prototype, but I believe would positively improve the user experience based on their feedback.",
      items: [
        { title: "START OF SHIFT NOTIFICATION", description: "Staff can enable notifications to be alerted when priority tasks are due, so no matter where they are in the museum they'll never miss an update." },
        { title: "LIVE TRACKING", description: "Major museums have their own dedicated apps for tracking foot traffic, so it would be helpful to centralize that into the app for floor staff." },
        { title: "INSTANT NOTES", description: "Once a tour begins, staff will have the option to instantly send voice-transcribed notes for immediate documentation." }
      ]
    },
    userInsightsCards: [
      { title: "INTEGRATION IS ESSENTIAL", description: "10 out of 11 users expected tasks, calendars, collections, and notes to work as one connected system." },
      { title: "SHORTCUTS DRIVE EFFICIENCY", description: "9 out of 11 users looked for faster ways to create tasks, schedule events, or access project information." },
      { title: "VISIBILITY REDUCES FRICTION", description: "10 out of 11 users relied on shared calendar and team information before making planning decisions." }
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
      description: "The design system was built to be clean, accessible, and highly functional, prioritizing data visualization and task management. It includes standardized colors, buttons, dropdown menus, and calendar components.",
      logoDescription: "We were drawn to the asterisk as a symbol of connection, and wanted to incorporate its radiating structure as a mark that points toward information, toward people, toward the institution itself.",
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
        { title: "AI INTEGRATION", description: "AI utilizes conversation transcription to instantly detect tasks with a single click and direct users to the corresponding page.", image: "https://github.com/Lumystik/PortfolioLucia/blob/ccd5a596d938ff18c9cd80558a2f7d7f2df76b5e/images/smartnotes_museon1.png?raw=true" }
      ]
    },
    bannerImage: "https://github.com/Lumystik/PortfolioLucia/blob/988251ade7a50360d870b2b630818e7291a7d458/images/museon_finalinterface%20(10).gif?raw=true",
    finalPrototype: {
      link: "https://www.figma.com/proto/16viMWZsHOU9SkmpbSpTd5/FINAL-UI-spaced?node-id=2248-9671&starting-point-node-id=703%3A8427&scaling=scale-down&content-scaling=fixed&t=aO2g8BW8sOtXyiVT-1",
    },
    takeaways: "We began with an in-depth research phase to understand the museum as an ecosystem of interconnected stakeholders, workflows, and responsibilities. This background-research process was complex and took over a month, as we needed to clearly define the core problem before moving into solutions. Through staff interviews and organizational mapping, we created visual schemas that helped us analyze how the museum operates and explain the problem from a top-down perspective. ",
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
    problem: "Young visitors often disengage from static museum displays and need more active ways to connect with art.",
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
        { title: "Sara: The Explorer", description: "Student in Milan who enjoys visual discovery, social sharing, and memorable cultural experiences.", image: "https://github.com/Lumystik/PortfolioLucia/blob/45a4994bc6796acff20cf10557be4895111209d5/images/user_dimension.png?raw=true" }
      ],
      conclusion: "She wants museum experiences to feel personal, visual, and easy to engage with."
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
      { title: "Streamlined Architecture", description: "Reorganized the website structure to introduce a clear Home page, categorized Films (In Theaters vs. Archives), and simplified navigation to reduce cognitive load.", image: "https://github.com/Lumystik/PortfolioLucia/blob/480139cc265caba04a43d21ff472ecb4824be7ea/images/ia.png?raw=true" },
      { title: "Timeless Rebranding", description: "Created a new visual identity using warm, earthy tones and a contemporary typography system to reflect the institution's historical and cultural significance.", image: "https://github.com/Lumystik/PortfolioLucia/blob/472122f8a272fe070e22e2dfd8f160e41befbb0f/images/timeless_rebrandingfilms.png?raw=true" },
      { title: "Accessible Design", description: "Ensured the new interface passes color blindness accessibility tests (Protanomaly, Deuteranomaly, Achromatopsia) and features highly legible components.", image: "https://github.com/Lumystik/PortfolioLucia/blob/a6aa894fecb0c8e5cf48a6cb9971194b453a3e30/images/accessibility_test.gif?raw=true" }
    ],
    processMap: [
      { phase: "Analysis Phase", items: [
        { title: "Website", description: "Provide a detailed summary of the website, explaining its main purpose, the type of content or functionality it offers, and the specific services it provides to users." },
        { title: "Users", description: "Utilize personas to represent target users, allowing for a deeper analysis of their needs and challenges." },
        { title: "Tasks", description: "Analyze the primary functions of the website while employing heuristic evaluation to identify potential issues and areas for improvement." },
        { title: "Competitors", description: "Conduct a thorough analysis of similar websites' strengths and weaknesses, identifying their key features, functionalities, and areas for improvement to gain insights for comparison and potential enhancement." }
      ]},
      { phase: "Redesign Phase", items: [
        { title: "Information Architecture", description: "Existing IA and its problematic areas, a few testing rounds, and the design of the new IA of the website." },
        { title: "Wireframes", description: "Wireframes for Cineteca Milano are preliminary sketches that outline the website’s structure, navigation flow, and key user interactions, ensuring a seamless and user-focused design." },
        { title: "Design System", description: "Design patterns and components ensure consistency in branding and user interface." },
        { title: "High Fidelity", description: "Finalize the user interface design for Cineteca Milano on both desktop and mobile, and simulate interactions to ensure a better user experience." }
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
        "Event filtering and clear categorization were common strengths in competitor platforms.",
        "Ticket booking often became fragmented when users were redirected or forced through long flows.",
        "Search, filters, recommendations, and clear CTAs became key patterns to carry into the redesign."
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
        bio: "Marco finds inspiration in the imaginative worlds of sci-fi films, often incorporating futuristic elements into his artwork. Documentaries fuel his curiosity, helping him explore diverse subjects and perspectives. He aims to bridge the gap between art and cinema.",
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
      "reorganize the Information Architecture to make the film archive and current events easily discoverable?",
      "modernize the brand identity while preserving the historical and artistic significance of Cineteca Milano?"
    ],
    branding2: {
      sectionLabel: "Design System",
      title: "Building the Brand",
      intro: "Warm earthy tones, restrained typography, and refined iconography were chosen to reflect the institution’s cultural and historical significance. ",
      rebranding: { title: "Rebranding", description: "From Bold to Timeless: The redesign moves away from a bold and playful identity to one that is timeless, mature, and elegant." },
      colorPalette: { title: "Color Palette", description: "Warm tones and a clean visual language resonate with the institution’s cultural significance.", colors: ["#B65929", "#762C06", "#2A1002", "#6F5548", "#A4948C", "#CDC5C0", "#F5F5F7"] },
      typography: [
        { name: "New Spirit", role: "Display Typeface", sample: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ?!”:;.,$#%&@*()", description: "Used for headings and key moments in the interface, New Spirit adds a timeless and expressive tone that feels cultural and distinctive." },
        { name: "Satoshi", role: "Body Typeface", sample: "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz 0123456789 ?!”:;.,$#%&@*()", description: "Chosen for body copy and UI labels, Satoshi offers smooth curves and understated elegance, making the interface readable, contemporary, and highly usable." }
      ],
      iconSet: { title: "Icon Set", description: "Rounded edges contribute to a soft, welcoming aesthetic that matches the brand tone. The icon set aligns with the brand’s refined and cultural tone while remaining highly legible.", image: "https://github.com/Lumystik/PortfolioLucia/blob/90447a2f7ee111e8353ee9c4b73e1a751b76556a/images/logo_set.png?raw=true" },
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
    takeaways: "By applying ergonomic principles to the design, we transformed a cluttered and confusing website into a highly usable, accessible, and aesthetically pleasing platform. The new design significantly reduces cognitive load, improves task efficiency (e.g., streamlining the ticket booking flow), and provides a responsive experience across desktop and mobile devices.",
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
    takeaways: "Working with global brands requires adaptability and a deep understanding of interactive design principles. I developed a strong intuition for attention and engagement, learning exactly what makes users stop scrolling.",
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
        { title: "VINCENT VAN GOGH", description: "Achieve entering Van Gogh's bedroom and finding the exit door to pass through the portal. Van Gogh chases you, threatening to cut off your ear.", image: "https://images.unsplash.com/photo-1580136608260-4eb11f4b24fe?w=800&q=80" },
        { title: "SALVADOR DALÍ", description: "Correctly navigate through the maze to find the portal and try to find an object from Dalí's paintings to escape.", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80" },
        { title: "M. C. ESCHER", description: "Find the portal by traversing a path with altered reality. Stairs that go up and down the ceiling and walls. Villains chase you, and if they catch you, you die.", image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80" }
      ]
    },
    takeaways: "Integrating AI into game mechanics opened up new possibilities for dynamic art generation, creating a unique experience for every player.",
    nextProject: { title: "MUSE*ON", link: "/project/museon" }
  },

  "soc": {
    id: "soc",
    title: "Agentic SOC",
    heroImage: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/Screenshot%202026-10-12%20at%2016.39.17.png?raw=true",
    overview: "I'm building the design system for AmagisTech's Agentic SOC platform, which runs as a Google plugin: a dark, dense workspace where security analysts and AI agents work the same incident queue side by side.",
    scope: "Cybersecurity Design System, CISO Interface & Conversational Agent",
    role: "UX/UI Designer (Design System, CISO Interface, Prototyping, Handoff)",
    timeline: "Ongoing",
    cisoInterface: {
      label: "CISO & Executive Interface",
      title: "The Big Picture, On Request",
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
      title: "A Persistent Workspace, Not a Chat Log",
      description: "As a team, we designed a conversational agent built around a persistent workspace, so context, actions and assumptions stay visible while the analyst and the agent work through a problem together.",
      image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_agent_workspace.png?raw=true",
      features: [
        { title: "Session state rail", description: "Keeps the active goal, target host and timeframe in view." },
        { title: "Conversation feed", description: "Every tool call the agent makes is shown as it happens." },
        { title: "Visual canvas", description: "Anchors such as network topology diagrams, tied to the conversation." },
        { title: "Ghost layer", description: "Shows the assumptions the agent inferred, so the analyst can check or correct them." }
      ]
    },
    disclosure: "Developed during my internship at AmagisTech Italia. Figures and case data shown are illustrative, and internal product details are omitted under my confidentiality agreement.",
    contribution: [
      { title: "Design System", description: "Building the platform's design system, from tokens and atoms to page templates, and preparing clean handoff files for the engineering team." },
      { title: "CISO Interface", description: "Designed a dedicated interface for CISOs and executives with milestones, suggested questions and on-demand reports." },
      { title: "Research & Prototyping", description: "Ran card sorting with CISOs and analysts, then worked from rough sketches to interactive Figma prototypes, documenting each iteration." }
    ],
    howMightWe: [ "make agent activity and human decisions readable in the same queue?", "keep a dense analyst interface calm and scannable over long sessions, while giving executives and CISOs the view they actually need?", "give a design system one shared vocabulary for an agentic system?" ],
    team: "AmagisTech. Andrea Curcio (senior designer), Antonio Cervadoro (developer)",
    problem: "Security teams work across many disconnected tools, each with its own login and way of working. Much of the job is repetitive, manual work that doesn't scale as a provider takes on more customers. Analysts should spend their time on judgment, not data entry, and whatever an AI does on their behalf has to stay visible while it happens.",
    problemImage: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/problem.png?raw=true",
    problem2: "SOCs currently consider only one stakeholder: the analyst. But CISOs and executives need to understand what the SOC is doing too, including the risk it removes and the value it delivers, without digging through analyst-level detail.",
    solution: "An AI layer that sits across the existing tools and handles the repetitive, well-defined work. A coordinating AI understands a request, such as onboarding a new customer or looking into an alert, and hands it to a specialised AI worker built for that one job. Analysts keep the judgment calls, and whoever oversees the system sees each tool call, finding and decision as it happens.",
    audiences: [
      { title: "Buyers", description: "Companies looking for centralised AI security management across their whole environment." },
      { title: "Users", description: "Security analysts who would use it every day inside a security operations centre." }
    ],
    testing: {
      title: "First Iteration: User Testing",
      description: "A six-step interactive workshop run with participants. First, a card-sorting step to find which building blocks people actually rely on, as opposed to those that would only be nice to have. Then a peer-review round, in which participants reviewed consoles built by others and answered short agreement-scale statements about fit, ease of use and how they prefer to interact with the system."
    },
    processMap: [
      { phase: "Research", steps: ["Webinar 1 co-design with Andrea Curcio (Senior Designer)", "Full SOC component map", "Vendor analysis", "Card sorting & CISO questionnaire (14 executive cybersecurity chiefs, CTF session)"] },
      { phase: "Define", steps: ["Analysis of card sorting & questionnaire data", "Component placement agreement (CISO & Analyst)", "Webinar 2: CISO and Analyst screens"] },
      { phase: "Develop", steps: ["Atomic design system (tokens, atoms, molecules, organisms)", "CISO interface & conversational agent", "UX/UI project scope document with the developer team", "Developer handoff"] }
    ],
    keyFunctions: {
      description: "The workspace is built from a small set of reusable parts: a navigation rail, page header, filter bar, data table and an agent panel.",
      functions: [
        { title: "CENTRALIZED TOOLS", description: "One workspace brings the separate security tools together, so analysts no longer log in to and switch between each one.", visual: "chip" },
        { title: "NO BLACK BOX FOR ANALYSTS", description: "Every action the AI takes is visible as it happens: which tool it called, what it found, and what decision it made.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_no_black_box.png?raw=true" },
        { title: "ADAPTABLE TO CISOS TOO", description: "The same system serves executives looking at the overall picture and analysts working through individual cases.", image: "https://github.com/Lumystik/PortfolioLucia/blob/main/images/soc_ciso_interface.jpg?raw=true" }
      ]
    },
    takeaways: "Designing for a dark analyst tool meant that structure, hierarchy and a restrained colour system do the work that shadows and decoration would do elsewhere. Writing the system down as tokens, atoms and regions made handoff to engineering much faster, and designing a separate CISO view showed how one system can serve very different users.",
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
// TEMPLATE LAYER: the Squarefoot stationery layouts in black on white.
// Paper sheets with hard offset shadows, 3px corners, small tilts, pencil notes,
// a sticky contact sheet, a floor plan, price sheets, a notebook, a letter,
// a snag list and a folder. Every class is prefixed tp- so nothing leaks
// into the hero and the info block, which keep their own styles.
// =========================================================
const tpCss = `
@import url('https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@400;500&display=swap');
.tp { --tp-ink: #000; --tp-paper: #fff; --tp-line: rgba(0,0,0,.2); --tp-shadow: 3px 3px 0 rgba(0,0,0,.16); --tp-shadow-2: 0 22px 44px -22px rgba(0,0,0,.45); --tp-r: 3px; color: #000; background: #fff; }
.tp *, .tp *::before, .tp *::after { box-sizing: border-box; }
.tp h2, .tp h3, .tp h4, .tp p, .tp ul, .tp ol, .tp dl, .tp dd, .tp figure, .tp blockquote { margin: 0; }
.tp-wrap { width: min(1180px, calc(100% - 48px)); margin: 0 auto; }
.tp-sec { padding: clamp(80px, 12svh, 130px) 0; }
.tp .tp-stack > * + * { margin-top: clamp(88px, 13svh, 150px); }

.tp-h2 { font-size: clamp(38px, 5.2vw, 72px); font-weight: 500; line-height: .98; letter-spacing: -.035em; }
.tp-h2--sm { font-size: clamp(30px, 3.6vw, 48px); line-height: 1.02; letter-spacing: -.03em; }
.tp-h3 { font-size: 23px; font-weight: 500; line-height: 1.15; letter-spacing: -.015em; }
.tp-body { font-size: 17px; line-height: 1.55; }
.tp-small { font-size: 14px; line-height: 1.45; letter-spacing: .005em; }
.tp-note { display: inline-block; font-family: "Playpen Sans", "Comic Sans MS", cursive; font-size: 15px; font-weight: 400; line-height: 1.25; letter-spacing: .04em; text-transform: uppercase; color: #000; }
.tp-note svg { display: inline-block; width: 2.6em; height: 1.1em; vertical-align: -.2em; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

.tp-sheet { background: #fff; color: #000; border: 1px solid #000; border-radius: var(--tp-r); box-shadow: var(--tp-shadow); }
.tp-frame { display: block; background: #fff; border: 1px solid #000; border-radius: var(--tp-r); padding: 8px; box-shadow: var(--tp-shadow); }
.tp-frame figcaption { margin-top: 8px; }
.tp-img { display: block; width: 100%; height: auto; max-height: 560px; object-fit: contain; margin: 0 auto; background: #fff; }
.tp-taped { position: relative; }
.tp-taped::before { content: ""; position: absolute; z-index: 2; top: -12px; left: 50%; width: 88px; height: 24px; margin-left: -44px; background: rgba(0,0,0,.12); transform: rotate(3deg); }
.tp-rule { height: 2px; background: #000; transform-origin: 0 50%; }

.tp-head { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 20px 72px; align-items: end; margin-bottom: 48px; }
.tp-head--solo { grid-template-columns: minmax(0, 1fr); }
.tp-head-note { display: block; margin-top: 14px; width: fit-content; }
.tp-head-intro { max-width: 32em; }

.tp-btn { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 12px; min-height: 44px; padding: 6px 18px 6px 6px; border: 1px solid #000; border-radius: var(--tp-r); background: #000; color: #fff; font-size: 15px; font-weight: 600; line-height: 1.1; text-decoration: none; cursor: pointer; transition: color .3s; }
.tp-btn::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background: #fff; clip-path: inset(6px calc(100% - 38px) 6px 6px); transition: clip-path .55s cubic-bezier(.3,.7,.2,1); }
.tp-btn__tile { display: grid; place-items: center; width: 32px; height: 32px; flex: none; border-radius: 2px; background: #fff; color: #000; transition: background .3s, color .3s; }
@media (hover: hover) {
  .tp-btn:hover { color: #000; }
  .tp-btn:hover::before { clip-path: inset(0 0 0 0); }
  .tp-btn:hover .tp-btn__tile { background: #000; color: #fff; }
}

/* Chapter head inside the scrolly wrapper */
.tp-chap { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 22px; align-items: start; padding-bottom: 28px; margin-bottom: clamp(56px, 9svh, 96px); border-bottom: 1px dashed #000; }
.tp-num { display: grid; place-items: center; width: 44px; height: 44px; border: 2px solid #000; font-size: 18px; font-weight: 600; transition: background-color .4s, color .4s; }

/* Method: sticky contact sheet beside the steps */
.tp-mt { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 72px; }
.tp-stick { position: sticky; top: max(96px, calc(50svh - 230px)); align-self: start; display: grid; gap: 18px; }
.tp-contact { display: grid; grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr)); gap: 6px; padding: 6px; aspect-ratio: 4 / 3; }
.tp-cell { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; padding: 16px; border: 1px solid #000; border-radius: 2px; background: #fff; color: #000; text-align: left; font: inherit; cursor: pointer; transition: background-color .4s, color .4s; }
.tp-cell--span { grid-column: 1 / -1; }
.tp-cell.is-active { background: #000; color: #fff; }
.tp-cell-num { font-size: clamp(36px, 4vw, 56px); font-weight: 500; line-height: 1; letter-spacing: -.04em; }
.tp-steps { list-style: none; margin: 0; padding: 0 0 4svh; }
.tp-step { min-height: 60svh; padding: 26px 0 40px; border-top: 1px solid #000; }
.tp-step .tp-num { margin-bottom: 18px; }
.tp-step.is-active .tp-num { background: #000; color: #fff; }
.tp-step h3 { margin-bottom: 16px; }

/* Price sheets */
.tp-sheets { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; list-style: none; margin: 0; padding: 0; align-items: start; }
.tp-sheets > :nth-child(3n + 2) { margin-top: 18px; }
.tp-sheets--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.tp-psheet { display: flex; flex-direction: column; gap: 18px; padding: 28px 26px 26px; }
.tp-big { font-size: clamp(40px, 4.4vw, 58px); font-weight: 500; line-height: 1; letter-spacing: -.04em; }
.tp-dash { display: grid; gap: 8px; list-style: none; margin: 0; padding: 14px 0 0; border-top: 1px dashed #000; }
.tp-dash > li { padding-left: 1.1em; text-indent: -1.1em; }
.tp-dash > li::before { content: "+ "; }
.tp-dash--minus > li::before { content: "\\2212  "; }
.tp-dash--plain > li { padding-left: 0; text-indent: 0; }
.tp-dash--plain > li::before { content: none; }
.tp-foot { margin-top: 44px; max-width: 46em; }

/* Floor plan */
.tp-plan { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-auto-rows: minmax(132px, auto); padding: 3px; }
.tp-room { position: relative; grid-column: var(--col, auto); grid-row: var(--row, auto); display: flex; flex-direction: column; gap: 16px; margin: -1.5px; padding: 22px 22px 20px; border: 3px solid #000; background: #fff; }
.tp-room--door h3, .tp-room--door .tp-note:first-child { padding-right: 52px; }
.tp-door { position: absolute; right: 14px; top: 14px; width: 46px; height: 46px; fill: none; stroke: #000; stroke-width: 1.5; }
.tp-swatches { display: flex; flex-wrap: wrap; gap: 10px; }
.tp-swatch { display: grid; gap: 6px; width: 84px; }
.tp-swatch span:first-child { display: block; aspect-ratio: 1; border: 1px solid #000; border-radius: 2px; }

/* Projects: sticky intro + staggered track of framed cards */
.tp-pj { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 2fr); gap: 40px 48px; align-items: start; }
.tp-pj-intro { position: sticky; top: 110px; display: flex; flex-direction: column; gap: 18px; }
.tp-pj-track { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px 32px; align-items: start; }
.tp-pj-track > :nth-child(2n) { margin-top: 64px; }
.tp-pj-track--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.tp-pj-track--3 > :nth-child(2n) { margin-top: 0; }
.tp-pj-track--3 > :nth-child(3n + 2) { margin-top: 40px; }
.tp-card { display: flex; flex-direction: column; gap: 16px; }
.tp-card-media { display: flex; align-items: center; justify-content: center; aspect-ratio: 4 / 5; overflow: hidden; padding: 6px; background: #fff; border: 1px solid #000; border-radius: var(--tp-r); box-shadow: var(--tp-shadow); }
.tp-card-media--tall { aspect-ratio: 2 / 3; }
.tp-card-media--wide { aspect-ratio: 4 / 3; }
.tp-card-media img { display: block; width: 100%; height: 100%; object-fit: contain; }
.tp-card-media--cover img { object-fit: cover; object-position: top; }
.tp-cap { display: grid; gap: 6px; }

/* Notebook */
.tp-book { display: grid; grid-template-columns: 1fr 1fr; background: #fff; border: 1px solid #000; border-radius: var(--tp-r); box-shadow: var(--tp-shadow); }
.tp-page { position: relative; padding: 40px 40px 48px 64px; background-image: linear-gradient(to right, transparent 46px, rgba(0,0,0,.4) 46px 47px, transparent 47px), repeating-linear-gradient(to bottom, transparent 0 31px, rgba(0,0,0,.08) 31px 32px); }
.tp-page + .tp-page { border-left: 1px solid #000; }
.tp-margin { position: absolute; top: 40px; left: 8px; width: 34px; font-size: 12px; writing-mode: vertical-rl; transform: rotate(180deg); }
.tp-entries { display: grid; gap: 32px; list-style: none; margin: 0; padding: 0; }
.tp-entry h3, .tp-entry h4 { font-size: 19px; font-weight: 600; line-height: 32px; }
.tp-entry p, .tp-entry li { line-height: 32px; }
.tp-entry .tp-rule { margin-top: 30px; }
.tp-page .tp-frame { width: 78%; margin: 6px auto 36px; }
.tp-trait { margin-top: 18px; }
.tp-trait-ends { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; margin-bottom: 8px; }
.tp-trait-track { position: relative; height: 2px; background: #000; }
.tp-trait-track span { position: absolute; top: -6px; width: 14px; height: 14px; margin-left: -7px; background: #000; border-radius: 2px; }

/* Letter in an envelope */
.tp-letter-head { width: min(920px, 100%); margin: 0 auto 56px; text-align: center; }
.tp-letter-head .tp-note { margin-top: 16px; }
.tp-env { position: relative; width: min(780px, 100%); margin: 0 auto; padding-bottom: 132px; }
.tp-env-back { position: absolute; left: 0; right: 0; bottom: 0; height: 300px; background: #fff; border: 1px solid #000; border-radius: var(--tp-r); }
.tp-paper { position: relative; z-index: 1; width: calc(100% - 56px); margin: 0 auto; padding: 40px 44px 120px; }
.tp-paper-to { margin-bottom: 22px; }
.tp-hmw { display: grid; gap: 22px; list-style: none; margin: 0; padding: 0; }
.tp-hmw li { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; align-items: start; }
.tp-hmw-q { font-size: clamp(19px, 1.8vw, 23px); line-height: 1.35; letter-spacing: -.01em; }
.tp-env-front { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: 212px; background: #fff; border: 1px solid #000; border-radius: var(--tp-r); box-shadow: var(--tp-shadow-2); overflow: hidden; }
.tp-env-front svg { width: 100%; height: 100%; fill: none; stroke: rgba(0,0,0,.35); stroke-width: 1.5; }
.tp-stampbox { position: absolute; right: 22px; top: 22px; width: 58px; height: 68px; border: 2px dashed #000; }
.tp-addr { position: absolute; left: 34px; bottom: 30px; }

/* Snag list */
.tp-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px 80px; align-items: center; }
.tp-split--wide { grid-template-columns: minmax(0, .8fr) minmax(0, 1.5fr); }
.tp-split--top { align-items: start; }
.tp-snag { position: relative; padding: 34px 34px 40px; }
.tp-snag-list { display: grid; list-style: none; margin: 0; padding: 0; }
.tp-snag-item { display: grid; grid-template-columns: 26px minmax(0, 1fr); gap: 14px; align-items: start; padding: 12px 0; border-bottom: 1px solid var(--tp-line); }
.tp-box { display: block; width: 26px; height: 26px; border: 2px solid #000; border-radius: 2px; }
.tp-tick { width: 100%; height: 100%; fill: none; stroke: #000; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }

/* Review slips */
.tp-slips { display: grid; grid-template-columns: 1.1fr .9fr 1fr; gap: 36px; align-items: start; list-style: none; margin: 0; padding: 0; }
.tp-slips--2 { grid-template-columns: 1fr 1fr; }
.tp-slips > :nth-child(3n + 2) { margin-top: 40px; }
.tp-slip { position: relative; display: flex; flex-direction: column; gap: 14px; padding: 30px 28px 24px; }
.tp-slip::before { content: ""; position: absolute; top: -11px; left: 28px; width: 74px; height: 22px; background: rgba(0,0,0,.12); transform: rotate(-4deg); }
.tp-quote { font-size: 21px; line-height: 1.35; letter-spacing: -.01em; }

/* Folder */
.tp-folder { position: relative; margin-top: 44px; padding: 56px 48px; background: #fff; border: 1px solid #000; border-radius: 0 var(--tp-r) var(--tp-r) var(--tp-r); box-shadow: var(--tp-shadow-2); }
.tp-tab { position: absolute; left: -1px; bottom: calc(100% - 1px); padding: 10px 34px 6px; background: #fff; border: 1px solid #000; border-bottom: 0; border-radius: 12px 12px 0 0; font-size: 14px; }
.tp-fq { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 40px 64px; }
.tp-fq details { border-bottom: 1px dashed #000; }
.tp-fq summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px 0; cursor: pointer; list-style: none; }
.tp-fq summary::-webkit-details-marker { display: none; }
.tp-icon { position: relative; isolation: isolate; display: inline-grid; place-items: center; width: 44px; height: 44px; flex: none; border: 1px solid #000; border-radius: var(--tp-r); background: #fff; color: #000; transition: color .3s; }
.tp-icon::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background: #000; clip-path: circle(0% at 0% 100%); transition: clip-path .55s cubic-bezier(.3,.7,.2,1); }
.tp-icon svg { transition: transform .4s; }
.tp-fq details[open] .tp-icon svg { transform: rotate(45deg); }
@media (hover: hover) { .tp-fq summary:hover .tp-icon { color: #fff; } .tp-fq summary:hover .tp-icon::before { clip-path: circle(142% at 0% 100%); } }
.tp-fq details .tp-body { padding: 0 60px 22px 0; }

/* Contact-style split: copy and list beside a framed photo */
.tp-ct { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 56px 72px; align-items: start; }
.tp-ct--flip { grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); }
.tp-dl { display: grid; gap: 14px; margin: 10px 0 0; }
.tp-dl > div { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--tp-line); }
.tp-dl dt { font-weight: 600; }
.tp-dl--narrow > div { grid-template-columns: 110px minmax(0, 1fr); }
.tp-photo { position: relative; }
.tp-photo-tag { position: absolute; left: 12px; bottom: -14px; z-index: 2; padding: 4px 10px 3px; background: #fff; border: 1px solid #000; }

/* Personas */
.tp-personas { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 36px; align-items: start; }
.tp-personas--1 { grid-template-columns: minmax(0, 1fr); max-width: 760px; }
.tp-persona { display: grid; gap: 28px; }
.tp-persona .tp-frame img { aspect-ratio: 4 / 3; object-fit: contain; width: 100%; }
.tp-persona-sheet { display: grid; gap: 18px; padding: 28px 26px; }
.tp-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.tp-chip { padding: 3px 9px; border: 1px solid #000; border-radius: 2px; font-size: 13px; }
.tp-bars { display: grid; gap: 12px; padding-top: 14px; border-top: 1px dashed #000; }
.tp-bar-label { display: flex; justify-content: space-between; gap: 16px; font-size: 14px; margin-bottom: 5px; }
.tp-bar { height: 10px; border: 1px solid #000; border-radius: 2px; overflow: hidden; }
.tp-bar span { display: block; height: 100%; background: #000; }

/* Next project */
.tp-next { padding: clamp(80px, 12svh, 130px) 0 clamp(64px, 10svh, 100px); border-top: 1px solid #000; }
.tp-next-grid { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, .8fr); gap: 40px 56px; align-items: end; }
.tp-next-word { display: block; margin: 18px 0 28px; font-size: clamp(48px, 9vw, 140px); font-weight: 600; line-height: .88; letter-spacing: -.06em; color: #000; text-decoration: none; overflow-wrap: anywhere; }

/* Floating index strip */
.tp-strip { pointer-events: auto; display: flex; align-items: center; gap: 14px; width: min(1020px, calc(100% - 24px)); margin: 0 auto 14px; padding: 7px 7px 7px 14px; }
.tp-mark { display: grid; grid-template-columns: repeat(2, 8px); gap: 2px; flex: none; }
.tp-mark span { width: 8px; height: 8px; background: #000; border-radius: 1px; }
.tp-strip-links { display: flex; gap: 2px; min-width: 0; overflow-x: auto; scrollbar-width: none; list-style: none; margin: 0; padding: 0; }
.tp-strip-links::-webkit-scrollbar { display: none; }
.tp-strip-links a { display: block; padding: 8px 10px; border-radius: var(--tp-r); font-size: 14px; font-weight: 500; white-space: nowrap; color: #000; text-decoration: none; transition: background-color .25s, color .25s; }
.tp-strip-links a[aria-current="true"] { background: #000; color: #fff; }

@media (max-width: 1020px) {
  .tp-room { padding: 18px 16px; }
}
@media (max-width: 960px) {
  .tp-sheets, .tp-sheets--2 { grid-template-columns: 1fr; gap: 22px; }
  .tp-sheets > :nth-child(3n + 2) { margin-top: 0; }
}
@media (max-width: 860px) {
  .tp-wrap { width: calc(100% - 32px); }
  .tp-head, .tp-mt, .tp-split, .tp-split--wide, .tp-ct, .tp-ct--flip, .tp-pj, .tp-fq, .tp-book, .tp-personas, .tp-next-grid { grid-template-columns: minmax(0, 1fr); }
  .tp-head { margin-bottom: 32px; }
  .tp-mt { gap: 0; }
  .tp-stick { top: 76px; z-index: 2; padding-bottom: 12px; background: #fff; }
  .tp-contact { grid-template-columns: repeat(var(--n, 3), minmax(0, 1fr)); aspect-ratio: auto; }
  .tp-cell { padding: 10px; }
  .tp-cell--span { grid-column: auto; }
  .tp-cell-num { font-size: 28px; }
  .tp-step { min-height: 56svh; }
  .tp-plan { grid-template-columns: 1fr; grid-auto-rows: auto; }
  .tp-room { grid-column: 1 / -1; grid-row: auto; min-height: 150px; }
  .tp-pj-intro { position: static; }
  .tp-pj-track, .tp-pj-track--3 { grid-template-columns: minmax(0, 1fr); gap: 56px; }
  .tp-pj-track > *, .tp-pj-track--3 > * { margin-top: 0 !important; }
  .tp-page { padding: 28px 18px 36px 56px; }
  .tp-page + .tp-page { border-left: 0; border-top: 1px solid #000; }
  .tp-page .tp-frame { width: 100%; }
  .tp-paper { width: calc(100% - 20px); padding: 26px 20px 110px; }
  .tp-env { padding-bottom: 110px; }
  .tp-env-front { height: 176px; }
  .tp-slips, .tp-slips--2 { grid-template-columns: 1fr; gap: 30px; }
  .tp-slips > :nth-child(3n + 2) { margin-top: 0; }
  .tp-folder { padding: 40px 20px 36px; }
  .tp-fq details .tp-body { padding-right: 0; }
  .tp-dl > div, .tp-dl--narrow > div { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .tp-snag { padding: 26px 20px 32px; }
  .tp-chap { grid-template-columns: minmax(0, 1fr); }
}
`;

const settleEase: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

// Paper settling into place: drops a grid square from a small tilt and lands at its own tilt.
function Snap({ as = "div", tilt = 0, delay = 0, className, style, children, ...rest }: any) {
  const reduce = useReducedMotion();
  const Comp = (motion as any)[as];
  if (reduce) {
    return <Comp className={className} style={{ ...style, rotate: tilt }} {...rest}>{children}</Comp>;
  }
  return (
    <Comp
      className={className}
      style={style}
      initial={{ opacity: 0, y: -24, rotate: tilt + 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", bounce: 0.35, duration: 0.75, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

// Handwritten note, wiped in left to right.
function Note({ children, className = "", tilt = 0 }: any) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`tp-note ${className}`}
      style={{ rotate: tilt }}
      initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.33, 1, 0.67, 1] }}
    >
      {children}
    </motion.span>
  );
}

function Arrow() {
  return <svg viewBox="0 0 40 16" aria-hidden="true"><path d="M2 9c8-5 20-5 34-1M30 3l6 5-7 4" /></svg>;
}

function Rule({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`tp-rule ${className}`}
      style={{ originX: 0 }}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}

function Tick({ delay = 0 }: { delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="tp-box" aria-hidden="true">
      <svg viewBox="0 0 26 26" className="tp-tick">
        <motion.path d="M6 13.5l4.5 4.5L20 8" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay }} />
      </svg>
    </span>
  );
}

function Head({ title, note, intro, level = 2, className = "" }: any) {
  const H: any = level === 2 ? "h2" : "h3";
  return (
    <div className={`tp-head ${intro ? "" : "tp-head--solo"} ${className}`}>
      <div>
        <H className={level === 2 ? "tp-h2" : "tp-h2 tp-h2--sm"}>{title}</H>
        {note && <Note tilt={-2} className="tp-head-note">{note}</Note>}
      </div>
      {intro && <p className="tp-body tp-head-intro">{intro}</p>}
    </div>
  );
}

function Frame({ src, alt, caption, tilt = 0, taped = false, className = "", imgClassName = "tp-img" }: any) {
  return (
    <Snap as="figure" tilt={tilt} className={`tp-frame${taped ? " tp-taped" : ""} ${className}`}>
      <img src={src} alt={alt} className={imgClassName} loading="lazy" decoding="async" />
      {caption && <figcaption className="tp-small">{caption}</figcaption>}
    </Snap>
  );
}

function Door() {
  return (
    <svg className="tp-door" viewBox="0 0 46 46" aria-hidden="true">
      <path d="M1 45V1" />
      <path d="M1 1a44 44 0 0 1 44 44" />
    </svg>
  );
}

// A room of the floor plan: starts apart and slides together, snapping to 24px squares.
function Room({ col, row, dx = 0, dy = 0, door = false, className = "", children }: any) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`tp-room${door ? " tp-room--door" : ""} ${className}`}
      style={{ ["--col" as any]: col, ["--row" as any]: row }}
      initial={reduce ? false : { x: dx * 24, y: dy * 24, opacity: 0 }}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: settleEase }}
    >
      {door && <Door />}
      {children}
    </motion.div>
  );
}

function PaperButton({ href, children, external = false }: any) {
  return (
    <a href={href} className="tp-btn" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className="tp-btn__tile"><ArrowRight size={16} /></span>
      {children}
    </a>
  );
}

// Numbered price-style sheets: three tilted sheets with a big figure and a dashed rule.
const SHEET_TILTS = [-1.2, 0.8, -0.5];
function NumberedSheets({ items, two = false }: { items: any[]; two?: boolean }) {
  return (
    <ul className={`tp-sheets${two ? " tp-sheets--2" : ""}`}>
      {items.map((item: any, idx: number) => (
        <Snap as="li" key={idx} tilt={SHEET_TILTS[idx % 3]} delay={(idx % 3) * 0.08} className="tp-sheet tp-psheet">
          <span className="tp-big">{item.big ?? `0${idx + 1}`}</span>
          <h4 className="tp-h3">{item.title}</h4>
          {item.description && (
            <ul className="tp-dash tp-dash--plain"><li className="tp-body">{item.description}</li></ul>
          )}
        </Snap>
      ))}
    </ul>
  );
}

function Slips({ items }: { items: { label: string; title: string; description: string }[] }) {
  const tilts = [-1.6, 1.2, -0.6];
  return (
    <ul className={`tp-slips${items.length === 2 ? " tp-slips--2" : ""}`}>
      {items.map((item, idx) => (
        <Snap as="li" key={idx} tilt={tilts[idx % 3]} delay={(idx % 3) * 0.08} className="tp-sheet tp-slip">
          <Note>{item.label}</Note>
          <h4 className="tp-quote">{item.title}</h4>
          <p className="tp-body">{item.description}</p>
        </Snap>
      ))}
    </ul>
  );
}

function SnagList({ title, note, items }: { title: string; note?: string; items: string[] }) {
  return (
    <Snap tilt={-1} className="tp-sheet tp-snag">
      <h4 className="tp-h3" style={{ marginBottom: 8 }}>{title}</h4>
      {note && <p className="tp-note" style={{ marginBottom: 18 }}>{note}</p>}
      <ul className="tp-snag-list">
        {items.map((item, idx) => (
          <li key={idx} className="tp-snag-item">
            <Tick delay={0.15 + idx * 0.12} />
            <span className="tp-body">{item}</span>
          </li>
        ))}
      </ul>
    </Snap>
  );
}

// Stationery letter that rises out of its envelope.
function Letter({ title, questions, prefix }: { title: string; questions: string[]; prefix: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <div className="tp-letter-head">
        <h3 className="tp-h2">How might we…</h3>
        <Note tilt={-2}>{questions.length === 1 ? "The one question we wrote down" : `${questions.length} questions we wrote down`}</Note>
      </div>
      <div className="tp-env">
        <div className="tp-env-back" aria-hidden="true" />
        <motion.div
          className="tp-sheet tp-paper"
          initial={reduce ? false : { y: 120 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.1, ease: settleEase }}
        >
          <p className="tp-small tp-paper-to">Re: {title}</p>
          <ol className="tp-hmw">
            {questions.map((q, idx) => (
              <li key={idx}>
                <span className="tp-num">{idx + 1}</span>
                <p className="tp-hmw-q">{prefix ? `…${q}` : q}</p>
              </li>
            ))}
          </ol>
        </motion.div>
        <div className="tp-env-front" aria-hidden="true">
          <svg viewBox="0 0 780 212" preserveAspectRatio="none">
            <path d="M0 0L390 120L780 0" vectorEffect="non-scaling-stroke" />
            <path d="M0 212L300 104" vectorEffect="non-scaling-stroke" />
            <path d="M780 212L480 104" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="tp-stampbox" />
          <span className="tp-note tp-addr">{title}</span>
        </div>
      </div>
    </div>
  );
}

// Projects layout: sticky intro on the left, a staggered track of framed cards on the right.
function CardTrack({ title, intro, note, cards, media = "", cover = false }: any) {
  return (
    <div className="tp-pj">
      <div className="tp-pj-intro">
        <h3 className="tp-h2 tp-h2--sm">{title}</h3>
        {intro && <p className="tp-body">{intro}</p>}
        {note && <Note tilt={-2}>{note} <Arrow /></Note>}
      </div>
      <div className="tp-pj-track">
        {cards.map((card: any, idx: number) => (
          <Snap key={idx} className="tp-card" delay={(idx % 2) * 0.08}>
            <div className={`tp-card-media ${media}${cover ? " tp-card-media--cover" : ""}`}>
              {card.visual ?? <img src={card.image} alt={card.title} loading="lazy" decoding="async" />}
            </div>
            <div className="tp-cap">
              <Note>{card.label ?? `0${idx + 1}`}</Note>
              <h4 className="tp-h3">{card.title}</h4>
              {card.description && <p className="tp-body">{card.description}</p>}
            </div>
          </Snap>
        ))}
      </div>
    </div>
  );
}

// Design Process Map: the template's method section. A sticky contact sheet of phases
// beside the steps; the phase being read lights up in black.
function ProcessMethod({ phases }: { phases: any[] }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [phases]);

  const cols = phases.length === 1 ? 1 : 2;
  const spanLast = cols === 2 && phases.length % 2 === 1;

  return (
    <div className="tp-mt">
      <div className="tp-stick">
        <div className="tp-sheet tp-contact" style={{ ["--cols" as any]: cols, ["--n" as any]: phases.length }}>
          {phases.map((phase: any, idx: number) => (
            <button
              type="button"
              key={idx}
              aria-label={`Go to phase ${idx + 1}: ${phase.phase}`}
              className={`tp-cell${idx === active ? " is-active" : ""}${spanLast && idx === phases.length - 1 ? " tp-cell--span" : ""}`}
              onClick={() => stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" })}
            >
              <span className="tp-cell-num">0{idx + 1}</span>
              <span className="tp-small">{phase.phase}</span>
            </button>
          ))}
        </div>
        <Note tilt={-2}>Phase {active + 1} of {phases.length}</Note>
      </div>
      <ol className="tp-steps">
        {phases.map((phase: any, idx: number) => {
          const items = phase.items || phase.steps?.map((step: string) => ({ title: step, description: "" })) || [];
          return (
            <li key={idx} data-index={idx} ref={(el) => { stepRefs.current[idx] = el; }} className={`tp-step${idx === active ? " is-active" : ""}`}>
              <span className="tp-num">{idx + 1}</span>
              <h3 className="tp-h2 tp-h2--sm">{phase.phase}</h3>
              <ul className="tp-dash">
                {items.map((item: any, itemIdx: number) => (
                  <li key={itemIdx}>
                    <span className="tp-body" style={{ fontWeight: 600 }}>{item.title}</span>
                    {item.description && <span className="tp-small" style={{ display: "block", textIndent: 0, marginTop: 4 }}>{item.description}</span>}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ScrollyTelling wrapper: the chapters of the case study, with a floating paper strip as the index
function ScrollyTelling({ project }: { project: any }) {
  const sections = [];

  // 4. Research & Empathy
  if (project.audiences || project.targetUsers || project.targetUsers2 || project.researchObjectives || project.researchInsights || project.userInsightsCards || project.keyFindings) {
    sections.push({
      id: "research",
      title: "Research & Empathy",
      desc: "Target Users, Personas, Insights, Research Objectives",
      content: (
        <div className="tp-stack">
          {project.audiences && (
            <div>
              <Head level={3} title="Who it is for" note="Two audiences" />
              <Slips items={project.audiences.map((aud: any, idx: number) => ({ label: `Audience 0${idx + 1}`, title: aud.title, description: aud.description }))} />
            </div>
          )}

          {project.targetUsers && (
            <div>
              <Head level={3} title="Target Users" intro={project.targetUsers.description} />
              <div className={`tp-personas${project.targetUsers.personas.length === 1 ? " tp-personas--1" : ""}`}>
                {project.targetUsers.personas.map((persona: any, idx: number) => {
                  const descriptionParts = persona.description.split('\n').map((part: string) => part.trim());
                  const hasStructuredDetails = descriptionParts.some((part: string) => part.includes(':'));
                  const personaMetrics = project.id === 'museon' && persona.title.toLowerCase().includes('alex')
                    ? [ { label: 'Planning', value: 95 }, { label: 'Team coordination', value: 90 }, { label: 'Task management', value: 85 } ]
                    : project.id === 'museon'
                    ? [ { label: 'Task clarity', value: 95 }, { label: 'Accessibility', value: 85 }, { label: 'Guided workflow', value: 80 } ]
                    : project.id === 'art-beyond-dimension'
                    ? [ { label: 'Interactivity', value: 95 }, { label: 'Visual discovery', value: 90 }, { label: 'Ease of use', value: 85 } ]
                    : project.id === 'films-foundation' && persona.title.toLowerCase().includes('creator')
                    ? [ { label: 'Archive access', value: 95 }, { label: 'Searchability', value: 90 }, { label: 'Creative inspiration', value: 85 } ]
                    : [ { label: 'Easy booking', value: 95 }, { label: 'Event discovery', value: 85 }, { label: 'Mobile clarity', value: 80 } ];

                  const personaTags = project.id === 'museon' && persona.title.toLowerCase().includes('alex')
                    ? ['Museum staff', 'Planning', 'Collaboration', 'Office workflow']
                    : project.id === 'museon'
                    ? ['Intern', 'On-site support', 'Clear tasks', 'Learning']
                    : project.id === 'art-beyond-dimension'
                    ? ['Young adult', 'Visual discovery', 'Social sharing', 'Interactive learning']
                    : project.id === 'films-foundation' && persona.title.toLowerCase().includes('creator')
                    ? ['Creative research', 'Archive access', 'Film references', 'Inspiration']
                    : ['Cultural visitor', 'Events', 'Ticket booking', 'Mobile use'];

                  return (
                    <div key={idx} className="tp-persona" style={{ marginTop: idx % 2 === 1 ? 48 : 0 }}>
                      <Frame src={persona.image} alt={persona.title} tilt={idx % 2 ? 1.6 : -2} taped imgClassName="" />
                      <Snap className="tp-sheet tp-persona-sheet" tilt={idx % 2 ? -0.5 : 0.6} delay={0.08}>
                        <Note>Persona 0{idx + 1}</Note>
                        <h4 className="tp-h3">{persona.title}</h4>
                        {!hasStructuredDetails && <p className="tp-body">{persona.description}</p>}
                        <div className="tp-chips">
                          {personaTags.map((tag: string, tagIdx: number) => <span key={tagIdx} className="tp-chip">{tag}</span>)}
                        </div>
                        {hasStructuredDetails && (
                          <dl className="tp-dl tp-dl--narrow">
                            {descriptionParts.map((part: string, partIdx: number) => {
                              const [label, ...rest] = part.split(':');
                              return (
                                <div key={partIdx}>
                                  <dt className="tp-small">{label}</dt>
                                  <dd className="tp-small">{rest.join(':').trim()}</dd>
                                </div>
                              );
                            })}
                          </dl>
                        )}
                        <div className="tp-bars">
                          <Note>Key needs</Note>
                          {personaMetrics.map((item: any, metricIdx: number) => (
                            <div key={metricIdx}>
                              <div className="tp-bar-label"><span>{item.label}</span><span>{item.value}%</span></div>
                              <div className="tp-bar"><span style={{ width: `${item.value}%` }} /></div>
                            </div>
                          ))}
                        </div>
                      </Snap>
                    </div>
                  );
                })}
              </div>
              {project.targetUsers.conclusion && <p className="tp-body tp-foot">{project.targetUsers.conclusion}</p>}
            </div>
          )}

          {project.targetUsers2 && (
            <div>
              <Head level={3} title="Detailed Persona" note={`${project.targetUsers2.persona.name}'s notebook`} />
              <Snap className="tp-book" tilt={0}>
                <div className="tp-page">
                  <span className="tp-note tp-margin">{project.targetUsers2.persona.role}</span>
                  <Frame src={project.targetUsers2.persona.image} alt={project.targetUsers2.persona.name} tilt={-2.4} taped />
                  <div className="tp-entry">
                    <h4 className="tp-h2 tp-h2--sm" style={{ fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: "64px" }}>{project.targetUsers2.persona.name}</h4>
                    <p className="tp-body">{project.targetUsers2.persona.archetype} • {project.targetUsers2.persona.age}</p>
                    <p className="tp-body">{project.targetUsers2.persona.bio}</p>
                    <Rule />
                  </div>
                  <div className="tp-entry" style={{ marginTop: 32 }}>
                    <h4>Goals</h4>
                    <ul className="tp-dash" style={{ borderTop: 0, paddingTop: 0 }}>
                      {project.targetUsers2.persona.goals?.map((p: string, i: number) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                  <div className="tp-entry" style={{ marginTop: 32 }}>
                    <h4>Pain Points</h4>
                    <ul className="tp-dash tp-dash--minus" style={{ borderTop: 0, paddingTop: 0 }}>
                      {project.targetUsers2.persona.painPoints?.map((p: string, i: number) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="tp-page">
                  <span className="tp-note tp-margin">Empathy map</span>
                  <ul className="tp-entries">
                    {[
                      ["Say", `"${project.targetUsers2.persona.empathyMap.say}"`],
                      ["Think", project.targetUsers2.persona.empathyMap.think],
                      ["Does", project.targetUsers2.persona.empathyMap.does],
                      ["Feel", project.targetUsers2.persona.empathyMap.feel],
                    ].map(([label, text], i) => (
                      <li key={i} className="tp-entry">
                        <h4>{label}</h4>
                        <p className="tp-body">{text}</p>
                        {i % 2 === 0 && <Rule />}
                      </li>
                    ))}
                  </ul>
                  <div className="tp-entry" style={{ marginTop: 32 }}>
                    <h4>Personality</h4>
                    {project.targetUsers2.persona.personality.map((trait: any, i: number) => (
                      <div key={i} className="tp-trait">
                        <div className="tp-trait-ends"><span>{trait.left}</span><span>{trait.right}</span></div>
                        <div className="tp-trait-track"><span style={{ left: `${trait.value}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              </Snap>
            </div>
          )}

          {project.researchObjectives && (
            <div className="tp-split">
              <div>
                <h3 className="tp-h2 tp-h2--sm" style={{ marginBottom: 20 }}>Research Objectives</h3>
                <p className="tp-body">Through user interviews and surveys, I wanted to:</p>
              </div>
              {Array.isArray(project.researchObjectives) ? (
                <SnagList title="Objectives" note="Ticked off in research" items={project.researchObjectives} />
              ) : (
                <Snap tilt={-1} className="tp-sheet tp-snag"><div className="tp-body" style={{ whiteSpace: "pre-line" }}>{project.researchObjectives}</div></Snap>
              )}
            </div>
          )}

          {project.researchInsights && (
            <Slips items={project.researchInsights.map((insight: any, idx: number) => ({ label: `Insight 0${idx + 1}`, title: insight.title, description: insight.description }))} />
          )}

          {(project.userInsights || project.userInsightsCards) && (
            <div>
              <Head level={3} title="User Insights" note="Research signal" />
              {project.userInsights && (project.userInsights.benefitsImage || project.userInsights.insightsImage) && (
                <div className="tp-split tp-split--top" style={{ marginBottom: 72 }}>
                  {project.userInsights.benefitsImage && <Frame src={project.userInsights.benefitsImage} alt="User Benefits" caption="User perceived benefits" tilt={-1.5} taped />}
                  {project.userInsights.insightsImage && <Frame src={project.userInsights.insightsImage} alt="User Insights" caption="User priorities" tilt={1.2} taped />}
                </div>
              )}
              {project.userInsightsCards && project.userInsightsCards.length > 0 && (
                <Slips items={project.userInsightsCards.map((card: any, idx: number) => ({ label: `Insight 0${idx + 1}`, title: card.title, description: card.description }))} />
              )}
            </div>
          )}

          {project.keyFindings && (
            <div>
              <Head level={3} title="Key Findings" />
              <NumberedSheets items={project.keyFindings.map((f: any) => ({ big: f.stat, title: f.label, description: f.description }))} />
            </div>
          )}
        </div>
      )
    });
  }

  // 5. Ideation & Definition
  if (project.howMightWe || project.howMightWe2 || project.pillars || project.pillars2 || project.ideation || project.solution) {
    sections.push({
      id: "ideation",
      title: "Ideation & Definition",
      desc: "How Might We, Pillars, Ideation, Solution",
      content: (
        <div className="tp-stack">
          {project.howMightWe && <Letter title={project.title} questions={project.howMightWe} prefix />}
          {project.howMightWe2 && <Letter title={project.title} questions={[project.howMightWe2[0]]} prefix={false} />}

          {project.pillars2 && project.pillars2.length > 0 && (
            <CardTrack title="Design Pillars" note="Three ideas carry the redesign" media="tp-card-media--wide"
              cards={project.pillars2.map((p: any, idx: number) => ({ ...p, label: `Pillar 0${idx + 1}` }))} />
          )}

          {project.pillars && (
            <CardTrack title="Scenarios" note="How a visit unfolds" media="tp-card-media--wide"
              cards={project.pillars.map((p: any, idx: number) => ({ ...p, label: `Scenario 0${idx + 1}` }))} />
          )}

          {project.ideation && (
            <div>
              <Head level={3} title="Ideation" intro={project.ideation.question} />
              <Frame src={project.ideation.heroFlow} alt="Hero Flow" caption={project.ideation.heroFlowCaption} tilt={-0.8} taped />
              <div style={{ marginTop: "clamp(72px, 11svh, 120px)" }}>
                <Head level={3} title="Laying the Foundation" note="Initial wireframe iterations" />
                <div className="tp-pj-track tp-pj-track--3">
                  {project.ideation.wireframes.map((wire: any, idx: number) => {
                    const [label, rest] = wire.caption.includes(':') ? wire.caption.split(':') : [wire.caption, ""];
                    return (
                      <Snap key={idx} className="tp-card" tilt={[-1.4, 1, -0.6][idx % 3]} delay={(idx % 3) * 0.08}>
                        <div className="tp-card-media tp-card-media--tall tp-taped" style={{ overflow: "visible" }}>
                          <img src={wire.image} alt={wire.caption} loading="lazy" decoding="async" />
                        </div>
                        <div className="tp-cap">
                          <h4 className="tp-h3">{label}</h4>
                          {rest && <p className="tp-body">{rest.trim()}</p>}
                        </div>
                      </Snap>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {project.solution && (
            <div className="tp-split">
              <div>
                <h3 className="tp-h2 tp-h2--sm">The Solution</h3>
                <Note tilt={-2} className="tp-head-note">One AI layer across every tool <Arrow /></Note>
              </div>
              <Snap tilt={-1} className="tp-sheet tp-snag"><p className="tp-body">{project.solution}</p></Snap>
            </div>
          )}
        </div>
      )
    });
  }

  // 6. Design & Architecture
  if (project.branding || project.branding2 || project.designSystem || project.keyFunctions || project.cisoInterface || project.conversationalAgent) {
    sections.push({
      id: "design",
      title: "Design & Architecture",
      desc: "Branding, Design System, Key Functions, Interfaces",
      content: (
        <div className="tp-stack">
          {project.branding && (
            <div>
              <Head level={3} title="Building the Brand" note="The brand, room by room" />
              <div className="tp-plan">
                <Room col="1 / 6" row="1 / 3" dx={-3} dy={-1} door>
                  <Note>Design system</Note>
                  <p className="tp-body">{project.branding.description}</p>
                </Room>
                {project.branding.shapes && (
                  <Room col="6 / 13" row="1 / 2" dx={3} dy={-1}>
                    <Note>Palette</Note>
                    <div className="tp-swatches">
                      {project.branding.shapes.map((shape: any, idx: number) => (
                        <div key={idx} className="tp-swatch">
                          <span style={{ backgroundColor: shape.color ?? '#000' }} />
                          <span className="tp-small">{shape.color}</span>
                        </div>
                      ))}
                    </div>
                  </Room>
                )}
                {(project.branding.logoDescription || project.branding.logoImage) && (
                  <Room col="6 / 13" row="2 / 3" dx={2} dy={1} door>
                    <h4 className="tp-h3">Logo Design</h4>
                    <div className="tp-split" style={{ gap: 24 }}>
                      <p className="tp-body">{project.branding.logoDescription}</p>
                      <img src={project.branding.logoImage} alt="Logo" className="tp-img" style={{ maxHeight: 180 }} loading="lazy" decoding="async" />
                    </div>
                  </Room>
                )}
                {project.branding.featuresImage && (
                  <Room col="1 / 13" row="3 / 4" dy={2}>
                    <Note>Components</Note>
                    <img src={project.branding.featuresImage} alt="Feature" className="tp-img" loading="lazy" decoding="async" />
                  </Room>
                )}
              </div>
            </div>
          )}

          {project.branding2 && (
            <div>
              <Head level={3} title={project.branding2.title} note={project.branding2.sectionLabel} intro={project.branding2.intro} />
              <div className="tp-plan">
                <Room col="1 / 5" row="1 / 2" dx={-2} dy={-1} door>
                  <h4 className="tp-h3">{project.branding2.rebranding.title}</h4>
                  <p className="tp-body">{project.branding2.rebranding.description}</p>
                </Room>
                <Room col="1 / 5" row="2 / 4" dx={-3} dy={1}>
                  <h4 className="tp-h3">{project.branding2.iconSet.title}</h4>
                  <p className="tp-body">{project.branding2.iconSet.description}</p>
                  {project.branding2.iconSet.image && <img src={project.branding2.iconSet.image} alt="Icon set" className="tp-img" style={{ maxHeight: 200 }} loading="lazy" decoding="async" />}
                </Room>
                <Room col="5 / 9" row="1 / 4" dy={-2}>
                  <h4 className="tp-h3">Typography</h4>
                  {project.branding2.typography.map((type: any, idx: number) => (
                    <div key={idx} style={{ paddingTop: 14, borderTop: "1px dashed #000" }}>
                      <p className="tp-h3" style={{ fontWeight: 600 }}>{type.name}</p>
                      <Note>{type.role}</Note>
                      <p className="tp-small" style={{ margin: "10px 0", overflowWrap: "anywhere" }}>{type.sample}</p>
                      <p className="tp-small">{type.description}</p>
                    </div>
                  ))}
                </Room>
                <Room col="9 / 13" row="1 / 3" dx={3} dy={-1} door>
                  <h4 className="tp-h3">{project.branding2.colorPalette.title}</h4>
                  <p className="tp-body">{project.branding2.colorPalette.description}</p>
                  <div className="tp-swatches">
                    {project.branding2.colorPalette.colors.map((color: string, idx: number) => (
                      <div key={idx} className="tp-swatch" style={{ width: 64 }}>
                        <span style={{ backgroundColor: color }} />
                        <span className="tp-small">{color}</span>
                      </div>
                    ))}
                  </div>
                </Room>
                <Room col="9 / 13" row="3 / 4" dx={2} dy={2}>
                  <h4 className="tp-h3">{project.branding2.logo.title}</h4>
                  <p className="tp-body">{project.branding2.logo.description}</p>
                  <img src={project.branding2.logo.image} alt="Films Foundation Logo" className="tp-img" style={{ maxHeight: 140 }} loading="lazy" decoding="async" />
                </Room>
              </div>
            </div>
          )}

          {project.designSystem && (
            <div>
              <Head level={3} title={`Built with ${project.designSystem.method}`} note="Design system" intro={project.designSystem.description} />
              {project.designSystem?.tokens && <Frame src={project.designSystem.tokens.atomsImage} alt="Atoms" tilt={-0.8} taped />}
            </div>
          )}

          {project.keyFunctions && (
            <CardTrack
              title="Key Functions"
              intro={project.keyFunctions.description}
              note="What it does"
              media={project.id === 'museon' || project.id === 'soc' ? "tp-card-media--tall" : "tp-card-media--wide"}
              cover={project.id === 'soc'}
              cards={project.keyFunctions.functions.map((func: any, idx: number) => ({
                ...func,
                label: `Function 0${idx + 1}`,
                visual: func.visual === 'chip' ? <div style={{ width: "100%", height: "100%", padding: 24 }}><CentralizedChip /></div> : undefined,
              }))}
            />
          )}

          {project.cisoInterface && (
            <div className="tp-ct">
              <div>
                <Note tilt={-2}>{project.cisoInterface.label}</Note>
                <h3 className="tp-h2 tp-h2--sm" style={{ margin: "14px 0 18px" }}>{project.cisoInterface.title}</h3>
                <p className="tp-body">{project.cisoInterface.description}</p>
                <dl className="tp-dl" style={{ marginTop: 28 }}>
                  {project.cisoInterface.features.map((f: any, idx: number) => (
                    <div key={idx}>
                      <dt className="tp-body">{f.title}</dt>
                      <dd className="tp-body">{f.description}</dd>
                    </div>
                  ))}
                </dl>
                {project.cisoInterface.note && <p className="tp-small" style={{ marginTop: 16 }}>{project.cisoInterface.note}</p>}
              </div>
              <div className="tp-photo">
                <Frame src={project.cisoInterface.image} alt="CISO interface" tilt={1.2} />
                <span className="tp-note tp-photo-tag" style={{ transform: "rotate(-2deg)" }}>CISO view</span>
              </div>
            </div>
          )}

          {project.conversationalAgent && (
            <div>
              <Head level={3} title={project.conversationalAgent.title} note={project.conversationalAgent.label} intro={project.conversationalAgent.description} />
              <div className="tp-plan">
                <Room col="1 / 8" row="1 / 5" dx={-3}>
                  <Note>The workspace</Note>
                  <img src={project.conversationalAgent.image} alt="Persistent workspace" className="tp-img" loading="lazy" decoding="async" />
                </Room>
                {project.conversationalAgent.features.map((f: any, idx: number) => (
                  <Room key={idx} col="8 / 13" row={`${idx + 1} / ${idx + 2}`} dx={3} dy={idx - 1.5} door={idx === 0}>
                    <Note>0{idx + 1}</Note>
                    <h4 className="tp-h3">{f.title}</h4>
                    <p className="tp-small">{f.description}</p>
                  </Room>
                ))}
              </div>
            </div>
          )}
        </div>
      )
    });
  }

  // 7. Prototyping & Testing
  if (project.testing || project.testingObjectives || project.userTesting || project.usabilityResults || project.iterations) {
    sections.push({
      id: "testing",
      title: "Prototyping & Testing",
      desc: "Prototypes, Testing Objectives, Usability Results",
      content: (
        <div className="tp-stack">
          {project.testing && <Head level={3} title={project.testing.title} intro={project.testing.description} />}

          {project.testingObjectives && (
            <div>
              <Head level={3} title="Testing Objectives" note="What we set out to learn" />
              <NumberedSheets items={project.testingObjectives} />
            </div>
          )}

          {project.userTesting && (
            <div className="tp-split">
              <div>
                <h3 className="tp-h2 tp-h2--sm" style={{ marginBottom: 20 }}>{project.userTesting.title || "User Testing"}</h3>
                <p className="tp-body">{project.userTesting.description}</p>
              </div>
              <div style={{ display: "grid", gap: 48 }}>
                {project.userTesting.images.map((img: string, idx: number) => (
                  <Frame key={idx} src={img} alt={`User Testing ${idx + 1}`} tilt={idx % 2 ? 1.8 : -2.4} taped />
                ))}
              </div>
            </div>
          )}

          {project.usabilityResults && (
            <Snap tilt={-1.2} className="tp-sheet tp-slip" style={{ maxWidth: 860, marginLeft: "auto", marginRight: "auto" }}>
              <Note>{project.usabilityResults.title}</Note>
              <blockquote><p className="tp-quote" style={{ fontSize: "clamp(21px, 2.2vw, 28px)" }}>"{project.usabilityResults.description}"</p></blockquote>
            </Snap>
          )}

          {project.iterations && (
            <div>
              <Head level={3} title={project.iterations.title} intro={project.iterations.description} />
              <Snap className="tp-book">
                {project.iterations.items.map((item: any, idx: number) => (
                  <div key={idx} className="tp-page">
                    <span className="tp-note tp-margin">Iteration 0{idx + 1}</span>
                    <Frame src={item.image || "/placeholder-image.png"} alt={item.title} tilt={idx % 2 ? 1.8 : -2.4} taped />
                    <div className="tp-entry">
                      <h4>{item.title}</h4>
                      <p className="tp-body">{item.description}</p>
                      <Rule />
                    </div>
                  </div>
                ))}
              </Snap>
            </div>
          )}
        </div>
      )
    });
  }

  // 8. Outcomes & Delivery
  if (project.finalPrototype || project.conversionRate || project.niceToHaves || project.responsibilities || project.takeaways) {
    sections.push({
      id: "outcomes",
      title: "Outcomes & Delivery",
      desc: "Final Prototype, Conversion Rate, Nice to Haves, Takeaways",
      content: (
        <div className="tp-stack">
          {project.conversionRate && (
            <div>
              <Head level={3} title={project.conversionRate.title} intro={project.conversionRate.description} />
              <NumberedSheets items={project.conversionRate.metrics.map((m: any) => ({ big: m.value, title: m.label }))} />
            </div>
          )}

          {project.niceToHaves && (
            <Snap tilt={0} className="tp-folder">
              <span className="tp-tab">Nice to haves</span>
              <div className="tp-fq">
                <div>
                  <h3 className="tp-h2 tp-h2--sm" style={{ marginBottom: 18 }}>{project.niceToHaves.title}</h3>
                  <p className="tp-body">{project.niceToHaves.description}</p>
                </div>
                <div>
                  {project.niceToHaves.items.map((item: any, idx: number) => (
                    <details key={idx}>
                      <summary>
                        <span className="tp-h3" style={{ fontSize: 20 }}>{item.title}</span>
                        <span className="tp-icon" aria-hidden="true"><Plus size={20} /></span>
                      </summary>
                      <p className="tp-body">{item.description}</p>
                    </details>
                  ))}
                </div>
              </div>
            </Snap>
          )}

          {project.responsibilities && (
            <div>
              <Head level={3} title="Key Responsibilities & Focus Areas" note={`${project.responsibilities.length} parts of the job`} />
              <div style={{ display: "grid", gap: "clamp(72px, 11svh, 120px)" }}>
                {project.responsibilities.map((item: any, index: number) => (
                  <div key={index} className="tp-split">
                    <div style={{ order: index % 2 === 0 ? 0 : 1 }}>
                      <span className="tp-num" style={{ marginBottom: 18 }}>{index + 1}</span>
                      <h4 className="tp-h2 tp-h2--sm" style={{ marginBottom: 16 }}>{item.title}</h4>
                      <p className="tp-body">{item.desc}</p>
                    </div>
                    <Frame src={item.image} alt={item.title} tilt={index % 2 ? 1.8 : -2} taped />
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.takeaways && (
            <div className="tp-split">
              <div>
                <h3 className="tp-h2 tp-h2--sm">Takeaways</h3>
                <Note tilt={-2} className="tp-head-note">What I carry forward <Arrow /></Note>
              </div>
              <Snap tilt={-1} className="tp-sheet tp-snag">
                <p className="tp-body" style={{ whiteSpace: "pre-line" }}>{project.takeaways}</p>
              </Snap>
            </div>
          )}

          {project.finalPrototype && (
            <div className="tp-ct">
              <div>
                <h3 className="tp-h2 tp-h2--sm" style={{ marginBottom: 18 }}>Final Prototype</h3>
                <p className="tp-body" style={{ marginBottom: 28 }}>The finished, clickable version in Figma.</p>
                <PaperButton href={project.finalPrototype.link} external>View Final Version</PaperButton>
              </div>
              {project.bannerImage && (
                <div className="tp-photo">
                  <Frame src={project.bannerImage} alt="Final Prototype Showcase" tilt={1.2} />
                  <span className="tp-note tp-photo-tag" style={{ transform: "rotate(-2deg)" }}>Final interface</span>
                </div>
              )}
            </div>
          )}
        </div>
      )
    });
  }

  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");
  // The strip belongs to this wrapper only: it hides once the wrapper has scrolled past the viewport bottom
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [barVisible, setBarVisible] = useState(true);

  // A string key, so the listener only re-attaches when the section list really changes
  const sectionIdsKey = sections.map(s => s.id).join(",");

  useEffect(() => {
    const ids = sectionIdsKey ? sectionIdsKey.split(",") : [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = window.innerHeight * 0.5;
      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= readingLine) current = id;
      }
      setActiveSection(current);
      const wrapper = wrapperRef.current;
      if (wrapper) setBarVisible(wrapper.getBoundingClientRect().bottom > window.innerHeight);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sectionIdsKey]);

  if (!sections.length) return null;

  return (
    <div ref={wrapperRef} className="tp relative w-full bg-white border-t border-black">
      {/* Floating paper strip: the chapter index */}
      <div className={`sticky top-0 h-[100dvh] -mb-[100dvh] w-full pointer-events-none flex flex-col justify-end z-50 transition-opacity duration-200 ${barVisible ? "opacity-100" : "opacity-0"}`}>
        <nav className="tp-sheet tp-strip" aria-label="Case study chapters">
          <span className="tp-mark" aria-hidden="true"><span /><span /><span /><span /></span>
          <ul className="tp-strip-links">
            {sections.map((s, idx) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={activeSection === s.id ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(s.id);
                    if (!el) return;
                    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88), behavior: "smooth" });
                  }}
                >
                  0{idx + 1} {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Chapters */}
      <div className="relative z-10 bg-white">
        {sections.map((s, idx) => (
          <section id={s.id} key={s.id} className="tp-sec" aria-labelledby={`${s.id}-title`}>
            <div className="tp-wrap">
              <div className="tp-chap">
                <span className="tp-num">{idx + 1}</span>
                <div>
                  <h2 id={`${s.id}-title`} className="tp-h2">{s.title}</h2>
                  <Note tilt={-1.5} className="tp-head-note">{s.desc}</Note>
                </div>
              </div>
              {s.content}
            </div>
          </section>
        ))}
        {/* Clearance so the last chapter can scroll clear of the strip */}
        <div aria-hidden="true" className="h-[120px]" />
      </div>
    </div>
  );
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
      <style>{tpCss}</style>

      {/* overflow-x-clip (not overflow-hidden) keeps the sticky strip and sticky columns working while scrolling */}
      <main className="w-full overflow-x-clip bg-white">

        {/* ========================================================= */}
        {/* 1. OVERVIEW & CONTEXT (unchanged) */}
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
            <div className="lg:col-span-4 flex flex-col gap-8">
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

            <div className="lg:col-span-8 flex flex-col gap-6">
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
        {/* WHAT I DID: three price-style sheets */}
        {/* ========================================================= */}
        {(project.video || project.contribution || project.disclosure) && (
          <section className="tp tp-sec">
            <div className="tp-wrap">
              {project.video && (
                <div style={{ marginBottom: "clamp(72px, 11svh, 120px)" }}>
                  {/\.gif(\?|$)/i.test(project.video) ? (
                    <Frame src={project.video} alt={`${project.title} walkthrough`} tilt={-0.8} taped />
                  ) : (
                    <Snap tilt={-0.8} className="tp-frame tp-taped">
                      <video src={project.video} controls playsInline preload="metadata" style={{ display: "block", width: "100%" }} />
                    </Snap>
                  )}
                </div>
              )}
              {project.contribution && (
                <>
                  <Head title="What I Did" note="My part of the work" />
                  <NumberedSheets items={project.contribution} />
                </>
              )}
              {project.disclosure && (
                <p className="tp-small tp-foot" style={{ paddingLeft: 16, borderLeft: "2px solid #000" }}>
                  <span style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em" }}>Confidentiality. </span>
                  {project.disclosure}
                </p>
              )}
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 3. PROBLEM SPACE: snag-list split, benchmarking as price sheets */}
        {/* ========================================================= */}
        {(project.problem || project.problem2 || project.benchmarking) && (
          <section className="tp tp-sec">
            <div className="tp-wrap tp-stack">
              {project.problem && (
                <div className="tp-split tp-split--wide">
                  <div>
                    <h2 className="tp-h2" style={{ marginBottom: 24 }}>The Problem</h2>
                    <div className="tp-body" style={{ whiteSpace: "pre-line" }}>{project.problem}</div>
                  </div>
                  {project.id === 'soc' ? (
                    <div style={{ paddingTop: 128, paddingBottom: 16 }}>
                      <ProblemFolder tools={["Endpoint protection", "Threat intelligence feeds", "Security information system", "Ticketing"]} />
                    </div>
                  ) : (
                    <Frame src={project.problemImage || "/placeholder-phone-mockup.png"} alt="The Problem Illustration" tilt={1.2} taped />
                  )}
                </div>
              )}
              {project.problem2 && (
                <div className="tp-split tp-split--wide">
                  <div>
                    <h3 className="tp-h2 tp-h2--sm" style={{ marginBottom: 18 }}>One Stakeholder, Not Enough</h3>
                    <div className="tp-body" style={{ whiteSpace: "pre-line" }}>{project.problem2}</div>
                  </div>
                  <Snap tilt={-1}><StakeholderTerminal /></Snap>
                </div>
              )}
              {project.benchmarking && (
                <div>
                  <Head level={3} title={project.benchmarking.title} note={project.benchmarking.subtitle} intro={project.benchmarking.description} />
                  <ul className="tp-sheets">
                    {project.benchmarking.competitors.map((c: any, idx: number) => (
                      <Snap as="li" key={idx} tilt={SHEET_TILTS[idx % 3]} delay={(idx % 3) * 0.08} className="tp-sheet tp-psheet">
                        <span className="tp-big">{c.name}</span>
                        <div>
                          <Note>Strengths</Note>
                          <ul className="tp-dash" style={{ marginTop: 8 }}>
                            {c.strengths.map((s: string, i: number) => <li key={i} className="tp-small">{s}</li>)}
                          </ul>
                        </div>
                        <div>
                          <Note>Weaknesses</Note>
                          <ul className="tp-dash tp-dash--minus" style={{ marginTop: 8 }}>
                            {c.weaknesses.map((w: string, i: number) => <li key={i} className="tp-small">{w}</li>)}
                          </ul>
                        </div>
                      </Snap>
                    ))}
                  </ul>
                  {project.benchmarking.findings && (
                    <div style={{ maxWidth: 720, marginTop: "clamp(64px, 10svh, 100px)" }}>
                      <SnagList title="Findings" note="Carried into the redesign" items={project.benchmarking.findings} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 2. PROCESS MAP: sticky contact sheet beside the steps */}
        {/* ========================================================= */}
        {project.processMap && (
          <section className="tp tp-sec">
            <div className="tp-wrap">
              <Head title="Design Process Map" note="Process" intro="A structured overview of the research, definition, and design phases that shaped the project." />
              <ProcessMethod phases={project.processMap} />
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* SCROLLY TELLING WRAPPER FOR SECTIONS 4-8 */}
        {/* ========================================================= */}
        <ScrollyTelling project={project} />

        {/* Next Project: footer-style wordmark */}
        {project.nextProject && (
          <section className="tp tp-next">
            <div className="tp-wrap tp-next-grid">
              <div>
                <Note tilt={-2}>Next project <Arrow /></Note>
                <Link to={project.nextProject.link} className="tp-next-word">{project.nextProject.title}</Link>
                <Link to={project.nextProject.link} className="tp-btn">
                  <span className="tp-btn__tile"><ArrowRight size={16} /></span>
                  Open case study
                </Link>
              </div>
              {project.nextProject.image && (
                <Frame src={project.nextProject.image} alt="Next Project" tilt={2} taped imgClassName="tp-img" />
              )}
            </div>
          </section>
        )}

      </main>
      <Footer />
    </div>
  );
}
