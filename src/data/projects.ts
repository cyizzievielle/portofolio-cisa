import type { FeatureIconKey } from "../components/ui/CustomIcons";

export type ProjectFeature = {
  icon: FeatureIconKey;
  title: string;
  detail?: string;
};

export type Project = {
  title: string;
  category: string;
  year: string;
  desc: string;
  tech: string[];
  features: ProjectFeature[];
  image?: string;
  images?: string[];
  prefix?: string;
  github?: string;
  live?: string;
  accent: string;
  icon: FeatureIconKey;
  type: "Bots" | "Websites" | "Systems";
};

export const projects: Project[] = [
  {
    title: "Antrean Layanan Online",
    category: "Public Service Queue System",
    year: "2026",
    type: "Systems",
    icon: "ticket",
    desc: "A modern digital queue management web app for Mal Pelayanan Publik (MPP). Features 4 focused views (Citizen Ticket Booking, Fullscreen TV Display, Officer Console, and Analytics), live serving timers, Indonesian TTS voice announcements, QR e-tickets, and post-service satisfaction surveys.",
    tech: ["HTML5", "CSS3", "JavaScript", "Web Audio", "Web Speech API", "PWA"],
    features: [
      { icon: "ticket", title: "Digital E-Ticket & QR", detail: "Instant queue booking with priority lanes, deterministic SVG QR codes, and print-ready tickets" },
      { icon: "megaphone", title: "TV Display & Voice Call", detail: "Dedicated waiting-room LED display with two-tone Web Audio chimes and Indonesian TTS announcements" },
      { icon: "users", title: "Officer Control Console", detail: "Multi-counter call/recall/complete/skip controls, quick-call search, and live serving duration timers" },
      { icon: "chart", title: "Live Analytics & IKM Survey", detail: "Real-time service distribution charts, animated KPIs, and post-service 5-star citizen satisfaction ratings" },
      { icon: "sparkle", title: "Modular Zero-Build Architecture", detail: "Clean separation of design tokens, state store with localStorage persistence, and responsive light/dark themes" },
    ],
    image: "/project/antrean.png",
    images: ["/project/antrean.png"],
    github: "https://github.com/cyizzievielle/antrean-layanan-online",
    live: "https://cyizzievielle.github.io/antrean-layanan-online/",
    accent: "from-[#9ec5c8] via-[#6b9aa8] to-[#34505c]",
  },
  {
    title: "Aiyselle Store",
    category: "E-Commerce Web App",
    year: "2026",
    type: "Websites",
    icon: "store",
    desc: "A full-stack digital storefront and e-commerce web application built with Next.js, Prisma, and Supabase. Features dynamic product catalogs, QR payment generation, order tracking, analytics charts, and an admin management dashboard.",
    tech: ["Next.js", "TypeScript", "Prisma", "Supabase", "Tailwind"],
    features: [
      { icon: "store", title: "Curated Storefront", detail: "Modern, responsive product catalog with smooth Framer Motion transitions" },
      { icon: "cart", title: "Order & Checkout Flow", detail: "Streamlined cart management, QR code payment generation, and instant receipts" },
      { icon: "shield", title: "Secure Authentication", detail: "JWT/Jose sessions, bcrypt password hashing, and role-based access control" },
      { icon: "chart", title: "Admin Analytics", detail: "Interactive Recharts dashboards for sales, products, and order monitoring" },
      { icon: "database", title: "PostgreSQL & Prisma", detail: "Type-safe database layer powered by Supabase PostgreSQL" },
    ],
    image: "/project/aiyselle-1.jpg",
    images: [
      "/project/aiyselle-1.jpg",
      "/project/aiyselle-2.jpg",
      "/project/aiyselle-3.jpg",
    ],
    github: "https://github.com/cyizzievielle/aiyselle-store",
    live: "https://aiyselle-store.vercel.app",
    accent: "from-[#d8b4a0] via-[#b86b77] to-[#6d4c6b]",
  },
  {
    title: "Savoir Website",
    category: "Community Website",
    year: "2026",
    type: "Websites",
    icon: "globe",
    desc: "The official web hub for the Savoir Discord community, deployed on Cloudflare Pages with serverless Functions & KV storage for live member reviews, admin moderation, Hall of Fame leaderboards, staff profiles, and event showcases.",
    tech: ["HTML/CSS", "JavaScript", "Cloudflare Pages", "Workers KV"],
    features: [
      { icon: "globe", title: "Editorial Community Hub", detail: "Refined landing page introducing Savoir's events, culture, and guidelines" },
      { icon: "users", title: "Staff & Hall of Fame", detail: "Automated leaderboard sync and interactive staff profile showcases" },
      { icon: "sparkle", title: "Live Member Reviews", detail: "Serverless review submission backed by Cloudflare Workers KV" },
      { icon: "shield", title: "Admin Moderation Portal", detail: "Protected admin interface for curating and moderating member reviews" },
      { icon: "book", title: "Rules & FAQ Archive", detail: "Structured community handbook for smooth member onboarding" },
    ],
    image: "/project/savoir-1.jpg",
    images: [
      "/project/savoir-1.jpg",
      "/project/savoir-2.jpg",
      "/project/savoir-3.jpg",
      "/project/savoir-4.jpg",
      "/project/savoir-5.jpg",
    ],
    github: "https://github.com/cyizzievielle/savoirweb",
    live: "https://savoircommunity.pages.dev",
    accent: "from-[#c9b1bd] via-[#8b6b8f] to-[#3f3149]",
  },
  {
    title: "Poem by Cyizzie",
    category: "Creative Writing Space",
    year: "2026",
    type: "Websites",
    icon: "quill",
    desc: "Cyizzie Ink — an intimate, poetic web anthology crafted for quiet reading. Designed with atmospheric typography, gentle motion, and a calm minimalist layout that lets every stanza breathe.",
    tech: ["Web Design", "Typography", "CSS Animation", "Cloudflare Pages"],
    features: [
      { icon: "quill", title: "Curated Poetry Anthology", detail: "Thoughtfully typeset poems organized for effortless reading" },
      { icon: "palette", title: "Atmospheric Editorial UI", detail: "Minimalist serif typography paired with soft ambient transitions" },
      { icon: "book", title: "Distraction-Free Reading", detail: "Calm layout tuned for comfort across desktop and mobile screens" },
      { icon: "sparkle", title: "Interactive Micro-Animations", detail: "Delicate reveal choreography that complements the mood of each piece" },
    ],
    image: "/project/poem-1.jpg",
    images: [
      "/project/poem-1.jpg",
      "/project/poem-2.jpg",
      "/project/poem-3.jpg",
    ],
    live: "https://cyizzieink.pages.dev/",
    accent: "from-[#e2c6b8] via-[#b88b8d] to-[#5e4652]",
  },
  {
    title: "Savoir Assistant Bot",
    category: "Discord Community Bot",
    year: "2026",
    type: "Bots",
    icon: "bot",
    desc: "A full-featured custom Discord bot serving 2,090+ members in the Savoir community. Engineered with dynamic canvas image rendering, real-time chat & voice monthly leaderboards, temporary voice room controls, flame streaks, quote card generation, and multi-category ticket support.",
    tech: ["Node.js", "Discord.js", "MongoDB", "Canvas", "Slash Commands"],
    prefix: "Slash Commands",
    features: [
      { icon: "chart", title: "Chat & Voice Monthly Leaderboards", detail: "Auto-synced canvas rankings every 5 minutes with automated Member of the Month role awards" },
      { icon: "sparkle", title: "Flame Streak System", detail: "Daily pair activity streaks with custom flame canvas cards, milestones, and recovery tokens" },
      { icon: "server", title: "Savoir Temp Voice Manager", detail: "15-button private voice channel control panel (name, limit, privacy, trust, block, bitrate, transfer)" },
      { icon: "quill", title: "Custom Quote Card Generator", detail: "Turn messages into styled quote images with live font, bold, and dark/light toggles" },
      { icon: "users", title: "Official Welcome Cards", detail: "Automated onboarding embeds with custom canvas member welcome cards and directory guides" },
      { icon: "ticket", title: "Multi-Category Ticket Desk", detail: "Dropdown ticket portal for Support, Reports, Donations, Partnerships, and General Q&A" },
    ],
    image: "/project/savoirbot-1.png",
    images: [
      "/project/savoirbot-1.png",
      "/project/savoirbot-2.jpg",
      "/project/savoirbot-3.jpg",
      "/project/savoirbot-4.jpg",
      "/project/savoirbot-5.jpg",
      "/project/savoirbot-6.jpg",
      "/project/savoirbot-7.jpg",
      "/project/savoirbot-8.jpg",
    ],
    accent: "from-[#9ea8c9] via-[#7c6d9c] to-[#3b3352]",
  },
  {
    title: "Cyza Bot",
    category: "Discord Automation",
    year: "2025",
    type: "Bots",
    icon: "bot",
    desc: "A multi-functional, high-performance Discord automation bot engineered for server governance, advanced moderation, community interaction, and real-time system monitoring with modular architecture.",
    tech: ["Node.js", "Discord.js", "MongoDB", "Automation", "REST API"],
    prefix: "c / Slash Commands",
    features: [
      { icon: "compass", title: "System Diagnostics", detail: "Real-time server latency ping, uptime statistics, and resource monitors" },
      { icon: "id", title: "Member Identification", detail: "Dynamic community membership ID cards and automated role assignments" },
      { icon: "shield", title: "Server Protection", detail: "Anti-spam heuristics, chat blacklists, auto-moderation filters, and audit logs" },
      { icon: "ticket", title: "Support Ticket Portal", detail: "Multi-category ticket system for bug reports, staff inquiries, and partnerships" },
      { icon: "sparkle", title: "Community Utilities", detail: "AFK auto-replies, scheduled reminders, Truth or Dare party games, and polls" },
      { icon: "gift", title: "Economy & Giveaways", detail: "Number guessing mini-games, automated raffle drawings, and reward counters" },
      { icon: "book", title: "Knowledge Base", detail: "Searchable Q&A FAQ commands for fast community onboarding" },
      { icon: "wrench", title: "Admin Dashboard Controls", detail: "Role assignment panels, data backups, custom embeds, and webhooks" },
    ],
    image: "/project/botcyza.png",
    images: [
      "/project/botcyza.png",
      "/project/botcyza-1.png",
      "/project/botcyza-2.png",
      "/project/botcyza-3.png",
      "/project/botcyza-4.png",
      "/project/botcyza-5.png",
    ],
    github: "https://github.com/cyizzievielle/mystralassistant-bot",
    accent: "from-[#b5c2d9] via-[#9c7ca5] to-[#4e3d5c]",
  },
  {
    title: "Relovie Bot",
    category: "Interactive Bot",
    year: "2026",
    type: "Bots",
    icon: "heart",
    desc: "An interactive Discord relationship simulator and virtual economy engine featuring couple leaderboards, virtual career paths, item gifting, and customized wedding ceremonies.",
    tech: ["Node.js", "Discord.js", "JSON", "REST API"],
    prefix: "r / Slash Commands",
    features: [
      { icon: "briefcase", title: "Virtual Economy", detail: "Choose careers, work shifts, earn daily salaries, and manage virtual wallets" },
      { icon: "cart", title: "Item Shop", detail: "Purchase virtual gifts, special role items, vanity badges, and engagement rings" },
      { icon: "heart", title: "Relationship System", detail: "Interactive dating simulator, wedding proposals, and custom couple cards" },
      { icon: "gift", title: "Social Leaderboards", detail: "Exchange gifts to gain love points and climb server-wide rankings" },
      { icon: "chart", title: "Daily Quests", detail: "Track partner milestones, anniversaries, and daily achievements" },
    ],
    image: "/project/relovie.png",
    images: ["/project/relovie.png"],
    accent: "from-[#dfb7c2] via-[#b87b92] to-[#5d3d4e]",
  },
  {
    title: "SuaraWarga — Pengaduan Masyarakat",
    category: "Public Complaint Portal",
    year: "2026",
    type: "Systems",
    icon: "megaphone",
    desc: "A one-stop public complaint and reporting web portal for Kabupaten Muara Enim. Citizens can submit reports with compressed photo evidence, receive automatic ticket IDs, track resolution progress transparently, and monitor live statistics.",
    tech: ["HTML/CSS", "JavaScript", "LocalStorage", "GitHub Pages"],
    features: [
      { icon: "megaphone", title: "Structured Complaint Submission", detail: "Real-time form validation, urgency levels, and optional anonymous reporting" },
      { icon: "palette", title: "Photo Evidence Upload", detail: "Drag-and-drop image upload with automatic client-side compression" },
      { icon: "ticket", title: "Automatic Ticket Tracking", detail: "Unique ticket numbers for transparent follow-up and status monitoring" },
      { icon: "chart", title: "Live Report Analytics", detail: "Real-time overview of incoming, in-progress, and resolved community reports" },
    ],
    image: "/project/pengaduan.png",
    images: ["/project/pengaduan.png"],
    github: "https://github.com/cyizzievielle/pengaduan-masyarakat",
    live: "https://cyizzievielle.github.io/pengaduan-masyarakat/",
    accent: "from-[#d4b0a8] via-[#a87078] to-[#52343e]",
  },
  {
    title: "SIMTA",
    category: "Academic Information System",
    year: "2026",
    type: "Systems",
    icon: "layers",
    desc: "Sistem Informasi Manajemen Tugas Akhir — a comprehensive academic portal for managing final project workflows, student data, submission progress, supervisor coordination, and structured documentation.",
    tech: ["PHP", "MySQL", "CodeIgniter 4", "Bootstrap"],
    features: [
      { icon: "users", title: "Student Data Management", detail: "Centralized student records and thesis proposal tracking" },
      { icon: "chart", title: "Final Project Tracking", detail: "Milestone monitoring from title submission to final defense" },
      { icon: "briefcase", title: "Supervisor Workflow", detail: "Structured advisor approval, guidance logs, and review queues" },
      { icon: "book", title: "Document Submission", detail: "Organized thesis file uploads and verification history" },
      { icon: "server", title: "Admin Dashboard", detail: "Full administrative oversight and reporting tools" },
    ],
    image: "/project/simta.png",
    github: "https://github.com/cyizzievielle/simta-unsri",
    live: "https://project-simta.my.id",
    accent: "from-[#b2cfd4] via-[#7f9aa8] to-[#3c4f5e]",
  },
  {
    title: "Mystral Academy",
    category: "Community Website",
    year: "2026",
    type: "Websites",
    icon: "globe",
    desc: "An interactive community website for Mystral Academy featuring a polished academy-themed interface, event archive, staff profiles, recruitment portal, rules, leaderboard, gallery, and member comments.",
    tech: ["React", "TypeScript", "Tailwind", "Vite"],
    features: [
      { icon: "globe", title: "Responsive Landing Page", detail: "Cohesive academy-themed UI across desktop and mobile" },
      { icon: "book", title: "Event Archive", detail: "Documented history of community activities and highlights" },
      { icon: "users", title: "Staff Profiles", detail: "Interactive showcase of academy moderators and organizers" },
      { icon: "sparkle", title: "Recruitment Portal", detail: "Guided onboarding flow for prospective members and staff" },
      { icon: "palette", title: "Community Gallery", detail: "Curated visual showcase and member comment wall" },
    ],
    image: "/project/mystralweb.png",
    github: "https://github.com/cyizzievielle/mystralacademy-website",
    live: "https://mystralacademy.website/",
    accent: "from-[#d4c4b5] via-[#a38b9d] to-[#4c3e52]",
  },
];
