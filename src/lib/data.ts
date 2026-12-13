import type { StaticImageData } from "next/image";
import senseimageDroneImg from "@/assets/projects/senseimage-drone.webp";
import lourtexImg from "@/assets/projects/lourtex.webp";
import projectHulkImg from "@/assets/projects/project-hulk.webp";
import architectureFirmImg from "@/assets/projects/architecture-firm.webp";
import thrillMillImg from "@/assets/projects/thrill-mill.webp";
import mgmHospitalImg from "@/assets/projects/mgm-hospital.webp";
import faizuraTradingImg from "@/assets/projects/faizura-trading.webp";
import bemapTravelImg from "@/assets/projects/bemap-travel.webp";
import goldenBricksImg from "@/assets/projects/golden-bricks.webp";
import doctorAppointmentBookingImg from "@/assets/projects/doctor-appointment-booking.webp";
import btechTutorImg from "@/assets/projects/btech-tutor.webp";
import brunelSteelImg from "@/assets/projects/brunel-steel.webp";
import schoolManagementApplicationImg from "@/assets/projects/school-management-application.webp";
import khushalJewellersImg from "@/assets/projects/khushal-jewellers.webp";
import saravanaTransportBillingImg from "@/assets/projects/saravana-transport-billing.webp";
import jobzindaImg from "@/assets/projects/jobzinda.webp";
import zindalearnImg from "@/assets/projects/zindalearn.webp";
import techvestAiImg from "@/assets/projects/techvest-ai.webp";
import ragApplicationImg from "@/assets/projects/rag-application.webp";
import chatifyRealTimeChatImg from "@/assets/projects/chatify-real-time-chat.webp";
import tunehiveMusicStreamingImg from "@/assets/projects/tunehive-music-streaming.webp";
import fullstackEcommerceImg from "@/assets/projects/fullstack-ecommerce.webp";
import sevenVowStoriesImg from "@/assets/projects/seven-vow-stories.webp";
import kuwaitSouvenirsImg from "@/assets/projects/kuwait-souvenirs.webp";
import mizajImg from "@/assets/projects/mizaj.webp";

export type Project = {
    slug: string;
    category: string;
    title: string;
    description: string;
    tags: string[];
    tech: string[];
    liveUrl?: string;
    githubUrl?: string;
    gradient: string;
    image: StaticImageData;
};

export const portfolioData = {
    name: "Ahmed Thousif",
    initials: "AT",
    title: "Full Stack Developer",
    tagline: "Building exceptional digital experiences with modern technologies",
    email: "ahmedthousif9388@gmail.com",
    phone: "+91 8139057899",
    location: "Coimbatore, India",
    timeZone: "Asia/Kolkata",
    linkedin: "https://www.linkedin.com/in/ahmed-thousif/",
    github: "https://github.com/ahmedthousifgit571/",

    about: {
        lead: "I'm a passionate Full Stack Developer with a strong foundation in building scalable, user-centric web applications using modern technologies.",
        paragraphs: [
            "Currently working at Cloud Destinations as a Full Stack Engineer, I specialize in creating seamless digital experiences from concept to deployment. My expertise spans across frontend technologies like React.js and Next.js, backend frameworks like Node.js and NestJS, and cloud services including AWS.",
            "I recently contributed to building an Agentic AI platform integrating AWS Bedrock Agents for conversational HR workflows, showcasing my ability to work with cutting-edge AI technologies."
        ]
    },

    stats: [
        { number: "5+", label: "Projects" },
        { number: "1+", label: "Years Exp" },
        { number: "15+", label: "Technologies" },
    ],

    education: {
        degree: "B.E. in Computer Science Engineering",
        institution: "Crescent University, Chennai",
        period: "2019 - 2023"
    },

    experience: [
        {
            title: "Full Stack Engineer",
            company: "Cloud Destinations",
            period: "June 2024 - Present",
            highlights: [
                {
                    title: "Agentic AI Platform",
                    description: "Contributed as Full Stack Developer using React.js (frontend) and NestJS (backend), integrating AWS Bedrock Agents for conversational HR workflows"
                },
                {
                    title: "Admin Analytics Dashboard",
                    description: "Built analytics-driven admin dashboard using React.js, Redux, and Material UI for real-time insights"
                },
                {
                    title: "Calendar Management System",
                    description: "Developed secure REST APIs using Node.js, Express, OAuth 2.0, and MongoDB for calendar integrations"
                },
                {
                    title: "Data Integration",
                    description: "Managed enterprise data flows using Celigo iPaaS, integrating NetSuite, Shopify, and Salesforce"
                }
            ]
        }
    ],

    projectCategories: ["Websites", "CRMs", "Billing Software", "Mobile Apps", "AI Agents", "Mini Projects"],

    projects: [
        {
            slug: "senseimage-drone",
            category: "Websites",
            title: "SenseImage — Drone Technology Website",
            description: "Defence and drone-tech companies build highly engineered hardware, but their websites often reduce it to spec tables and stock photos, so buyers never get a feel for the machine. SenseImage Technologies, a Chennai-based drone company, needed a site as advanced as its fleet. I built an immersive, cinematic web experience that showcases its counter-UAV interceptor, survey and heavy-lift drones, and industry services: interactive 3D drone scenes rendered in real time with Three.js (React Three Fiber and Drei), GSAP scroll-triggered storytelling that reveals each aircraft and capability as you scroll, Anime.js micro-interactions, and Lenis smooth scrolling that keeps the experience fluid from hero to field-demo request. Built with Next.js, React, and TypeScript for a fast, type-safe foundation, styled with Tailwind CSS, and deployed on Vercel, the site makes a complex defence-tech product line feel tangible and credible to government and enterprise buyers.",
            tags: ["Drone Tech", "Defence", "3D / WebGL", "Cinematic"],
            tech: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "GSAP", "Lenis", "Anime.js", "Tailwind CSS", "Vercel"],
            liveUrl: "https://sense-image.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/senseImage",
            gradient: "from-sky-600/20 to-blue-600/20",
            image: senseimageDroneImg
        },
        {
            slug: "mizaj",
            category: "Websites",
            title: "Mizaj — Premium Branded Suits Clothing Store Website",
            description: "Buying a custom suit is a tactile decision, yet most tailoring brands show it as a flat catalogue, so grooms can't picture the fit, the fabric, or the finish before they walk into a store. Mizaj, a premium branded suits store with outlets across South India and Dubai, needed a website as sharp as its tailoring. I built a cinematic, made-to-measure storefront: a real-time 3D hero and suit model rendered with Three.js (React Three Fiber, Drei and post-processing), a rail of looks from wedding suits and tuxedos to sherwanis and bandhgalas, and a Fitting Room where visitors try on styles and fabrics and build a fitting list to book. GSAP scroll storytelling walks through the six-step customisation process, the fabric library, and the 12-store journey from Chennai to Dubai and Bengaluru, with a store locator, reviews and one-tap WhatsApp and call enquiry. Built with Next.js, React and TypeScript, state managed with Zustand, smoothed with Lenis, styled with Tailwind CSS and deployed on Vercel, the site turns browsing into bookings.",
            tags: ["Client Work", "Fashion", "Premium Suits", "3D / WebGL", "Cinematic"],
            tech: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "GSAP", "Zustand", "Lenis", "Tailwind CSS", "Vercel"],
            liveUrl: "https://mizaj-website-wluk.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/mizajWebsite",
            gradient: "from-zinc-600/20 to-neutral-800/20",
            image: mizajImg
        },
        {
            slug: "kuwait-souvenirs",
            category: "Websites",
            title: "Kuwait Souvenir & More — Souvenir & Gift Shop Website",
            description: "Souvenir shops sell a sense of place, yet most of them live only on Instagram, where products get lost in the feed and visitors can't tell what's on the shelves or where to find the store. Souvenir & More, a souvenir and gift shop in Kuwait, needed a home of its own. I built a portfolio-style showcase website that puts all of its products and stores front and centre: a stamped-logo wordmark hero with a cut-along-the-line intro, curated collections of mugs, totes, caps, crystal, heritage coins and model dhows, a photo gallery with a lightbox, ready-made gift packs, and a visit section that points shoppers to its stores in Souk Mubarakiya and Al Asima Mall, with WhatsApp ordering built in. Built with Next.js, React and TypeScript, animated with GSAP, Framer Motion and Anime.js, smoothed with Lenis, styled with Tailwind CSS in the shop's own Kuwait red, and deployed on Vercel, the site turns a market stall into a brand people can browse from anywhere.",
            tags: ["Client Work", "Retail", "Souvenirs & Gifts", "Cinematic", "Frontend"],
            tech: ["Next.js", "React", "TypeScript", "GSAP", "Framer Motion", "Anime.js", "Lenis", "Tailwind CSS", "Vercel"],
            liveUrl: "https://kuwait-souvenirs.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/kuwaitSouvenirs",
            gradient: "from-red-600/20 to-rose-700/20",
            image: kuwaitSouvenirsImg
        },
        {
            slug: "seven-vow-stories",
            category: "Websites",
            title: "Seven Vow Stories — Wedding Photography & Film Studio Website",
            description: "Wedding photographers sell memories, yet most studio websites bury them in endless galleries and generic packages, so couples never feel the story a studio can tell. Seven Vow Stories is a website made specifically for a photography and film studio business. I built an editorial, cinematic experience around the seven vows of an Indian wedding: each vow becomes a themed chapter with its own poster, short film, and photo book, explored through an interactive lookbook with roman-numeral navigation and a story view for every chapter. An archive showcases past couples, an about section lays out the studio's principles, and a guided five-step concierge booking form captures the couple, venue, celebrations, and what to capture, with WhatsApp and email enquiry built in. Built with Next.js and optimised WebP imagery, with a warm haldi-gold palette and elegant serif typography, and deployed on Vercel, the site turns browsing into booking.",
            tags: ["Client Work", "Photography", "Wedding Studio", "Cinematic", "Frontend"],
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
            liveUrl: "https://sevenvowstories-two.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/sevenvowstories",
            gradient: "from-amber-600/20 to-orange-700/20",
            image: sevenVowStoriesImg
        },
        {
            slug: "lourtex",
            category: "Websites",
            title: "Lourtex — Curtains & Blinds Showcase Website",
            description: "Curtains and blinds are bought on look and feel, yet most window-furnishing businesses rely on cluttered catalogues and word of mouth, leaving customers unable to picture the fabrics, finishes, and styles on offer. Lourtex fixes that. I built an elegant, showroom-style website that puts the products front and centre: rich full-width imagery of curtains, blinds, and fabrics, GSAP animations that reveal each collection as you scroll, and Lenis smooth scrolling that makes browsing feel like walking through a showroom. Clear sections for products and services — from custom curtains and blinds to measurement and installation — guide visitors from inspiration to enquiry. Built with Next.js and TypeScript for a fast, reliable foundation and styled with Tailwind CSS for a refined, modern look, the site gives the business a premium online presence that turns browsers into customers.",
            tags: ["Client Work", "Interiors", "Cinematic", "Frontend"],
            tech: ["Next.js", "TypeScript", "GSAP", "Lenis", "Tailwind CSS"],
            liveUrl: "https://www.lourtex.com",
            githubUrl: "https://github.com/ahmedthousifgit571/vortexx-curtains",
            gradient: "from-amber-600/20 to-orange-600/20",
            image: lourtexImg
        },
        {
            slug: "project-hulk",
            category: "Websites",
            title: "Project Hulk — Personal Fitness Coach Website",
            description: "A personal fitness coach can transform bodies in the gym, but online they often blend into a sea of generic templates that fail to capture the energy of their training. Project Hulk fixes that. I built a bold, high-impact website that sells the coach's intensity from the first scroll: powerful full-screen visuals, GSAP animations that hit like a workout, and Lenis smooth scrolling that keeps the experience fluid from hero to enquiry. Built with Next.js and TypeScript for a fast, type-safe foundation and styled with Tailwind CSS for a sharp, athletic design language, the site turns casual visitors into training clients by making the coach's brand feel as strong as the results they deliver.",
            tags: ["Client Work", "Fitness", "Cinematic", "Frontend"],
            tech: ["Next.js", "TypeScript", "GSAP", "Lenis", "Tailwind CSS"],
            liveUrl: "https://www.project-hulk.com",
            githubUrl: "https://github.com/ahmedthousifgit571/personaltrainer",
            gradient: "from-green-600/20 to-lime-600/20",
            image: projectHulkImg
        },
        {
            slug: "architecture-firm",
            category: "Websites",
            title: "Atelier — Architecture Firm Website",
            description: "Architecture is a visual craft, yet most firm websites reduce years of design work to static grids and lifeless thumbnails — losing the very clients they're meant to impress. I built a cinematic web experience for an architecture firm that treats the website itself as a piece of architecture: full-bleed project imagery, buttery-smooth Lenis scrolling, and GSAP-driven scroll storytelling that reveals spaces the way you'd walk through them. Sections pin, parallax, and transition like scenes in a film, giving each project room to breathe while keeping the visitor moving toward enquiry. Built on Next.js and React with Tailwind CSS for a precise, minimal design language, and deployed on Vercel for fast global delivery — the result is a portfolio that sells the firm's design sensibility before a single word is read.",
            tags: ["Client Work", "Architecture", "Cinematic", "Frontend"],
            tech: ["Next.js", "React", "Tailwind CSS", "GSAP", "Lenis", "Vercel"],
            liveUrl: "https://www.srripositivebuilders.com",
            githubUrl: "https://github.com/ahmedthousifgit571/architetureFirm",
            gradient: "from-stone-600/20 to-neutral-600/20",
            image: architectureFirmImg
        },
        {
            slug: "thrill-mill",
            category: "Websites",
            title: "Thrill Mill — Sports Turf & Pickleball Booking Platform",
            description: "Finding and reserving sports venues is often ruined by clumsy phone calls, scattered WhatsApp groups, and double-booked slots. Thrill Mill solves that by bringing instant slot reservations to sports lovers for premium football turfs, pickleball courts, box cricket arenas, and multi-sport facilities. I built a dynamic, high-energy web platform that captures the excitement of game day from the very first interaction: featuring immersive full-screen background video, interactive sport showcases, buttery-smooth Lenis scrolling, and fluid GSAP-driven motion effects. Built with Next.js, React, and Tailwind CSS for peak performance and responsive design, and deployed on Vercel for lightning-fast slot discovery — giving athletes and weekend warriors a seamless, modern way to lock in their court and own the game.",
            tags: ["Sports", "Turf Booking", "Pickleball", "Cinematic", "Frontend"],
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Lenis", "Vercel"],
            liveUrl: "https://thrill-mill.vercel.app",
            githubUrl: "https://github.com/ahmedthousifgit571/thrill-mill-",
            gradient: "from-emerald-600/20 to-lime-600/20",
            image: thrillMillImg
        },
        {
            slug: "mgm-hospital",
            category: "Websites",
            title: "MGM Hospital — Hospital Management & Doctor Booking App",
            description: "Hospitals lose patients to friction — long queues, manual scheduling, and no way to confirm an appointment without a phone call. I built MGM Hospital, a full-stack hospital management platform that lets patients browse doctors, check live availability, and book appointments online in a few clicks. The booking flow is backed by Razorpay for secure online payments and automated WhatsApp notifications that confirm and remind patients of their appointments, cutting down no-shows and front-desk workload. On the backend, a Node.js/Express API manages doctors, schedules, and bookings against a PostgreSQL database via Supabase, while the React frontend uses GSAP, Framer Motion, and Lenis for smooth, polished scroll and page transitions. The result is an end-to-end booking experience — from choosing a doctor to paying and getting notified — wrapped in a fast, modern interface.",
            tags: ["Client Work", "Healthcare", "Full Stack", "Payments"],
            tech: ["React", "Node.js", "Express", "PostgreSQL", "Supabase", "Razorpay", "Framer Motion", "Lenis", "GSAP"],
            liveUrl: "https://mgm-hospital.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/MGM_Hospital.git",
            gradient: "from-rose-600/20 to-pink-600/20",
            image: mgmHospitalImg
        },
        {
            slug: "faizura-trading",
            category: "Websites",
            title: "Faizura Trading — Money Exchange Singapore",
            description: "Singapore's money exchange market is crowded and trust is everything. Faizura Trading needed more than a website — they needed a brand presence that would convert visitors into customers in a high-stakes financial niche. I built a premium, cinematic marketing website with live exchange rates, frame-scrub scroll storytelling (120 WebP canvas frames), and an SEO-first architecture targeting Singapore's competitive forex search intent. The result: a production-grade web experience that builds trust, ranks for local search, and drives real enquiries.",
            tags: ["Client Work", "FinTech", "Singapore", "Cinematic"],
            tech: ["Next.js", "TypeScript", "GSAP", "Lenis", "Framer Motion", "Tailwind CSS", "Frankfurter API", "Vercel"],
            liveUrl: "https://faizura-trading.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/FaizuraTrading",
            gradient: "from-emerald-600/20 to-teal-600/20",
            image: faizuraTradingImg
        },
        {
            slug: "bemap-travel",
            category: "Websites",
            title: "beMap Travel — Travel Agency Website",
            description: "Travel agencies sell an experience, not a product, so a generic template website undersells the destinations before a customer even reaches out. I built beMap Travel, a cinematic marketing website that brings the agency's tours and destinations to life with immersive full-screen imagery, GSAP-driven scroll animations, and Lenis smooth scrolling that makes browsing feel like flipping through a travel brochure. Built with Next.js and Tailwind CSS for a fast, polished frontend and deployed on Vercel for reliable global delivery, the site turns casual visitors into enquiries by making every destination feel worth booking.",
            tags: ["Client Work", "Travel", "Cinematic", "Frontend"],
            tech: ["Next.js", "Tailwind CSS", "GSAP", "Lenis", "Vercel"],
            liveUrl: "https://be-map-travel-website.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/beMap-travel-website",
            gradient: "from-sky-600/20 to-cyan-600/20",
            image: bemapTravelImg
        },
        {
            slug: "golden-bricks",
            category: "Websites",
            title: "Golden Bricks — Client Business Website",
            description: "Modern business website built for a client with stunning scroll-based animations, responsive design, and optimized performance. Deployed on Vercel for fast global delivery.",
            tags: ["Client Work", "Business"],
            tech: ["Next.js", "Tailwind CSS", "Vercel", "Framer Motion"],
            liveUrl: "https://golden-bricks.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/GoldenBricks",
            gradient: "from-amber-600/20 to-yellow-600/20",
            image: goldenBricksImg
        },
        {
            slug: "doctor-appointment-booking",
            category: "Websites",
            title: "Acupuncture Clinic Website",
            description: "Full-stack appointment booking system with role-based access control (RBAC) for users, doctors, and admins. Built with PostgreSQL and Prisma ORM.",
            tags: ["Full Stack", "Healthcare"],
            tech: ["React", "Node.js", "PostgreSQL", "Prisma"],
            liveUrl: "https://miaat.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/MIAAT",
            gradient: "from-blue-600/20 to-purple-600/20",
            image: doctorAppointmentBookingImg
        },
        {
            slug: "btech-tutor",
            category: "CRMs",
            title: "Btech Tutor — Engineering Education Platform",
            description: "B.Tech students across Kerala were struggling to find reliable, syllabus-aligned study material in one place — scattered PDFs, outdated resources, and zero guidance for GATE. I built Btech Tutor: a full-stack education platform and CMS that serves branch-level GATE coaching (ECE, EEE, Instrumentation), KTU scheme-aware subject pages (2019 & 2024), mock tests, PYQs, and video links — all managed through a protected admin dashboard. The platform also handles student enquiries via email, moderated reviews, faculty profiles, and city-specific SEO landing pages to capture local search traffic across Kerala.",
            tags: ["EdTech", "CMS", "Full Stack", "SEO"],
            tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Resend", "Supabase", "GSAP", "Lenis", "Tailwind CSS"],
            liveUrl: "https://www.btechtutor.com",
            githubUrl: "https://github.com/ahmedthousifgit571/BtecTutor",
            gradient: "from-blue-600/20 to-indigo-600/20",
            image: btechTutorImg
        },
        {
            slug: "brunel-steel",
            category: "CRMs",
            title: "Brunel Steel — Industrial Web Platform",
            description: "A production-ready industrial platform built for scale. Dynamic content management, cloud infrastructure, and SEO optimization — delivered as a complete business solution, not just a website.",
            tags: ["Client Work", "Industrial", "Full Stack", "CMS"],
            tech: ["React", "FastAPI", "MongoDB", "Tailwind CSS", "AWS", "EmailJS"],
            liveUrl: "https://brunel-steel-buildings.vercel.app/",
            gradient: "from-slate-600/20 to-zinc-600/20",
            image: brunelSteelImg
        },
        {
            slug: "school-management-application",
            category: "CRMs",
            title: "School Management Application — Complete School Administration Platform",
            description: "Running a school means juggling admissions, attendance, fees, exams, and parent communication across paper registers and disconnected spreadsheets, with no single view of what is happening on any given day. I built School Management Application, a platform designed completely around school operations, to bring all of it into one dashboard. It covers admissions, student and teacher records, classes, timetables, the academic calendar, attendance, assignments, exams, grades, fees, library, transport, and messaging, with role-based access that gives super admins, admins, teachers, students, and parents only the sections relevant to them. The interface is built with Next.js and Tailwind CSS, backed by an Express API that handles JWT-based login and a PostgreSQL schema modelling users, classes, subjects, and teacher assignments.",
            tags: ["EdTech", "School Management", "Role-Based Access", "Full Stack"],
            tech: ["Next.js", "Express", "PostgreSQL", "Tailwind CSS"],
            liveUrl: "https://school-management-app-mauve.vercel.app",
            githubUrl: "https://github.com/ahmedthousifgit571/school-management-app",
            gradient: "from-yellow-600/20 to-pink-600/20",
            image: schoolManagementApplicationImg
        },
        {
            slug: "khushal-jewellers",
            category: "Billing Software",
            title: "Khushal Jewellers — Gold & Silver Retail Billing & Inventory Software",
            description: "Jewellery retail involves complex daily operations — fluctuating gold and silver market rates, weight-based pricing calculations, customer exchange scrap buybacks, and high-value vault inventory. I built Khushal Jewellers, an end-to-end POS and retail billing software designed specifically for jewellery merchants. The platform features live metal rate configuration (925 sterling silver, 999 fine silver, 22K gold), rapid barcode-assisted counter checkout with automated GST invoices, and a comprehensive product and inventory management system with live vault weight and stock valuation tracking. Store owners also benefit from a built-in Khata credit ledger for tracking customer dues, multi-payment reconciliation, and detailed sales analytics reports.",
            tags: ["Billing Software", "POS", "Jewellery", "Inventory", "Reports", "Full Stack"],
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
            liveUrl: "https://kushaljewellerys.com/",
            githubUrl: "https://github.com/ahmedthousifgit571/silver-shop-software",
            gradient: "from-amber-600/20 to-yellow-500/20",
            image: khushalJewellersImg
        },
        {
            slug: "saravana-transport-billing",
            category: "Billing Software",
            title: "Sree Saravana Transport — Billing & Invoice System",
            description: "Sree Saravana Transport was running their entire freight operations on handwritten slips — manual Lorry Receipts, no payment tracking, and zero visibility across branches. I built a full-stack billing and booking management system that digitized their day-to-day operations end to end. Staff can now create bookings with consignor/consignee details, auto-generate sequential LR numbers, print professional branded invoices, and track payment status (PAID / TO PAY) in real time. The admin dashboard surfaces today's collection, pending amounts, and total bookings at a glance — giving ownership full operational control for the first time.",
            tags: ["Client Work", "Billing Software", "Transport", "Admin"],
            tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Tailwind CSS", "react-to-print", "Neon"],
            liveUrl: "https://saravana-travels-pcqs.vercel.app/login?callbackUrl=%2Fbooking%2Fnew",
            githubUrl: "https://github.com/ahmedthousifgit571/saravanaTravels",
            gradient: "from-orange-600/20 to-amber-600/20",
            image: saravanaTransportBillingImg
        },
        {
            slug: "jobzinda",
            category: "Mobile Apps",
            title: "Jobzinda — Freelancer Marketplace App",
            description: "Freelancers outside the big-city platforms struggle to find work, and local clients have no easy way to discover skilled people right in their neighbourhood. Jobzinda solves both sides of that problem. It is a mobile marketplace where freelancers discover like-minded professionals in their locality, connect and chat with them in real time, and either hire for a project or get hired by clients. Users can also generate earnings by posting ads, and businesses use the platform to promote their services and find on-demand talent nearby. Built with Flutter for a smooth cross-platform experience and powered by a Node.js and Express backend with MongoDB, the app is live on the Google Play Store as Jobzinda.",
            tags: ["Mobile App", "Marketplace", "Freelancing", "Chat"],
            tech: ["Flutter", "Node.js", "Express", "MongoDB"],
            liveUrl: "https://play.google.com/store/apps/details?id=com.jobZinda.customers",
            gradient: "from-violet-600/20 to-purple-600/20",
            image: jobzindaImg
        },
        {
            slug: "zindalearn",
            category: "Mobile Apps",
            title: "ZindaLearn — EdTech & Online Learning Platform App",
            description: "Access to structured, high-quality skill learning is often fragmented between impersonal video libraries and disconnected communication channels. ZindaLearn bridges that gap with an interactive, mobile-first learning ecosystem that connects ambitious learners with expert instructors. Students can seamlessly explore, preview, and purchase specialized courses, stream adaptive video lessons, track curriculum progress, and earn reward points through built-in gamification. The platform brings the classroom alive through interactive live classes, direct instructor chats, community Q&As, and real-time announcements. Powered by Flutter for a high-performance cross-platform mobile experience and supported by a robust Node.js, Express, and MongoDB backend with Firebase authentication and Socket.IO real-time events, ZindaLearn is available on the Google Play Store.",
            tags: ["Mobile App", "EdTech", "E-Learning", "Flutter", "Live Classes"],
            tech: ["Flutter", "Dart", "Node.js", "Express", "MongoDB", "Firebase", "Socket.IO"],
            liveUrl: "https://play.google.com/store/apps/details?id=com.zindalearn.zindalearn",
            gradient: "from-blue-600/20 to-cyan-600/20",
            image: zindalearnImg
        },
        {
            slug: "techvest-ai",
            category: "AI Agents",
            title: "techVestAi — Multi-Agent Financial Strategy Platform",
            description: "An AI-powered financial advisory platform based on RAG (Retrieval-Augmented Generation), knowledge base, and the Agno framework. It features a Multi-Agent Engine powered by Agno & Groq (Llama-3.3-70b) with distinct specialized agents working in unison:\n\n• Profiler Agent: Calculates exact investable surplus from income, fixed expenses, and natural language query overrides.\n• Educator Agent (RAG): Queries a local ChromaDB vector database containing Indian tax laws (Old vs New Regime), RSU perquisite taxes, and capital gains rules.\n• Market Analyst Agent: Fetches real-time ETF price quotes (NIFTYBEES.NS, MON100.NS) via yfinance.\n• Synthesizer Agent: Validates and outputs a structured financial strategy with Pydantic JSON schemas.\n⚡ Real-Time SSE Thinking Stream: Streams live agent reasoning and tool invocation steps directly to the frontend using Server-Sent Events (SSE).",
            tags: ["AI Agent", "RAG", "Multi-Agent Engine", "FinTech", "FastAPI"],
            tech: ["Agno Framework", "Groq (Llama-3.3-70b)", "ChromaDB", "FastAPI", "Pydantic", "Next.js", "yfinance", "SSE"],
            githubUrl: "https://github.com/ahmedthousifgit571/techVestAi",
            gradient: "from-cyan-600/20 to-emerald-600/20",
            image: techvestAiImg
        },
        {
            slug: "rag-application",
            category: "AI Agents",
            title: "RAG Application — Intelligent PDF Document Q&A Engine",
            description: "A full-stack RAG solution featuring a FastAPI backend and Next.js frontend that allows users to upload PDF documents and ask context-aware questions. Answers are grounded strictly in the document's actual content and streamed back token-by-token in real time.\n\n• Backend: Built with FastAPI, handling PDF parsing, vector retrieval, and token streaming. Deployed on Render.\n• Frontend: Built with Next.js and deployed on Vercel for an intuitive, live-streaming chat experience.",
            tags: ["AI", "RAG", "FastAPI", "PDF Q&A", "Token Streaming"],
            tech: ["FastAPI", "Next.js", "Python", "LangChain", "Render", "Vercel"],
            liveUrl: "https://rag-application-weld.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/rag-application-backend",
            gradient: "from-blue-600/20 to-teal-600/20",
            image: ragApplicationImg
        },
        {
            slug: "chatify-real-time-chat",
            category: "Mini Projects",
            title: "Chatify — Real-Time Chat Application",
            description: "Real-time chat and video call platform with 1-on-1 & group calls, screen sharing, message reactions, and theme customization.",
            tags: ["Real-time", "Video Call"],
            tech: ["React", "Socket.IO", "Stream", "MongoDB"],
            liveUrl: "https://streamify-p7e2.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/connext",
            gradient: "from-cyan-600/20 to-blue-600/20",
            image: chatifyRealTimeChatImg
        },
        {
            slug: "tunehive-music-streaming",
            category: "Mini Projects",
            title: "TuneHive — Music Streaming Platform",
            description: "Spotify-inspired full-stack music app with Clerk authentication, real-time chat, dynamic playback, and mobile-responsive design.",
            tags: ["Music", "Streaming"],
            tech: ["React", "TypeScript", "Clerk", "Socket.IO"],
            liveUrl: "https://tune-hive-ns4f.vercel.app/",
            githubUrl: "https://github.com/ahmedthousifgit571/tuneHive",
            gradient: "from-green-600/20 to-emerald-600/20",
            image: tunehiveMusicStreamingImg
        },
        {
            slug: "fullstack-ecommerce",
            category: "Mini Projects",
            title: "Full-Stack E-Commerce Platform",
            description: "Complete e-commerce solution with Razorpay payment integration, admin dashboard, and deployed on AWS EC2 with clean MVC architecture.",
            tags: ["E-Commerce", "AWS"],
            tech: ["Node.js", "MongoDB", "Razorpay", "AWS EC2"],
            githubUrl: "https://github.com/ahmedthousifgit571/ecommerce",
            gradient: "from-orange-600/20 to-red-600/20",
            image: fullstackEcommerceImg
        }
    ] as Project[],

    skills: {
        frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Redux", "Zustand", "Tanstack Query", "Tailwind CSS", "Shadcn UI", "Material UI"],
        backend: ["Node.js", "Express", "NestJS", "Socket.io", "Stream", "Cloudinary", "Razorpay", "Celigo", "Python", "FastAPI"],
        ai: ["Python", "FastAPI", "Vector DB", "LangGraph", "LangChain", "Agno"],
        database: ["MongoDB", "PostgreSQL", "NeonDB", "Prisma", "Drizzle", "Appwrite", "Firebase", "Vector DB"],
        devops: ["AWS", "AWS Bedrock", "Render", "Vercel", "Docker", "Kubernetes", "Nginx"]
    },

    certifications: [
        {
            title: "Celigo Builder Core Certification",
            description: "Certified in building, configuring, and managing integrations using Celigo's iPaaS platform"
        }
    ]
};

export type PortfolioData = typeof portfolioData;
