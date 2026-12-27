// import { useState, useEffect, useRef } from 'react';
// import {
//   ArrowUpRight,
//   ArrowDownRight,
//   Mail,
//   Menu,
//   X,
//   Copy,
//   Check,
//   MapPin,
//   GraduationCap,
//   Briefcase,
//   Terminal,
//   Smartphone,
//   Globe,
//   Code2,
//   Database,
//   Wrench,
//   Linkedin,
//   Github,
//   FileText,
//   Cpu,
// } from 'lucide-react';

// /**
//  * ============================================================================
//  * CENTRALIZED PORTFOLIO DATA
//  * Easily extractable into `src/lib/data.js` for standalone Vite builds.
//  * ============================================================================
//  */
// const PORTFOLIO_DATA = {
//   brand: 'Sarthak Vijay',
//   availabilityBadge: 'Available for roles · Jaipur, Delhi NCR & Remote',
//   headline: 'Sarthak Vijay',
//   intro:
//     'Full Stack & React Native Developer — building MERN web apps, mobile apps, and 50+ production Webflow sites.',
//   location: 'Jaipur, Rajasthan, India',
//   locationShort: 'JAIPUR, IN',
//   availability: 'Jaipur, Gurgaon, Noida, Delhi, or Remote',
//   photo: {
//     src: '/photo.jpg',
//     alt: 'Sarthak Vijay in a dark suit and white shirt',
//   },
//   navLinks: [
//     { id: 'about', label: 'About', href: '#about' },
//     { id: 'projects', label: 'Projects', href: '#projects' },
//     { id: 'work', label: 'Work', href: '#work' },
//     { id: 'skills', label: 'Skills', href: '#skills' },
//     { id: 'contact', label: 'Contact', href: '#contact' },
//   ],
//   marqueeSkills: [
//     'React.js',
//     'Next.js',
//     'React Native',
//     'TypeScript',
//     'Node.js',
//     'Express.js',
//     'MongoDB',
//     'Webflow CMS',
//     'GraphQL',
//     'Apollo Client',
//     'Zustand',
//     'Redux Toolkit',
//     'REST APIs',
//     'SQL',
//     'Git',
//   ],
//   about: {
//     summary:
//       'Full Stack Developer with 1.5+ years of experience delivering responsive web and mobile applications with React.js, Next.js, React Native, Node.js, Express.js and MongoDB. Designed, built and launched Myrris.com, a live CRM platform, end to end: frontend, REST APIs and database. Shipped 50+ production websites for US clients, with a strong focus on speed, SEO and accessibility.',
//     education: [
//       {
//         degree: 'Master of Computer Applications (MCA)',
//         institution: 'JECRC University, Jaipur',
//         period: '2024–2026',
//         cgpa: 'CGPA: 7.95',
//         highlight: true,
//       },
//       {
//         degree: 'Bachelor of Computer Applications (BCA)',
//         institution: 'Poornima University, Jaipur',
//         period: '2021–2024',
//         cgpa: 'CGPA: 7.13',
//         highlight: false,
//       },
//     ],
//   },
//   projects: {

//       aaravTraders: {
//       index: '01',
//       title: 'Aarav Traders',
//       category: 'E-commerce Website',
//       description:
//         'Full stack online store with a draggable 3D product showcase, search, wishlist, coupons, login, checkout and order history. Prices and stock are verified on the server before every order.',
//       stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
//       image: '/images/aarav-traders.webp',
//       url: 'https://aarav-traders.vercel.app/',
//       githubUrl: '',
//     },
//     featured: {
//       index: '02',
//       title: 'Learn with Sarthak',
//       status: 'Under Development',
//       description: 'Education website with AI learning built on the MERN stack.',
//       stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
//       url: 'https://client-teal-five-72.vercel.app',
//       ctaLabel: 'View Live Preview',
//     },
//     pincodeKart: {
//       index: '03',
//       title: 'PincodeKart',
//       category: 'Mobile App',
//       description:
//         'E-commerce mobile app with search, filters, cart, wishlist, and OTP-based authentication.',
//       stack: ['React Native CLI', 'TypeScript', 'GraphQL', 'Zustand'],
//     },
//     myrris: {
//       index: '04',
//       title: 'Myrris.com — CRM Platform',
//       category: 'Full Stack Web App',
//       description:
//         'Live CRM platform built end to end with reusable React.js/Next.js frontend, Node.js/Express.js REST APIs, lead tracking, follow-ups, sales pipeline dashboards, and secure sign-in.',
//       stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Material UI'],
//       url: 'https://myrris.com/',
//       ctaLabel: 'Live Site',
//     },
//     foodDelivery: {
//       index: '05',
//       title: 'Food Delivery',
//       category: 'Cross-Platform Mobile',
//       description: 'Cross-platform ordering app with order tracking.',
//       stack: ['React Native', 'Redux', 'REST API'],
//     },
//     nycSchools: {
//       index: '03',
//       title: 'NYC School Websites',
//       category: 'Webflow Production',
//       subtitle:
//         '50+ responsive production websites built and launched in Webflow for New York City public schools and education organizations.',
//       stack: ['Webflow CMS', 'HTML5', 'CSS3', 'JavaScript'],
//       liveSites: [
//         { name: 'P.S. 094 Henry Longfellow', domain: 'ps94k.org', url: 'https://www.ps94k.org/' },
//         { name: 'Dr. Jacqueline Peek-Davis Elementary', domain: 'ps12.org', url: 'https://www.ps12.org/' },
//         { name: 'P.S. 399 Stanley Eugene Clark', domain: 'ps399k.org', url: 'https://www.ps399k.org/' },
//         { name: '11X121', domain: 'ps121x.org', url: 'https://www.ps121x.org' },
//         { name: '06M468', domain: 'hshcs.nyc', url: 'https://www.hshcs.nyc' },
//         { name: '09X412', domain: 'bxhsb.org', url: 'https://www.bxhsb.org' },
//         { name: '07X030', domain: 'ps30xwilton.org', url: 'https://www.ps30xwilton.org' },
//         { name: '32K552', domain: 'aupenyc.com', url: 'http://aupenyc.com' },
//         { name: '14K477', domain: 'ew-sa.org', url: 'https://www.ew-sa.org' },
//         { name: 'NYCOCS', domain: 'nyccommunityschools.org', url: 'https://www.nyccommunityschools.org' },
//         { name: '02Z129', domain: 'd2-3kpkcenters.org', url: 'http://d2-3kpkcenters.org' },
//         { name: '17K091', domain: 'ps91bk.org', url: 'https://ps91bk.org' },
//         { name: '21K225', domain: 'ps225.org', url: 'https://www.ps225.org' },
//         { name: '11X041', domain: 'ps41x.org', url: 'https://www.ps41x.org' },
//         { name: '02M296', domain: 'hshm.school', url: 'https://www.hshm.school' },
//       ],
//       stagingSites: [
//         { name: 'NYC Community Schools', domain: 'nycocs.webflow.io', url: 'https://nycocs.webflow.io/' },
//         { name: 'M.S. 662 Liberty Avenue', domain: 'ms662-liberty-avenue.webflow.io', url: 'https://ms662-liberty-avenue.webflow.io/' },
//         { name: '32K545', domain: 'ebchs-for-public-school.webflow.io', url: 'https://ebchs-for-public-school.webflow.io' },
//         { name: '30Q166', domain: 'p-s-166-henry-gradstein.webflow.io', url: 'https://p-s-166-henry-gradstein.webflow.io' },
//         { name: '08X014', domain: 'p-s-014-senator-john-calandra.webflow.io', url: 'https://p-s-014-senator-john-calandra.webflow.io' },
//         { name: '17K006', domain: 'ps6-naca.webflow.io', url: 'https://ps6-naca.webflow.io' },
//         { name: '07X018', domain: 'ps18bronx.webflow.io', url: 'https://ps18bronx.webflow.io' },
//       ],
//     },
//   },
//   work: [
//     {
//       role: 'Tech Specialist (Webflow and Frontend)',
//       company: 'Dashboard Doctor, Jaipur',
//       period: 'Sep 2025 – Present',
//       current: true,
//       points: [
//         'Build and maintain responsive production websites for clients in India and the US using Webflow, HTML5, CSS3 and JavaScript.',
//         'Translate client designs into pixel-accurate, mobile-friendly pages with custom animations and interactions.',
//         'Write custom JavaScript for frontend integrations and optimize page speed, SEO and accessibility on live sites.',
//         'Own client change requests from intake to sign-off, including CMS collections, dynamic pages and navigation.',
//       ],
//     },
//     {
//       role: 'React Native Developer',
//       company: 'PincodeKart, Jaipur',
//       period: 'Apr 2025 – Jul 2025',
//       current: false,
//       points: [
//         'Developed mobile app screens and features for Android and iOS with React Native and reusable UI components.',
//         'Integrated GraphQL (Apollo Client) and REST APIs to power app data.',
//         'Implemented OTP-based user authentication.',
//         'Managed global app state with Zustand and persisted local data with AsyncStorage.',
//         'Diagnosed and fixed bugs and improved app performance on both platforms, using Git and GitHub.',
//       ],
//     },
//     {
//       role: 'MERN Stack Developer Intern',
//       company: 'GIP Technologies',
//       period: 'May 2023 – Nov 2023',
//       current: false,
//       points: [
//         'Developed practical full stack web projects using MongoDB, Express.js, React.js and Node.js.',
//         'Built React.js frontend components and connected them to Node.js and Express.js backend APIs.',
//       ],
//     },
//   ],
//   skillGroups: [
//     {
//       category: 'Languages',
//       icon: 'languages',
//       items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
//     },
//     {
//       category: 'Frontend',
//       icon: 'frontend',
//       items: ['React.js', 'Next.js', 'Responsive Design'],
//     },
//     {
//       category: 'Mobile & CMS',
//       icon: 'mobile',
//       items: [
//         'React Native',
//         'Expo & EAS',
//         'Reanimated',
//         'Gesture Handler',
//         'React Navigation',
//         'Webflow CMS',
//       ],
//     },
//     {
//       category: 'Backend & Database',
//       icon: 'database',
//       items: ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'Firebase'],
//     },
//     {
//       category: 'APIs & State',
//       icon: 'apis',
//       items: [
//         'REST APIs',
//         'GraphQL',
//         'Apollo Client',
//         'Zustand',
//         'Redux Toolkit',
//         'AsyncStorage',
//       ],
//     },
//     {
//       category: 'Tools',
//       icon: 'tools',
//       items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Chrome DevTools'],
//     },
//   ],
//   contact: {
//     email: 'Sarthakvj07@gmail.com',
//     phoneDisplay: '+91 70144 61153',
//     phoneHref: 'tel:+917014461153',
//     linkedinDisplay: 'linkedin.com/in/sarthakvijayvargiya',
//     linkedinUrl: 'https://www.linkedin.com/in/sarthakvijayvargiya',
//     githubDisplay: 'github.com/sarthakvijayy',
//     githubUrl: 'https://github.com/sarthakvijayy',
//     resumeUrl: '/Sarthak_Vijay_Resume.pdf',
//   },
// };

// /**
//  * ============================================================================
//  * SCROLL-TRIGGERED REVEAL COMPONENT
//  * Uses IntersectionObserver; respects prefers-reduced-motion via CSS.
//  * ============================================================================
//  */
// function Reveal({ children, className = '', delay = 0 }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//           observer.unobserve(el);
//         }
//       },
//       { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       style={{ transitionDelay: `${delay}ms` }}
//       className={`reveal-item ${visible ? 'reveal-visible' : ''} ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// /**
//  * Renders crisp icons for each skill category
//  */
// function SkillCategoryIcon({ type }) {
//   const cls = 'w-4 h-4 text-[#10b981]';
//   switch (type) {
//     case 'languages':
//       return <Code2 className={cls} />;
//     case 'frontend':
//       return <Globe className={cls} />;
//     case 'mobile':
//       return <Smartphone className={cls} />;
//     case 'database':
//       return <Database className={cls} />;
//     case 'apis':
//       return <Cpu className={cls} />;
//     default:
//       return <Wrench className={cls} />;
//   }
// }

// /**
//  * ============================================================================
//  * MAIN PORTFOLIO APPLICATION
//  * ============================================================================
//  */
// export default function App() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('');
//   const [scrolled, setScrolled] = useState(false);
//   const [heroMounted, setHeroMounted] = useState(false);
//   const [nycTab, setNycTab] = useState('live'); // 'live' | 'staging'
//   const [copiedField, setCopiedField] = useState(null);
//   const [photoError, setPhotoError] = useState(false);
//   const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

//   const heroRef = useRef(null);

//   // Trigger hero entrance animation on mount
//   useEffect(() => {
//     const id = requestAnimationFrame(() => setHeroMounted(true));
//     return () => cancelAnimationFrame(id);
//   }, []);

//   // Track scroll for sticky header & active nav link
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     window.addEventListener('scroll', onScroll, { passive: true });

//     const sectionIds = PORTFOLIO_DATA.navLinks.map((l) => l.id);
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) setActiveSection(entry.target.id);
//         });
//       },
//       { rootMargin: '-30% 0px -55% 0px' }
//     );

//     sectionIds.forEach((id) => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });

//     return () => {
//       window.removeEventListener('scroll', onScroll);
//       observer.disconnect();
//     };
//   }, []);

//   // Close mobile drawer on Escape
//   useEffect(() => {
//     const onKeyDown = (e) => {
//       if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
//     };
//     window.addEventListener('keydown', onKeyDown);
//     return () => window.removeEventListener('keydown', onKeyDown);
//   }, [menuOpen]);

//   // Smooth mouse-tracking radial spotlight on hero dot-grid
//   const handleHeroMouseMove = (e) => {
//     const rect = heroRef.current?.getBoundingClientRect();
//     if (!rect) return;
//     setSpotlight({
//       x: e.clientX - rect.left,
//       y: e.clientY - rect.top,
//       active: true,
//     });
//   };

//   const handleHeroMouseLeave = () => {
//     setSpotlight((prev) => ({ ...prev, active: false }));
//   };

//   // Smooth scroll navigation
//   const handleNavClick = (e, href) => {
//     e.preventDefault();
//     setMenuOpen(false);
//     const el = document.querySelector(href);
//     if (el) el.scrollIntoView({ behavior: 'smooth' });
//   };

//   // Copy to clipboard with instant "Copied!" feedback
//   const handleCopy = (field, text) => {
//     try {
//       navigator.clipboard.writeText(text);
//       setCopiedField(field);
//       setTimeout(() => setCopiedField(null), 2000);
//     } catch {
//       setCopiedField(null);
//     }
//   };

//   const activeNycSites =
//     nycTab === 'live'
//       ? PORTFOLIO_DATA.projects.nycSchools.liveSites
//       : PORTFOLIO_DATA.projects.nycSchools.stagingSites;

//   return (
//     <div className="min-h-screen w-full overflow-x-clip bg-[#09090b] text-zinc-100 selection:bg-[#10b981]/25 selection:text-[#10b981]">
//       {/* Global Typography, Dot-Grid, Marquee & Reduced Motion Styles */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap');

//         html {
//           scroll-behavior: smooth;
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
//           background-color: #09090b;
//         }

//         /* Core colors and sizes, independent of Tailwind config */
//         html, body, #root {
//           background: #09090b !important;
//           height: auto !important;
//           min-height: 100%;
//           margin: 0;
//         }
//         [class~="text-[#10b981]"] { color: #10b981; }
//         [class~="bg-[#09090b]"] { background-color: #09090b; }
//         [class~="bg-[#09090b]/95"] { background-color: rgba(9, 9, 11, 0.95); }
//         [class~="bg-[#09090b]/85"] { background-color: rgba(9, 9, 11, 0.85); }
//         [class~="bg-[#10b981]"] { background-color: #10b981; }
//         [class~="bg-[#111114]"] { background-color: #111114; }
//         [class~="bg-[#10b981]/10"] { background-color: rgba(16, 185, 129, 0.1); }
//         [class~="text-[#09090b]"] { color: #09090b; }
//         [class~="bg-[#0d0d10]"] { background-color: #0d0d10; }
//         [class~="bg-[#10b981]/80"] { background-color: rgba(16, 185, 129, 0.8); }
//         [class~="border-[#10b981]/30"] { border-color: rgba(16, 185, 129, 0.3); }
//         [class~="border-[#10b981]/25"] { border-color: rgba(16, 185, 129, 0.25); }
//         [class~="border-[#09090b]"] { border-color: #09090b; }
//         [class~="bg-[#10b981]/60"] { background-color: rgba(16, 185, 129, 0.6); }
//         [class~="hover:bg-[#34d399]"]:hover { background-color: #34d399; }
//         [class~="hover:border-[#10b981]/60"]:hover { border-color: rgba(16, 185, 129, 0.6); }
//         [class~="hover:text-[#10b981]"]:hover { color: #10b981; }
//         .group:hover [class~="group-hover:text-[#10b981]"] { color: #10b981; }
//         [class~="hover:border-[#10b981]/50"]:hover { border-color: rgba(16, 185, 129, 0.5); }
//         [class~="hover:bg-[#10b981]"]:hover { background-color: #10b981; }
//         [class~="hover:text-[#09090b]"]:hover { color: #09090b; }
//         [class~="max-w-[380px]"] { max-width: 380px; }
//         [class~="aspect-[4/5]"] { aspect-ratio: 4 / 5; }
//         @media (min-width: 640px) {
//           [class~="sm:max-w-[420px]"] { max-width: 420px; }
//         }
//         @media (min-width: 1024px) {
//           [class~="lg:max-w-none"] { max-width: none; }
//           [class~="lg:text-[4.5rem]"] { font-size: 4.5rem; }
//         }

//         /* Work timeline marker sits on the line, outside the card */
//         .timeline-dot { left: -31px; }
//         @media (min-width: 640px) {
//           .timeline-dot { left: -39px; }
//         }
//         [class~="h-[2px]"] { height: 2px; }
//         [class~="leading-[1.03]"] { line-height: 1.03; }
//         [class~="text-[11px]"] { font-size: 11px; }
//         @media (min-width: 640px) {
//           [class~="sm:text-xs"] { font-size: 0.75rem; }
//         }
//         @media (min-width: 1024px) {
//           [class~="lg:text-[2.5rem]"] { font-size: 2.5rem; }
//         }

//         .font-heading {
//           font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
//         }

//         .font-mono-tech {
//           font-family: 'JetBrains Mono', monospace;
//         }

//         a:focus-visible,
//         button:focus-visible {
//           outline: 2px solid #10b981;
//           outline-offset: 2px;
//         }

//         /* Subtle Architectural Dot-Grid for Hero */
//         .hero-dot-grid {
//           background-image: radial-gradient(rgba(255, 255, 255, 0.085) 1px, transparent 1px);
//           background-size: 24px 24px;
//         }

//         /* Hero Staggered Entrance */
//         .hero-stagger {
//           opacity: 0;
//           transform: translateY(16px);
//           transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
//                       transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
//         }
//         .hero-ready .hero-stagger {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* Scroll Reveal */
//         .reveal-item {
//           opacity: 0;
//           transform: translateY(20px);
//           transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
//                       transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
//         }
//         .reveal-item.reveal-visible {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* Seamless Infinite Dual-Track CSS Marquee */
//         @keyframes infiniteMarquee {
//           0% {
//             transform: translate3d(0, 0, 0);
//           }
//           100% {
//             transform: translate3d(-50%, 0, 0);
//           }
//         }
//         .marquee-track {
//           display: flex;
//           width: max-content;
//           animation: infiniteMarquee 68s linear infinite;
//           will-change: transform;
//         }
//         .marquee-container:hover .marquee-track {
//           animation-play-state: paused;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           html {
//             scroll-behavior: auto;
//           }
//           .hero-stagger,
//           .reveal-item {
//             transition: none !important;
//             transform: none !important;
//             opacity: 1 !important;
//           }
//           .marquee-track {
//             animation: none !important;
//           }
//           .animate-ping,
//           .animate-pulse {
//             animation: none !important;
//           }
//         }
//       `}</style>

//       {/* =====================================================================
//           1. STICKY NAVIGATION
//       ===================================================================== */}
//       <header
//         className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
//           scrolled
//             ? 'bg-[#09090b] border-b border-zinc-800/80'
//             : 'bg-[#09090b]/85 border-b border-zinc-800/60'
//         }`}
//       >
//         <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
//           {/* Left: Brand with subtle emerald status dot */}
//           <a
//             href="#top"
//             onClick={(e) => handleNavClick(e, '#top')}
//             className="flex items-center gap-2.5 group"
//           >
//             <span className="relative flex h-2.5 w-2.5 shrink-0">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-60" />
//               <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]" />
//             </span>
//             <span className="font-heading text-base font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
//               {PORTFOLIO_DATA.brand}
//             </span>
//           </a>

//           {/* Right: Desktop Navigation Links */}
//           <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
//             {PORTFOLIO_DATA.navLinks.map((link) => {
//               const isActive = activeSection === link.id;
//               return (
//                 <a
//                   key={link.id}
//                   href={link.href}
//                   onClick={(e) => handleNavClick(e, link.href)}
//                   className={`relative px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
//                     isActive
//                       ? 'text-zinc-100 bg-zinc-900'
//                       : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60'
//                   }`}
//                 >
//                   {link.label}
//                   {isActive && (
//                     <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#10b981] rounded-full" />
//                   )}
//                 </a>
//               );
//             })}
//           </nav>

//           {/* Mobile Menu Toggle */}
//           <button
//             type="button"
//             onClick={() => setMenuOpen((prev) => !prev)}
//             aria-expanded={menuOpen}
//             aria-controls="mobile-nav-drawer"
//             aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
//             className="md:hidden p-2 rounded-md bg-[#111114] border border-zinc-800/80 text-zinc-100 hover:border-zinc-700 transition-colors"
//           >
//             {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//           </button>
//         </div>

//         {/* Mobile Drawer / Dropdown */}
//         <div
//           id="mobile-nav-drawer"
//           className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-[#111114] border-b border-zinc-800/80 ${
//             menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-b-0'
//           }`}
//         >
//           <nav aria-label="Mobile Navigation" className="px-4 py-3 flex flex-col gap-1">
//             {PORTFOLIO_DATA.navLinks.map((link) => {
//               const isActive = activeSection === link.id;
//               return (
//                 <a
//                   key={link.id}
//                   href={link.href}
//                   onClick={(e) => handleNavClick(e, link.href)}
//                   className={`px-3 py-3 rounded-md text-sm font-medium flex items-center justify-between transition-colors ${
//                     isActive
//                       ? 'bg-[#10b981]/10 text-[#10b981]'
//                       : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
//                   }`}
//                 >
//                   <span>{link.label}</span>
//                   <ArrowUpRight className="w-4 h-4 opacity-60" />
//                 </a>
//               );
//             })}
//           </nav>
//         </div>
//       </header>

//       <main id="top">
//         {/* ===================================================================
//             2. HERO SECTION (Desktop 60/40 Split, Mobile Name First -> Photo)
//         =================================================================== */}
//         <section
//           ref={heroRef}
//           onMouseMove={handleHeroMouseMove}
//           onMouseLeave={handleHeroMouseLeave}
//           aria-label="Introduction"
//           className={`relative overflow-hidden border-b border-zinc-800/80 ${
//             heroMounted ? 'hero-ready' : ''
//           }`}
//         >
//           {/* Subtle Dot-Grid Background */}
//           <div className="absolute inset-0 hero-dot-grid pointer-events-none" />

//           {/* Smooth Mouse-Tracking Radial Spotlight */}
//           <div
//             className="pointer-events-none absolute inset-0 transition-opacity duration-300"
//             style={{
//               opacity: spotlight.active ? 1 : 0,
//               background: `radial-gradient(560px circle at ${spotlight.x}px ${spotlight.y}px, rgba(16, 185, 129, 0.085), transparent 65%)`,
//             }}
//           />

//           <div className="relative max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
//             <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 lg:gap-12 items-center">
//               {/* LEFT 60% (6 of 10 columns) */}
//               <div className="lg:col-span-6 flex flex-col items-start text-left">
//                 {/* Availability Badge */}
//                 <div
//                   className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111114] border border-zinc-800/80 mb-6"
//                   style={{ transitionDelay: '50ms' }}
//                 >
//                   <span className="relative flex h-2 w-2 shrink-0">
//                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
//                     <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
//                   </span>
//                   <span className="font-mono-tech text-[11px] sm:text-xs text-zinc-200">
//                     {PORTFOLIO_DATA.availabilityBadge}
//                   </span>
//                 </div>

//                 {/* Massive Bold Headline */}
//                 <h1
//                   className="hero-stagger font-heading font-bold tracking-tight text-zinc-100 leading-[1.03] text-4xl sm:text-6xl lg:text-[4.5rem]"
//                   style={{ transitionDelay: '120ms' }}
//                 >
//                   {PORTFOLIO_DATA.headline}
//                 </h1>

//                 {/* Crisp Intro */}
//                 <p
//                   className="hero-stagger mt-5 text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-xl"
//                   style={{ transitionDelay: '190ms' }}
//                 >
//                   {PORTFOLIO_DATA.intro}
//                 </p>

//                 {/* Primary (Emerald) & Secondary (Crisp Bordered) CTAs */}
//                 <div
//                   className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
//                   style={{ transitionDelay: '260ms' }}
//                 >
//                   <a
//                     href="#projects"
//                     onClick={(e) => handleNavClick(e, '#projects')}
//                     className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#10b981] text-[#09090b] font-semibold text-sm hover:bg-[#34d399] transition-colors duration-200"
//                   >
//                     <span>See my projects</span>
//                     <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
//                   </a>

//                   <a
//                     href={`mailto:${PORTFOLIO_DATA.contact.email}`}
//                     className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111114] border border-zinc-800/80 text-zinc-100 font-medium text-sm hover:border-[#10b981]/60 hover:text-[#10b981] transition-colors duration-200"
//                   >
//                     <Mail className="w-4 h-4 text-zinc-400 group-hover:text-[#10b981] transition-colors" />
//                     <span>Email me</span>
//                   </a>

//                   <a
//                     href={PORTFOLIO_DATA.contact.resumeUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111114] border border-zinc-800/80 text-zinc-100 font-medium text-sm hover:border-[#10b981]/60 hover:text-[#10b981] transition-colors duration-200"
//                   >
//                     <FileText className="w-4 h-4 text-zinc-400 group-hover:text-[#10b981] transition-colors" />
//                     <span>View resume</span>
//                   </a>
//                 </div>
//               </div>

//               {/* RIGHT 40% (4 of 10 columns) — Large Prominent Portrait Frame */}
//               <div
//                 className="hero-stagger lg:col-span-4 w-full flex justify-center lg:justify-end"
//                 style={{ transitionDelay: '200ms' }}
//               >
//                 <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none group">
//                   <div className="relative bg-[#111114] border border-zinc-800/80 rounded-xl overflow-hidden">
//                     {/* Top Architectural Frame Header */}
//                     <div className="px-4 py-2.5 border-b border-zinc-800/80 flex items-center justify-between">
//                       <span className="font-mono-tech text-[11px] tracking-wider text-zinc-400 flex items-center gap-2">
//                         <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
//                         {PORTFOLIO_DATA.locationShort}
//                       </span>
//                       <span className="font-mono-tech text-[11px] text-zinc-500">
//                         PORTRAIT
//                       </span>
//                     </div>

//                     {/* Portrait Container (object-cover object-top protects headroom) */}
//                     <div className="relative w-full aspect-[4/5] bg-[#0d0d10] overflow-hidden">
//                       {!photoError ? (
//                         <img
//                           src={PORTFOLIO_DATA.photo.src}
//                           alt={PORTFOLIO_DATA.photo.alt}
//                           onError={() => setPhotoError(true)}
//                           className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
//                         />
//                       ) : (
//                         /* Clean Architectural Fallback Avatar */
//                         <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
//                           <svg
//                             viewBox="0 0 120 120"
//                             className="w-28 h-28 mb-4"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             aria-hidden="true"
//                           >
//                             <rect
//                               x="4"
//                               y="4"
//                               width="112"
//                               height="112"
//                               rx="16"
//                               fill="#111114"
//                               stroke="#27272a"
//                               strokeWidth="2"
//                             />
//                             <path d="M24 96 L96 24" stroke="#27272a" strokeWidth="1" />
//                             <text
//                               x="60"
//                               y="72"
//                               textAnchor="middle"
//                               fill="#10b981"
//                               fontFamily="JetBrains Mono, monospace"
//                               fontSize="36"
//                               fontWeight="600"
//                             >
//                               SV
//                             </text>
//                           </svg>
//                           <p className="font-heading font-bold text-lg text-zinc-100">
//                             {PORTFOLIO_DATA.headline}
//                           </p>
//                           <p className="font-mono-tech text-xs text-zinc-400 mt-1">
//                             Full Stack Developer
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ===================================================================
//             3. SMOOTH ENDLESS SKILLS MARQUEE
//         =================================================================== */}
//         <section
//           aria-label="Core Technologies"
//           className="bg-[#111114] border-b border-zinc-800/80 py-3.5 overflow-hidden marquee-container"
//         >
//           <div className="marquee-track">
//             {[0, 1].map((trackIdx) => (
//               <div
//                 key={trackIdx}
//                 aria-hidden={trackIdx === 1}
//                 className="flex items-center shrink-0"
//               >
//                 {[...PORTFOLIO_DATA.marqueeSkills, ...PORTFOLIO_DATA.marqueeSkills].map((skill, idx) => (
//                   <div key={`${trackIdx}-${idx}`} className="flex items-center shrink-0">
//                     <span className="font-mono-tech text-xs sm:text-sm text-zinc-400 hover:text-zinc-100 transition-colors px-5 whitespace-nowrap">
//                       {skill}
//                     </span>
//                     <span className="w-1 h-1 rounded-full bg-[#10b981]/80 shrink-0" />
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* ===================================================================
//             4. ABOUT & EDUCATION SECTION (#about)
//         =================================================================== */}
//         <section
//           id="about"
//           aria-labelledby="about-heading"
//           className="py-20 sm:py-24 border-b border-zinc-800/80"
//         >
//           <div className="max-w-6xl mx-auto px-4 sm:px-8">
//             <Reveal>
//               <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
//                 <Terminal className="w-3.5 h-3.5" />
//                 <span>01 / About & Education</span>
//               </div>
//               <h2
//                 id="about-heading"
//                 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-8"
//               >
//                 Background
//               </h2>
//             </Reveal>

//             {/* Professional Summary + Quick Info Strip */}
//             <Reveal delay={60}>
//               <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-4xl">
//                 {PORTFOLIO_DATA.about.summary}
//               </p>

//               <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="bg-[#111114] border border-zinc-800/80 rounded-lg p-4">
//                   <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-1.5">
//                     <MapPin className="w-3.5 h-3.5 text-[#10b981]" />
//                     Location
//                   </span>
//                   <p className="text-sm font-medium text-zinc-100">{PORTFOLIO_DATA.location}</p>
//                 </div>

//                 <div className="bg-[#111114] border border-zinc-800/80 rounded-lg p-4">
//                   <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-1.5">
//                     <Briefcase className="w-3.5 h-3.5 text-[#10b981]" />
//                     Availability
//                   </span>
//                   <p className="text-sm font-medium text-zinc-100">
//                     {PORTFOLIO_DATA.availability}
//                   </p>
//                 </div>
//               </div>
//             </Reveal>

//             {/* Education Cards (Clean 2-Column Grid) */}
//             <Reveal delay={120}>
//               <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {PORTFOLIO_DATA.about.education.map((edu) => (
//                   <div
//                     key={edu.degree}
//                     className="bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-6 transition-colors"
//                   >
//                     <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
//                       <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-zinc-400">
//                         <GraduationCap className="w-3.5 h-3.5 text-[#10b981]" />
//                         {edu.period}
//                       </span>
//                       <span
//                         className={`font-mono-tech text-xs px-2.5 py-0.5 rounded border ${
//                           edu.highlight
//                             ? 'bg-[#10b981]/10 border-[#10b981]/30 text-[#10b981] font-medium'
//                             : 'bg-[#09090b] border-zinc-800/80 text-zinc-300'
//                         }`}
//                       >
//                         {edu.cgpa}
//                       </span>
//                     </div>
//                     <h3 className="font-heading font-bold text-lg text-zinc-100">
//                       {edu.degree}
//                     </h3>
//                     <p className="text-sm text-zinc-400 mt-1">{edu.institution}</p>
//                   </div>
//                 ))}
//               </div>
//             </Reveal>
//           </div>
//         </section>

//         {/* ===================================================================
//             5. PROJECTS SECTION (#projects) — EXACT ORDER
//         =================================================================== */}
//         <section
//           id="projects"
//           aria-labelledby="projects-heading"
//           className="py-20 sm:py-24 border-b border-zinc-800/80"
//         >
//           <div className="max-w-6xl mx-auto px-4 sm:px-8">
//             <Reveal>
//               <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
//                 <Terminal className="w-3.5 h-3.5" />
//                 <span>02 / Projects</span>
//               </div>
//               <h2
//                 id="projects-heading"
//                 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-12"
//               >
//                 Selected Work
//               </h2>
//             </Reveal>

//             <div className="space-y-6">
//               {/* 01. LEARN WITH SARTHAK — Full-Width Featured Spotlight Card */}
//               <Reveal>
//                 <article className="bg-[#111114] border border-zinc-800/80 hover:border-[#10b981]/50 rounded-xl p-7 sm:p-10 lg:p-12 transition-colors duration-300">
//                   <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
//                     <div className="flex flex-wrap items-center gap-3">
//                       <span className="font-mono-tech text-xs text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/25 px-3 py-1 rounded-full">
//                         {PORTFOLIO_DATA.projects.featured.index} · Featured Project
//                       </span>

//                       {/* Amber Status Badge with Pulsing Dot */}
//                       <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
//                         <span className="relative flex h-2 w-2 shrink-0">
//                           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
//                           <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
//                         </span>
//                         <span>{PORTFOLIO_DATA.projects.featured.status}</span>
//                       </span>
//                     </div>

//                     <a
//                       href={PORTFOLIO_DATA.projects.featured.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#10b981] text-[#09090b] font-semibold text-xs hover:bg-[#34d399] transition-colors"
//                     >
//                       <span>{PORTFOLIO_DATA.projects.featured.ctaLabel}</span>
//                       <ArrowUpRight className="w-3.5 h-3.5" />
//                     </a>
//                   </div>

//                   <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
//                     <div className="lg:col-span-7">
//                       <h3 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.5rem] text-zinc-100 tracking-tight mb-3">
//                         {PORTFOLIO_DATA.projects.featured.title}
//                       </h3>
//                       <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
//                         {PORTFOLIO_DATA.projects.featured.description}
//                       </p>
//                     </div>

//                     <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
//                       {PORTFOLIO_DATA.projects.featured.stack.map((tech) => (
//                         <span
//                           key={tech}
//                           className="font-mono-tech text-xs px-3 py-1.5 rounded-md bg-[#09090b] border border-zinc-800/80 text-zinc-200"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </article>
//               </Reveal>

//               {/* 02. Myrris.com — CRM Platform */}
//               <Reveal delay={60}>
//                 <article className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
//                   <div>
//                     <div className="flex items-center justify-between gap-3 mb-5">
//                       <span className="font-mono-tech text-xs text-zinc-400">
//                         {PORTFOLIO_DATA.projects.myrris.index} /{' '}
//                         {PORTFOLIO_DATA.projects.myrris.category}
//                       </span>
//                       <a
//                         href={PORTFOLIO_DATA.projects.myrris.url}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-zinc-100 text-[#09090b] font-semibold text-xs hover:bg-[#10b981] transition-colors"
//                       >
//                         <span>{PORTFOLIO_DATA.projects.myrris.ctaLabel}</span>
//                         <ArrowUpRight className="w-3.5 h-3.5" />
//                       </a>
//                     </div>

//                     <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
//                       {PORTFOLIO_DATA.projects.myrris.title}
//                     </h3>
//                     <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
//                       {PORTFOLIO_DATA.projects.myrris.description}
//                     </p>
//                   </div>

//                   <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
//                     {PORTFOLIO_DATA.projects.myrris.stack.map((tech) => (
//                       <span
//                         key={tech}
//                         className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>
//                 </article>
//               </Reveal>

//               {/* 03. NYC SCHOOL WEBSITES — Full-Width Structured Showcase */}
//               <Reveal delay={100}>
//                 <article className="bg-[#111114] border border-zinc-800/80 rounded-xl overflow-hidden">
//                   <div className="p-7 sm:p-9 border-b border-zinc-800/80">
//                     <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
//                       <span className="font-mono-tech text-xs text-[#10b981]">
//                         {PORTFOLIO_DATA.projects.nycSchools.index} /{' '}
//                         {PORTFOLIO_DATA.projects.nycSchools.category}
//                       </span>
//                       <div className="flex flex-wrap gap-2">
//                         {PORTFOLIO_DATA.projects.nycSchools.stack.map((tech) => (
//                           <span
//                             key={tech}
//                             className="font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     <h3 className="font-heading font-bold text-2xl sm:text-3xl text-zinc-100 mb-3">
//                       {PORTFOLIO_DATA.projects.nycSchools.title}
//                     </h3>
//                     <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-4xl">
//                       {PORTFOLIO_DATA.projects.nycSchools.subtitle}
//                     </p>

//                     {/* Interactive Filter Tabs */}
//                     <div
//                       role="tablist"
//                       aria-label="NYC School Websites Filter"
//                       className="mt-7 inline-flex flex-wrap p-1 rounded-lg bg-[#09090b] border border-zinc-800/80 gap-1"
//                     >
//                       <button
//                         type="button"
//                         role="tab"
//                         aria-selected={nycTab === 'live'}
//                         onClick={() => setNycTab('live')}
//                         className={`px-4 py-2 rounded-md font-mono-tech text-xs font-medium transition-colors ${
//                           nycTab === 'live'
//                             ? 'bg-[#10b981] text-[#09090b]'
//                             : 'text-zinc-400 hover:text-zinc-100'
//                         }`}
//                       >
//                         Live ({PORTFOLIO_DATA.projects.nycSchools.liveSites.length})
//                       </button>
//                       <button
//                         type="button"
//                         role="tab"
//                         aria-selected={nycTab === 'staging'}
//                         onClick={() => setNycTab('staging')}
//                         className={`px-4 py-2 rounded-md font-mono-tech text-xs font-medium transition-colors ${
//                           nycTab === 'staging'
//                             ? 'bg-[#10b981] text-[#09090b]'
//                             : 'text-zinc-400 hover:text-zinc-100'
//                         }`}
//                       >
//                         Staging ({PORTFOLIO_DATA.projects.nycSchools.stagingSites.length})
//                       </button>
//                     </div>
//                   </div>

//                   {/* Responsive Directory Grid of Clickable Links */}
//                   <div className="p-5 sm:p-7 bg-[#09090b]">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
//                       {activeNycSites.map((site) => (
//                         <a
//                           key={site.url}
//                           href={site.url}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="group p-3.5 rounded-lg bg-[#111114] border border-zinc-800/80 hover:border-[#10b981]/50 flex items-center justify-between gap-3 transition-colors"
//                         >
//                           <div className="min-w-0">
//                             <p className="text-sm font-medium text-zinc-100 group-hover:text-[#10b981] transition-colors truncate">
//                               {site.name}
//                             </p>
//                             <p className="font-mono-tech text-[11px] text-zinc-500 truncate mt-0.5">
//                               {site.domain}
//                             </p>
//                           </div>
//                           <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#10b981] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                         </a>
//                       ))}
//                     </div>
//                   </div>
//                 </article>
//               </Reveal>

//               {/* 04 & 05: MOBILE APPS */}
//               <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
//                 {/* 04. PincodeKart */}
//                 <Reveal className="lg:col-span-7" delay={60}>
//                   <article className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
//                     <div>
//                       <div className="flex items-center justify-between gap-3 mb-5">
//                         <span className="font-mono-tech text-xs text-zinc-400">
//                           {PORTFOLIO_DATA.projects.pincodeKart.index} /{' '}
//                           {PORTFOLIO_DATA.projects.pincodeKart.category}
//                         </span>
//                       </div>

//                       <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
//                         {PORTFOLIO_DATA.projects.pincodeKart.title}
//                       </h3>
//                       <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
//                         {PORTFOLIO_DATA.projects.pincodeKart.description}
//                       </p>
//                     </div>

//                     <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
//                       {PORTFOLIO_DATA.projects.pincodeKart.stack.map((tech) => (
//                         <span
//                           key={tech}
//                           className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </article>
//                 </Reveal>

//                 {/* 05. Food Delivery */}
//                 <Reveal className="lg:col-span-5" delay={120}>
//                   <article className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
//                     <div>
//                       <div className="flex items-center justify-between gap-3 mb-5">
//                         <span className="font-mono-tech text-xs text-zinc-400">
//                           {PORTFOLIO_DATA.projects.foodDelivery.index} /{' '}
//                           {PORTFOLIO_DATA.projects.foodDelivery.category}
//                         </span>
//                       </div>

//                       <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
//                         {PORTFOLIO_DATA.projects.foodDelivery.title}
//                       </h3>
//                       <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
//                         {PORTFOLIO_DATA.projects.foodDelivery.description}
//                       </p>
//                     </div>

//                     <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
//                       {PORTFOLIO_DATA.projects.foodDelivery.stack.map((tech) => (
//                         <span
//                           key={tech}
//                           className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </article>
//                 </Reveal>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ===================================================================
//             6. WORK EXPERIENCE SECTION (#work)
//         =================================================================== */}
//         <section
//           id="work"
//           aria-labelledby="work-heading"
//           className="py-20 sm:py-24 border-b border-zinc-800/80"
//         >
//           <div className="max-w-6xl mx-auto px-4 sm:px-8">
//             <Reveal>
//               <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
//                 <Terminal className="w-3.5 h-3.5" />
//                 <span>03 / Work</span>
//               </div>
//               <h2
//                 id="work-heading"
//                 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-12"
//               >
//                 Work Experience
//               </h2>
//             </Reveal>

//             <div className="relative pl-6 sm:pl-8 border-l border-zinc-800/80 space-y-6">
//               {PORTFOLIO_DATA.work.map((job, idx) => (
//                 <Reveal key={`${job.company}-${job.period}`} delay={idx * 90}>
//                   <article className="relative bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-6 sm:p-8 transition-colors duration-300">
//                     {/* Emerald Timeline Marker */}
//                     <span
//                       className={`timeline-dot absolute top-8 w-3 h-3 rounded-full border-2 border-[#09090b] ${
//                         job.current ? 'bg-[#10b981]' : 'bg-[#10b981]/60'
//                       }`}
//                     />

//                     <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-5">
//                       <div>
//                         <h3 className="font-heading font-bold text-xl sm:text-2xl text-zinc-100">
//                           {job.role}
//                         </h3>
//                         <p className="text-sm sm:text-base font-medium text-[#10b981] mt-0.5">
//                           {job.company}
//                         </p>
//                       </div>
//                       <span className="font-mono-tech text-xs px-3 py-1 rounded-md bg-[#09090b] border border-zinc-800/80 text-zinc-400 self-start shrink-0">
//                         {job.period}
//                       </span>
//                     </div>

//                     <ul className="space-y-2.5">
//                       {job.points.map((point) => (
//                         <li
//                           key={point}
//                           className="flex items-start gap-3 text-sm sm:text-base text-zinc-400 leading-relaxed"
//                         >
//                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#10b981]/80 shrink-0" />
//                           <span>{point}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </article>
//                 </Reveal>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ===================================================================
//             7. SKILLS SECTION (#skills) — Clean Categorized Grid
//         =================================================================== */}
//         <section
//           id="skills"
//           aria-labelledby="skills-heading"
//           className="py-20 sm:py-24 border-b border-zinc-800/80"
//         >
//           <div className="max-w-6xl mx-auto px-4 sm:px-8">
//             <Reveal>
//               <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
//                 <Terminal className="w-3.5 h-3.5" />
//                 <span>04 / Skills</span>
//               </div>
//               <h2
//                 id="skills-heading"
//                 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-12"
//               >
//                 Technical Stack
//               </h2>
//             </Reveal>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {PORTFOLIO_DATA.skillGroups.map((group, idx) => (
//                 <Reveal key={group.category} delay={idx * 45}>
//                   <div className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-5 transition-colors">
//                     <div className="flex items-center gap-2 mb-4 pb-3 border-b border-zinc-800/80">
//                       <SkillCategoryIcon type={group.icon} />
//                       <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-zinc-100">
//                         {group.category}
//                       </h3>
//                     </div>

//                     <div className="flex flex-wrap gap-2">
//                       {group.items.map((item) => (
//                         <span
//                           key={item}
//                           className="px-2.5 py-1 rounded-md bg-[#09090b] border border-zinc-800/80 text-xs sm:text-sm text-zinc-400 hover:border-[#10b981]/50 hover:text-zinc-100 transition-colors cursor-default"
//                         >
//                           {item}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </Reveal>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ===================================================================
//             8. CONTACT SECTION & FOOTER (#contact)
//         =================================================================== */}
//         <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
//           <div className="max-w-6xl mx-auto px-4 sm:px-8">
//             <Reveal>
//               <div className="bg-[#111114] border border-zinc-800/80 rounded-2xl p-7 sm:p-12">
//                 <div className="max-w-2xl">
//                   <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
//                     <Terminal className="w-3.5 h-3.5" />
//                     <span>05 / Contact</span>
//                   </div>
//                   <h2
//                     id="contact-heading"
//                     className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-zinc-100 mb-4"
//                   >
//                     Let&apos;s build something together.
//                   </h2>
//                   <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
//                     Available for full-time roles and freelance projects in{' '}
//                     {PORTFOLIO_DATA.availability}.
//                   </p>
//                 </div>

//                 {/* Contact Cards Grid */}
//                 <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {/* Email */}
//                   <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
//                     <div className="min-w-0">
//                       <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
//                         Email
//                       </span>
//                       <a
//                         href={`mailto:${PORTFOLIO_DATA.contact.email}`}
//                         className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
//                       >
//                         {PORTFOLIO_DATA.contact.email}
//                       </a>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleCopy('email', PORTFOLIO_DATA.contact.email)}
//                       aria-label="Copy email address"
//                       className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-zinc-100 hover:border-[#10b981]/60 transition-colors"
//                     >
//                       {copiedField === 'email' ? (
//                         <>
//                           <Check className="w-3.5 h-3.5 text-[#10b981]" />
//                           <span className="text-[#10b981]">Copied!</span>
//                         </>
//                       ) : (
//                         <>
//                           <Copy className="w-3.5 h-3.5" />
//                           <span>Copy</span>
//                         </>
//                       )}
//                     </button>
//                   </div>

//                   {/* Phone */}
//                   <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
//                     <div className="min-w-0">
//                       <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
//                         Phone
//                       </span>
//                       <a
//                         href={PORTFOLIO_DATA.contact.phoneHref}
//                         className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
//                       >
//                         {PORTFOLIO_DATA.contact.phoneDisplay}
//                       </a>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => handleCopy('phone', PORTFOLIO_DATA.contact.phoneDisplay)}
//                       aria-label="Copy phone number"
//                       className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-zinc-100 hover:border-[#10b981]/60 transition-colors"
//                     >
//                       {copiedField === 'phone' ? (
//                         <>
//                           <Check className="w-3.5 h-3.5 text-[#10b981]" />
//                           <span className="text-[#10b981]">Copied!</span>
//                         </>
//                       ) : (
//                         <>
//                           <Copy className="w-3.5 h-3.5" />
//                           <span>Copy</span>
//                         </>
//                       )}
//                     </button>
//                   </div>

//                   {/* LinkedIn */}
//                   <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
//                     <div className="min-w-0">
//                       <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
//                         LinkedIn
//                       </span>
//                       <a
//                         href={PORTFOLIO_DATA.contact.linkedinUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
//                       >
//                         {PORTFOLIO_DATA.contact.linkedinDisplay}
//                       </a>
//                     </div>
//                     <a
//                       href={PORTFOLIO_DATA.contact.linkedinUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label="Open LinkedIn profile"
//                       className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-[#10b981] hover:border-[#10b981]/60 transition-colors"
//                     >
//                       <Linkedin className="w-3.5 h-3.5" />
//                       <span>Open</span>
//                     </a>
//                   </div>

//                   {/* GitHub */}
//                   <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
//                     <div className="min-w-0">
//                       <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
//                         GitHub
//                       </span>
//                       <a
//                         href={PORTFOLIO_DATA.contact.githubUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
//                       >
//                         {PORTFOLIO_DATA.contact.githubDisplay}
//                       </a>
//                     </div>
//                     <a
//                       href={PORTFOLIO_DATA.contact.githubUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label="Open GitHub profile"
//                       className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-[#10b981] hover:border-[#10b981]/60 transition-colors"
//                     >
//                       <Github className="w-3.5 h-3.5" />
//                       <span>Open</span>
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </Reveal>

//             {/* Footer */}
//             <footer className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono-tech text-xs text-zinc-500">
//               <span>{PORTFOLIO_DATA.headline}</span>
//               <span>{PORTFOLIO_DATA.location}</span>
//             </footer>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }


import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  Mail,
  Menu,
  X,
  Copy,
  Check,
  MapPin,
  GraduationCap,
  Briefcase,
  Terminal,
  Smartphone,
  Globe,
  Code2,
  Database,
  Wrench,
  Linkedin,
  Github,
  FileText,
  Cpu,
} from 'lucide-react';

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA
 * Easily extractable into `src/lib/data.js` for standalone Vite builds.
 * ============================================================================
 */
const PORTFOLIO_DATA = {
  brand: 'Sarthak Vijay',
  availabilityBadge: 'Available for roles · Jaipur, Delhi NCR & Remote',
  headline: 'Sarthak Vijay',
  intro:
    'Full Stack & React Native Developer — building MERN web apps, mobile apps, and 50+ production Webflow sites.',
  location: 'Jaipur, Rajasthan, India',
  locationShort: 'JAIPUR, IN',
  availability: 'Jaipur, Gurgaon, Noida, Delhi, or Remote',
  photo: {
    src: '/photo.jpg',
    alt: 'Sarthak Vijay in a dark suit and white shirt',
  },
  navLinks: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  marqueeSkills: [
    'React.js',
    'Next.js',
    'React Native',
    'TypeScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Webflow CMS',
    'GraphQL',
    'Apollo Client',
    'Zustand',
    'Redux Toolkit',
    'REST APIs',
    'SQL',
    'Git',
  ],
  about: {
    summary:
      'Full Stack Developer with 1.5+ years of experience delivering responsive web and mobile applications with React.js, Next.js, React Native, Node.js, Express.js and MongoDB. Designed, built and launched Myrris.com, a live CRM platform, end to end: frontend, REST APIs and database. Shipped 50+ production websites for US clients, with a strong focus on speed, SEO and accessibility.',
    education: [
      {
        degree: 'Master of Computer Applications (MCA)',
        institution: 'JECRC University, Jaipur',
        period: '2024–2026',
        cgpa: 'CGPA: 7.95',
        highlight: true,
      },
      {
        degree: 'Bachelor of Computer Applications (BCA)',
        institution: 'Poornima University, Jaipur',
        period: '2021–2024',
        cgpa: 'CGPA: 7.13',
        highlight: false,
      },
    ],
  },
  projects: {
    aaravTraders: {
      index: '01',
      title: 'Aarav Traders',
      category: 'E-commerce Website',
      description:
        'Full stack online store with a draggable 3D product showcase, search, wishlist, coupons, login, checkout and order history. Prices and stock are verified on the server before every order.',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      image: "/images/aarav-traders.webp",
      url: 'https://aarav-traders.vercel.app/',
      githubUrl: '',
    },
    featured: {
      index: '02',
      title: 'Learn with Sarthak',
      status: 'Under Development',
      description: 'Education website with AI learning built on the MERN stack.',
      stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      url: 'https://client-teal-five-72.vercel.app',
      ctaLabel: 'View Live Preview',
    },
    pincodeKart: {
      index: '05',
      title: 'PincodeKart',
      category: 'Mobile App',
      description:
        'E-commerce mobile app with search, filters, cart, wishlist, and OTP-based authentication.',
      stack: ['React Native CLI', 'TypeScript', 'GraphQL', 'Zustand'],
    },
    myrris: {
      index: '03',
      title: 'Myrris.com — CRM Platform',
      category: 'Full Stack Web App',
      description:
        'Live CRM platform built end to end with reusable React.js/Next.js frontend, Node.js/Express.js REST APIs, lead tracking, follow-ups, sales pipeline dashboards, and secure sign-in.',
      stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Material UI'],
      url: 'https://myrris.com/',
      ctaLabel: 'Live Site',
    },
    foodDelivery: {
      index: '06',
      title: 'Food Delivery',
      category: 'Cross-Platform Mobile',
      description: 'Cross-platform ordering app with order tracking.',
      stack: ['React Native', 'Redux', 'REST API'],
    },
    nycSchools: {
      index: '04',
      title: 'NYC School Websites',
      category: 'Webflow Production',
      subtitle:
        '50+ responsive production websites built and launched in Webflow for New York City public schools and education organizations.',
      stack: ['Webflow CMS', 'HTML5', 'CSS3', 'JavaScript'],
      liveSites: [
        { name: 'P.S. 094 Henry Longfellow', domain: 'ps94k.org', url: 'https://www.ps94k.org/' },
        { name: 'Dr. Jacqueline Peek-Davis Elementary', domain: 'ps12.org', url: 'https://www.ps12.org/' },
        { name: 'P.S. 399 Stanley Eugene Clark', domain: 'ps399k.org', url: 'https://www.ps399k.org/' },
        { name: '11X121', domain: 'ps121x.org', url: 'https://www.ps121x.org' },
        { name: '06M468', domain: 'hshcs.nyc', url: 'https://www.hshcs.nyc' },
        { name: '09X412', domain: 'bxhsb.org', url: 'https://www.bxhsb.org' },
        { name: '07X030', domain: 'ps30xwilton.org', url: 'https://www.ps30xwilton.org' },
        { name: '32K552', domain: 'aupenyc.com', url: 'http://aupenyc.com' },
        { name: '14K477', domain: 'ew-sa.org', url: 'https://www.ew-sa.org' },
        { name: 'NYCOCS', domain: 'nyccommunityschools.org', url: 'https://www.nyccommunityschools.org' },
        { name: '02Z129', domain: 'd2-3kpkcenters.org', url: 'http://d2-3kpkcenters.org' },
        { name: '17K091', domain: 'ps91bk.org', url: 'https://ps91bk.org' },
        { name: '21K225', domain: 'ps225.org', url: 'https://www.ps225.org' },
        { name: '11X041', domain: 'ps41x.org', url: 'https://www.ps41x.org' },
        { name: '02M296', domain: 'hshm.school', url: 'https://www.hshm.school' },
      ],
      stagingSites: [
        { name: 'NYC Community Schools', domain: 'nycocs.webflow.io', url: 'https://nycocs.webflow.io/' },
        { name: 'M.S. 662 Liberty Avenue', domain: 'ms662-liberty-avenue.webflow.io', url: 'https://ms662-liberty-avenue.webflow.io/' },
        { name: '32K545', domain: 'ebchs-for-public-school.webflow.io', url: 'https://ebchs-for-public-school.webflow.io' },
        { name: '30Q166', domain: 'p-s-166-henry-gradstein.webflow.io', url: 'https://p-s-166-henry-gradstein.webflow.io' },
        { name: '08X014', domain: 'p-s-014-senator-john-calandra.webflow.io', url: 'https://p-s-014-senator-john-calandra.webflow.io' },
        { name: '17K006', domain: 'ps6-naca.webflow.io', url: 'https://ps6-naca.webflow.io' },
        { name: '07X018', domain: 'ps18bronx.webflow.io', url: 'https://ps18bronx.webflow.io' },
      ],
    },
  },
  work: [
    {
      role: 'Tech Specialist (Webflow and Frontend)',
      company: 'Dashboard Doctor, Jaipur',
      period: 'Sep 2025 – Present',
      current: true,
      points: [
        'Build and maintain responsive production websites for clients in India and the US using Webflow, HTML5, CSS3 and JavaScript.',
        'Translate client designs into pixel-accurate, mobile-friendly pages with custom animations and interactions.',
        'Write custom JavaScript for frontend integrations and optimize page speed, SEO and accessibility on live sites.',
        'Own client change requests from intake to sign-off, including CMS collections, dynamic pages and navigation.',
      ],
    },
    {
      role: 'React Native Developer',
      company: 'PincodeKart, Jaipur',
      period: 'Apr 2025 – Jul 2025',
      current: false,
      points: [
        'Developed mobile app screens and features for Android and iOS with React Native and reusable UI components.',
        'Integrated GraphQL (Apollo Client) and REST APIs to power app data.',
        'Implemented OTP-based user authentication.',
        'Managed global app state with Zustand and persisted local data with AsyncStorage.',
        'Diagnosed and fixed bugs and improved app performance on both platforms, using Git and GitHub.',
      ],
    },
    {
      role: 'MERN Stack Developer Intern',
      company: 'GIP Technologies',
      period: 'May 2023 – Nov 2023',
      current: false,
      points: [
        'Developed practical full stack web projects using MongoDB, Express.js, React.js and Node.js.',
        'Built React.js frontend components and connected them to Node.js and Express.js backend APIs.',
      ],
    },
  ],
  skillGroups: [
    {
      category: 'Languages',
      icon: 'languages',
      items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend',
      icon: 'frontend',
      items: ['React.js', 'Next.js', 'Responsive Design'],
    },
    {
      category: 'Mobile & CMS',
      icon: 'mobile',
      items: [
        'React Native',
        'Expo & EAS',
        'Reanimated',
        'Gesture Handler',
        'React Navigation',
        'Webflow CMS',
      ],
    },
    {
      category: 'Backend & Database',
      icon: 'database',
      items: ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'Firebase'],
    },
    {
      category: 'APIs & State',
      icon: 'apis',
      items: [
        'REST APIs',
        'GraphQL',
        'Apollo Client',
        'Zustand',
        'Redux Toolkit',
        'AsyncStorage',
      ],
    },
    {
      category: 'Tools',
      icon: 'tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Chrome DevTools'],
    },
  ],
  contact: {
    email: 'Sarthakvj07@gmail.com',
    phoneDisplay: '+91 70144 61153',
    phoneHref: 'tel:+917014461153',
    linkedinDisplay: 'linkedin.com/in/sarthakvijayvargiya',
    linkedinUrl: 'https://www.linkedin.com/in/sarthakvijayvargiya',
    githubDisplay: 'github.com/sarthakvijayy',
    githubUrl: 'https://github.com/sarthakvijayy',
    resumeUrl: '/Sarthak_Vijay_Resume.pdf',
  },
};

/**
 * ============================================================================
 * SCROLL-TRIGGERED REVEAL COMPONENT
 * Uses IntersectionObserver; respects prefers-reduced-motion via CSS.
 * ============================================================================
 */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-item ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Renders crisp icons for each skill category
 */
function SkillCategoryIcon({ type }) {
  const cls = 'w-4 h-4 text-[#10b981]';
  switch (type) {
    case 'languages':
      return <Code2 className={cls} />;
    case 'frontend':
      return <Globe className={cls} />;
    case 'mobile':
      return <Smartphone className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'apis':
      return <Cpu className={cls} />;
    default:
      return <Wrench className={cls} />;
  }
}

/**
 * ============================================================================
 * MAIN PORTFOLIO APPLICATION
 * ============================================================================
 */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [heroMounted, setHeroMounted] = useState(false);
  const [nycTab, setNycTab] = useState('live'); // 'live' | 'staging'
  const [copiedField, setCopiedField] = useState(null);
  const [photoError, setPhotoError] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const heroRef = useRef(null);

  // Trigger hero entrance animation on mount
  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Track scroll for sticky header & active nav link
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = PORTFOLIO_DATA.navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Smooth mouse-tracking radial spotlight on hero dot-grid
  const handleHeroMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleHeroMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  // Smooth scroll navigation
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Copy to clipboard with instant "Copied!" feedback
  const handleCopy = (field, text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const activeNycSites =
    nycTab === 'live'
      ? PORTFOLIO_DATA.projects.nycSchools.liveSites
      : PORTFOLIO_DATA.projects.nycSchools.stagingSites;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#09090b] text-zinc-100 selection:bg-[#10b981]/25 selection:text-[#10b981]">
      {/* Global Typography, Dot-Grid, Marquee & Reduced Motion Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap');

        html {
          scroll-behavior: smooth;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #09090b;
        }

        /* Core colors and sizes, independent of Tailwind config */
        html, body, #root {
          background: #09090b !important;
          height: auto !important;
          min-height: 100%;
          margin: 0;
        }
        [class~="text-[#10b981]"] { color: #10b981; }
        [class~="bg-[#09090b]"] { background-color: #09090b; }
        [class~="bg-[#09090b]/95"] { background-color: rgba(9, 9, 11, 0.95); }
        [class~="bg-[#09090b]/85"] { background-color: rgba(9, 9, 11, 0.85); }
        [class~="bg-[#10b981]"] { background-color: #10b981; }
        [class~="bg-[#111114]"] { background-color: #111114; }
        [class~="bg-[#10b981]/10"] { background-color: rgba(16, 185, 129, 0.1); }
        [class~="text-[#09090b]"] { color: #09090b; }
        [class~="bg-[#0d0d10]"] { background-color: #0d0d10; }
        [class~="bg-[#10b981]/80"] { background-color: rgba(16, 185, 129, 0.8); }
        [class~="border-[#10b981]/30"] { border-color: rgba(16, 185, 129, 0.3); }
        [class~="border-[#10b981]/25"] { border-color: rgba(16, 185, 129, 0.25); }
        [class~="border-[#09090b]"] { border-color: #09090b; }
        [class~="bg-[#10b981]/60"] { background-color: rgba(16, 185, 129, 0.6); }
        [class~="hover:bg-[#34d399]"]:hover { background-color: #34d399; }
        [class~="hover:border-[#10b981]/60"]:hover { border-color: rgba(16, 185, 129, 0.6); }
        [class~="hover:text-[#10b981]"]:hover { color: #10b981; }
        .group:hover [class~="group-hover:text-[#10b981]"] { color: #10b981; }
        [class~="hover:border-[#10b981]/50"]:hover { border-color: rgba(16, 185, 129, 0.5); }
        [class~="hover:bg-[#10b981]"]:hover { background-color: #10b981; }
        [class~="hover:text-[#09090b]"]:hover { color: #09090b; }
        [class~="max-w-[380px]"] { max-width: 380px; }
        [class~="aspect-[4/5]"] { aspect-ratio: 4 / 5; }
        @media (min-width: 640px) {
          [class~="sm:max-w-[420px]"] { max-width: 420px; }
        }
        @media (min-width: 1024px) {
          [class~="lg:max-w-none"] { max-width: none; }
          [class~="lg:text-[4.5rem]"] { font-size: 4.5rem; }
        }

        /* Work timeline marker sits on the line, outside the card */
        .timeline-dot { left: -31px; }
        @media (min-width: 640px) {
          .timeline-dot { left: -39px; }
        }
        [class~="h-[2px]"] { height: 2px; }
        [class~="leading-[1.03]"] { line-height: 1.03; }
        [class~="text-[11px]"] { font-size: 11px; }
        @media (min-width: 640px) {
          [class~="sm:text-xs"] { font-size: 0.75rem; }
        }
        @media (min-width: 1024px) {
          [class~="lg:text-[2.5rem]"] { font-size: 2.5rem; }
        }

        .font-heading {
          font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .font-mono-tech {
          font-family: 'JetBrains Mono', monospace;
        }

        a:focus-visible,
        button:focus-visible {
          outline: 2px solid #10b981;
          outline-offset: 2px;
        }

        /* Subtle Architectural Dot-Grid for Hero */
        .hero-dot-grid {
          background-image: radial-gradient(rgba(255, 255, 255, 0.085) 1px, transparent 1px);
          background-size: 24px 24px;
        }

        /* Hero Staggered Entrance */
        .hero-stagger {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hero-ready .hero-stagger {
          opacity: 1;
          transform: translateY(0);
        }

        /* Scroll Reveal */
        .reveal-item {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-item.reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Seamless Infinite Dual-Track CSS Marquee */
        @keyframes infiniteMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: infiniteMarquee 68s linear infinite;
          will-change: transform;
        }
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
          .hero-stagger,
          .reveal-item {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
          .marquee-track {
            animation: none !important;
          }
          .animate-ping,
          .animate-pulse {
            animation: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          1. STICKY NAVIGATION
      ===================================================================== */}
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? 'bg-[#09090b] border-b border-zinc-800/80'
            : 'bg-[#09090b]/85 border-b border-zinc-800/60'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          {/* Left: Brand with subtle emerald status dot */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="flex items-center gap-2.5 group"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10b981]" />
            </span>
            <span className="font-heading text-base font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
              {PORTFOLIO_DATA.brand}
            </span>
          </a>

          {/* Right: Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'text-zinc-100 bg-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#10b981] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 rounded-md bg-[#111114] border border-zinc-800/80 text-zinc-100 hover:border-zinc-700 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer / Dropdown */}
        <div
          id="mobile-nav-drawer"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-[#111114] border-b border-zinc-800/80 ${
            menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-b-0'
          }`}
        >
          <nav aria-label="Mobile Navigation" className="px-4 py-3 flex flex-col gap-1">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-3 rounded-md text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#10b981]/10 text-[#10b981]'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ===================================================================
            2. HERO SECTION (Desktop 60/40 Split, Mobile Name First -> Photo)
        =================================================================== */}
        <section
          ref={heroRef}
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          aria-label="Introduction"
          className={`relative overflow-hidden border-b border-zinc-800/80 ${
            heroMounted ? 'hero-ready' : ''
          }`}
        >
          {/* Subtle Dot-Grid Background */}
          <div className="absolute inset-0 hero-dot-grid pointer-events-none" />

          {/* Smooth Mouse-Tracking Radial Spotlight */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(560px circle at ${spotlight.x}px ${spotlight.y}px, rgba(16, 185, 129, 0.085), transparent 65%)`,
            }}
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 lg:gap-12 items-center">
              {/* LEFT 60% (6 of 10 columns) */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                {/* Availability Badge */}
                <div
                  className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111114] border border-zinc-800/80 mb-6"
                  style={{ transitionDelay: '50ms' }}
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
                  </span>
                  <span className="font-mono-tech text-[11px] sm:text-xs text-zinc-200">
                    {PORTFOLIO_DATA.availabilityBadge}
                  </span>
                </div>

                {/* Massive Bold Headline */}
                <h1
                  className="hero-stagger font-heading font-bold tracking-tight text-zinc-100 leading-[1.03] text-4xl sm:text-6xl lg:text-[4.5rem]"
                  style={{ transitionDelay: '120ms' }}
                >
                  {PORTFOLIO_DATA.headline}
                </h1>

                {/* Crisp Intro */}
                <p
                  className="hero-stagger mt-5 text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-xl"
                  style={{ transitionDelay: '190ms' }}
                >
                  {PORTFOLIO_DATA.intro}
                </p>

                {/* Primary (Emerald) & Secondary (Crisp Bordered) CTAs */}
                <div
                  className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
                  style={{ transitionDelay: '260ms' }}
                >
                  <a
                    href="#projects"
                    onClick={(e) => handleNavClick(e, '#projects')}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#10b981] text-[#09090b] font-semibold text-sm hover:bg-[#34d399] transition-colors duration-200"
                  >
                    <span>See my projects</span>
                    <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111114] border border-zinc-800/80 text-zinc-100 font-medium text-sm hover:border-[#10b981]/60 hover:text-[#10b981] transition-colors duration-200"
                  >
                    <Mail className="w-4 h-4 text-zinc-400 group-hover:text-[#10b981] transition-colors" />
                    <span>Email me</span>
                  </a>

                  <a
                    href={PORTFOLIO_DATA.contact.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111114] border border-zinc-800/80 text-zinc-100 font-medium text-sm hover:border-[#10b981]/60 hover:text-[#10b981] transition-colors duration-200"
                  >
                    <FileText className="w-4 h-4 text-zinc-400 group-hover:text-[#10b981] transition-colors" />
                    <span>View resume</span>
                  </a>
                </div>
              </div>

              {/* RIGHT 40% (4 of 10 columns) — Large Prominent Portrait Frame */}
              <div
                className="hero-stagger lg:col-span-4 w-full flex justify-center lg:justify-end"
                style={{ transitionDelay: '200ms' }}
              >
                <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none group">
                  <div className="relative bg-[#111114] border border-zinc-800/80 rounded-xl overflow-hidden">
                    {/* Top Architectural Frame Header */}
                    <div className="px-4 py-2.5 border-b border-zinc-800/80 flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] tracking-wider text-zinc-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                        {PORTFOLIO_DATA.locationShort}
                      </span>
                      <span className="font-mono-tech text-[11px] text-zinc-500">
                        PORTRAIT
                      </span>
                    </div>

                    {/* Portrait Container (object-cover object-top protects headroom) */}
                    <div className="relative w-full aspect-[4/5] bg-[#0d0d10] overflow-hidden">
                      {!photoError ? (
                        <img
                          src={PORTFOLIO_DATA.photo.src}
                          alt={PORTFOLIO_DATA.photo.alt}
                          onError={() => setPhotoError(true)}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        /* Clean Architectural Fallback Avatar */
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                          <svg
                            viewBox="0 0 120 120"
                            className="w-28 h-28 mb-4"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <rect
                              x="4"
                              y="4"
                              width="112"
                              height="112"
                              rx="16"
                              fill="#111114"
                              stroke="#27272a"
                              strokeWidth="2"
                            />
                            <path d="M24 96 L96 24" stroke="#27272a" strokeWidth="1" />
                            <text
                              x="60"
                              y="72"
                              textAnchor="middle"
                              fill="#10b981"
                              fontFamily="JetBrains Mono, monospace"
                              fontSize="36"
                              fontWeight="600"
                            >
                              SV
                            </text>
                          </svg>
                          <p className="font-heading font-bold text-lg text-zinc-100">
                            {PORTFOLIO_DATA.headline}
                          </p>
                          <p className="font-mono-tech text-xs text-zinc-400 mt-1">
                            Full Stack Developer
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. SMOOTH ENDLESS SKILLS MARQUEE
        =================================================================== */}
        <section
          aria-label="Core Technologies"
          className="bg-[#111114] border-b border-zinc-800/80 py-3.5 overflow-hidden marquee-container"
        >
          <div className="marquee-track">
            {[0, 1].map((trackIdx) => (
              <div
                key={trackIdx}
                aria-hidden={trackIdx === 1}
                className="flex items-center shrink-0"
              >
                {[...PORTFOLIO_DATA.marqueeSkills, ...PORTFOLIO_DATA.marqueeSkills].map((skill, idx) => (
                  <div key={`${trackIdx}-${idx}`} className="flex items-center shrink-0">
                    <span className="font-mono-tech text-xs sm:text-sm text-zinc-400 hover:text-zinc-100 transition-colors px-5 whitespace-nowrap">
                      {skill}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#10b981]/80 shrink-0" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            4. ABOUT & EDUCATION SECTION (#about)
        =================================================================== */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="py-20 sm:py-24 border-b border-zinc-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <Reveal>
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>01 / About & Education</span>
              </div>
              <h2
                id="about-heading"
                className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-8"
              >
                Background
              </h2>
            </Reveal>

            {/* Professional Summary + Quick Info Strip */}
            <Reveal delay={60}>
              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-4xl">
                {PORTFOLIO_DATA.about.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#111114] border border-zinc-800/80 rounded-lg p-4">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#10b981]" />
                    Location
                  </span>
                  <p className="text-sm font-medium text-zinc-100">{PORTFOLIO_DATA.location}</p>
                </div>

                <div className="bg-[#111114] border border-zinc-800/80 rounded-lg p-4">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[#10b981]" />
                    Availability
                  </span>
                  <p className="text-sm font-medium text-zinc-100">
                    {PORTFOLIO_DATA.availability}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Education Cards (Clean 2-Column Grid) */}
            <Reveal delay={120}>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {PORTFOLIO_DATA.about.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-6 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-zinc-400">
                        <GraduationCap className="w-3.5 h-3.5 text-[#10b981]" />
                        {edu.period}
                      </span>
                      <span
                        className={`font-mono-tech text-xs px-2.5 py-0.5 rounded border ${
                          edu.highlight
                            ? 'bg-[#10b981]/10 border-[#10b981]/30 text-[#10b981] font-medium'
                            : 'bg-[#09090b] border-zinc-800/80 text-zinc-300'
                        }`}
                      >
                        {edu.cgpa}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-zinc-100">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================================================================
            5. PROJECTS SECTION (#projects) — EXACT ORDER
        =================================================================== */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="py-20 sm:py-24 border-b border-zinc-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <Reveal>
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>02 / Projects</span>
              </div>
              <h2
                id="projects-heading"
                className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-12"
              >
                Selected Work
              </h2>
            </Reveal>

            <div className="space-y-6">
              {/* 01. AARAV TRADERS — E-commerce Website */}
              <Reveal>
                <article className="bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl overflow-hidden transition-colors duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between">
                      <div>
                        <span className="font-mono-tech text-xs text-zinc-400 block mb-5">
                          {PORTFOLIO_DATA.projects.aaravTraders.index} /{' '}
                          {PORTFOLIO_DATA.projects.aaravTraders.category}
                        </span>
                        <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
                          {PORTFOLIO_DATA.projects.aaravTraders.title}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                          {PORTFOLIO_DATA.projects.aaravTraders.description}
                        </p>

                        {/* Each button appears only when its link is filled in */}
                        <div className="mt-6 flex flex-wrap gap-2">
                          {PORTFOLIO_DATA.projects.aaravTraders.url && (
                            <a
                              href={PORTFOLIO_DATA.projects.aaravTraders.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-zinc-100 text-[#09090b] font-semibold text-xs hover:bg-[#10b981] transition-colors"
                            >
                              <span>Live Site</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {PORTFOLIO_DATA.projects.aaravTraders.githubUrl && (
                            <a
                              href={PORTFOLIO_DATA.projects.aaravTraders.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#09090b] border border-zinc-800/80 text-zinc-100 font-semibold text-xs hover:text-[#10b981] transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>View Code</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
                        {PORTFOLIO_DATA.projects.aaravTraders.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex items-center bg-[#0d0d10] p-5 sm:p-7">
                      <img
                        src={PORTFOLIO_DATA.projects.aaravTraders.image}
                        alt="Aarav Traders homepage with a 3D product showcase"
                        width="1600"
                        height="1000"
                        loading="lazy"
                        className="w-full h-auto rounded-lg border border-zinc-800/80"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* 02. LEARN WITH SARTHAK — Full-Width Featured Spotlight Card */}
              <Reveal>
                <article className="bg-[#111114] border border-zinc-800/80 hover:border-[#10b981]/50 rounded-xl p-7 sm:p-10 lg:p-12 transition-colors duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/25 px-3 py-1 rounded-full">
                        {PORTFOLIO_DATA.projects.featured.index} · Featured Project
                      </span>

                      {/* Amber Status Badge with Pulsing Dot */}
                      <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                        </span>
                        <span>{PORTFOLIO_DATA.projects.featured.status}</span>
                      </span>
                    </div>

                    <a
                      href={PORTFOLIO_DATA.projects.featured.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#10b981] text-[#09090b] font-semibold text-xs hover:bg-[#34d399] transition-colors"
                    >
                      <span>{PORTFOLIO_DATA.projects.featured.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-7">
                      <h3 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.5rem] text-zinc-100 tracking-tight mb-3">
                        {PORTFOLIO_DATA.projects.featured.title}
                      </h3>
                      <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                        {PORTFOLIO_DATA.projects.featured.description}
                      </p>
                    </div>

                    <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                      {PORTFOLIO_DATA.projects.featured.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-xs px-3 py-1.5 rounded-md bg-[#09090b] border border-zinc-800/80 text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* 03. Myrris.com — CRM Platform */}
              <Reveal delay={60}>
                <article className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="font-mono-tech text-xs text-zinc-400">
                        {PORTFOLIO_DATA.projects.myrris.index} /{' '}
                        {PORTFOLIO_DATA.projects.myrris.category}
                      </span>
                      <a
                        href={PORTFOLIO_DATA.projects.myrris.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-zinc-100 text-[#09090b] font-semibold text-xs hover:bg-[#10b981] transition-colors"
                      >
                        <span>{PORTFOLIO_DATA.projects.myrris.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
                      {PORTFOLIO_DATA.projects.myrris.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      {PORTFOLIO_DATA.projects.myrris.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
                    {PORTFOLIO_DATA.projects.myrris.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>

              {/* 04. NYC SCHOOL WEBSITES — Full-Width Structured Showcase */}
              <Reveal delay={100}>
                <article className="bg-[#111114] border border-zinc-800/80 rounded-xl overflow-hidden">
                  <div className="p-7 sm:p-9 border-b border-zinc-800/80">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <span className="font-mono-tech text-xs text-[#10b981]">
                        {PORTFOLIO_DATA.projects.nycSchools.index} /{' '}
                        {PORTFOLIO_DATA.projects.nycSchools.category}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PORTFOLIO_DATA.projects.nycSchools.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-heading font-bold text-2xl sm:text-3xl text-zinc-100 mb-3">
                      {PORTFOLIO_DATA.projects.nycSchools.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-4xl">
                      {PORTFOLIO_DATA.projects.nycSchools.subtitle}
                    </p>

                    {/* Interactive Filter Tabs */}
                    <div
                      role="tablist"
                      aria-label="NYC School Websites Filter"
                      className="mt-7 inline-flex flex-wrap p-1 rounded-lg bg-[#09090b] border border-zinc-800/80 gap-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={nycTab === 'live'}
                        onClick={() => setNycTab('live')}
                        className={`px-4 py-2 rounded-md font-mono-tech text-xs font-medium transition-colors ${
                          nycTab === 'live'
                            ? 'bg-[#10b981] text-[#09090b]'
                            : 'text-zinc-400 hover:text-zinc-100'
                        }`}
                      >
                        Live ({PORTFOLIO_DATA.projects.nycSchools.liveSites.length})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={nycTab === 'staging'}
                        onClick={() => setNycTab('staging')}
                        className={`px-4 py-2 rounded-md font-mono-tech text-xs font-medium transition-colors ${
                          nycTab === 'staging'
                            ? 'bg-[#10b981] text-[#09090b]'
                            : 'text-zinc-400 hover:text-zinc-100'
                        }`}
                      >
                        Staging ({PORTFOLIO_DATA.projects.nycSchools.stagingSites.length})
                      </button>
                    </div>
                  </div>

                  {/* Responsive Directory Grid of Clickable Links */}
                  <div className="p-5 sm:p-7 bg-[#09090b]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {activeNycSites.map((site) => (
                        <a
                          key={site.url}
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group p-3.5 rounded-lg bg-[#111114] border border-zinc-800/80 hover:border-[#10b981]/50 flex items-center justify-between gap-3 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-100 group-hover:text-[#10b981] transition-colors truncate">
                              {site.name}
                            </p>
                            <p className="font-mono-tech text-[11px] text-zinc-500 truncate mt-0.5">
                              {site.domain}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#10b981] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* 05 & 06: MOBILE APPS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* 05. PincodeKart */}
                <Reveal className="lg:col-span-7" delay={60}>
                  <article className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="font-mono-tech text-xs text-zinc-400">
                          {PORTFOLIO_DATA.projects.pincodeKart.index} /{' '}
                          {PORTFOLIO_DATA.projects.pincodeKart.category}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
                        {PORTFOLIO_DATA.projects.pincodeKart.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                        {PORTFOLIO_DATA.projects.pincodeKart.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
                      {PORTFOLIO_DATA.projects.pincodeKart.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>

                {/* 06. Food Delivery */}
                <Reveal className="lg:col-span-5" delay={120}>
                  <article className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="font-mono-tech text-xs text-zinc-400">
                          {PORTFOLIO_DATA.projects.foodDelivery.index} /{' '}
                          {PORTFOLIO_DATA.projects.foodDelivery.category}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-2xl text-zinc-100 mb-3">
                        {PORTFOLIO_DATA.projects.foodDelivery.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                        {PORTFOLIO_DATA.projects.foodDelivery.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
                      {PORTFOLIO_DATA.projects.foodDelivery.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-xs px-2.5 py-1 rounded bg-[#09090b] border border-zinc-800/80 text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. WORK EXPERIENCE SECTION (#work)
        =================================================================== */}
        <section
          id="work"
          aria-labelledby="work-heading"
          className="py-20 sm:py-24 border-b border-zinc-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <Reveal>
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>03 / Work</span>
              </div>
              <h2
                id="work-heading"
                className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-12"
              >
                Work Experience
              </h2>
            </Reveal>

            <div className="relative pl-6 sm:pl-8 border-l border-zinc-800/80 space-y-6">
              {PORTFOLIO_DATA.work.map((job, idx) => (
                <Reveal key={`${job.company}-${job.period}`} delay={idx * 90}>
                  <article className="relative bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-6 sm:p-8 transition-colors duration-300">
                    {/* Emerald Timeline Marker */}
                    <span
                      className={`timeline-dot absolute top-8 w-3 h-3 rounded-full border-2 border-[#09090b] ${
                        job.current ? 'bg-[#10b981]' : 'bg-[#10b981]/60'
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-5">
                      <div>
                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-zinc-100">
                          {job.role}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-[#10b981] mt-0.5">
                          {job.company}
                        </p>
                      </div>
                      <span className="font-mono-tech text-xs px-3 py-1 rounded-md bg-[#09090b] border border-zinc-800/80 text-zinc-400 self-start shrink-0">
                        {job.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {job.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm sm:text-base text-zinc-400 leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#10b981]/80 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. SKILLS SECTION (#skills) — Clean Categorized Grid
        =================================================================== */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="py-20 sm:py-24 border-b border-zinc-800/80"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <Reveal>
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>04 / Skills</span>
              </div>
              <h2
                id="skills-heading"
                className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-zinc-100 mb-12"
              >
                Technical Stack
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PORTFOLIO_DATA.skillGroups.map((group, idx) => (
                <Reveal key={group.category} delay={idx * 45}>
                  <div className="h-full bg-[#111114] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-5 transition-colors">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-zinc-800/80">
                      <SkillCategoryIcon type={group.icon} />
                      <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-zinc-100">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-md bg-[#09090b] border border-zinc-800/80 text-xs sm:text-sm text-zinc-400 hover:border-[#10b981]/50 hover:text-zinc-100 transition-colors cursor-default"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. CONTACT SECTION & FOOTER (#contact)
        =================================================================== */}
        <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-8">
            <Reveal>
              <div className="bg-[#111114] border border-zinc-800/80 rounded-2xl p-7 sm:p-12">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#10b981] uppercase tracking-wider mb-3">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>05 / Contact</span>
                  </div>
                  <h2
                    id="contact-heading"
                    className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-zinc-100 mb-4"
                  >
                    Let&apos;s build something together.
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Available for full-time roles and freelance projects in{' '}
                    {PORTFOLIO_DATA.availability}.
                  </p>
                </div>

                {/* Contact Cards Grid */}
                <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
                        Email
                      </span>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                        className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
                      >
                        {PORTFOLIO_DATA.contact.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PORTFOLIO_DATA.contact.email)}
                      aria-label="Copy email address"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-zinc-100 hover:border-[#10b981]/60 transition-colors"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10b981]" />
                          <span className="text-[#10b981]">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
                        Phone
                      </span>
                      <a
                        href={PORTFOLIO_DATA.contact.phoneHref}
                        className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
                      >
                        {PORTFOLIO_DATA.contact.phoneDisplay}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PORTFOLIO_DATA.contact.phoneDisplay)}
                      aria-label="Copy phone number"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-zinc-100 hover:border-[#10b981]/60 transition-colors"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10b981]" />
                          <span className="text-[#10b981]">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
                        LinkedIn
                      </span>
                      <a
                        href={PORTFOLIO_DATA.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
                      >
                        {PORTFOLIO_DATA.contact.linkedinDisplay}
                      </a>
                    </div>
                    <a
                      href={PORTFOLIO_DATA.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open LinkedIn profile"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-[#10b981] hover:border-[#10b981]/60 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </a>
                  </div>

                  {/* GitHub */}
                  <div className="bg-[#09090b] border border-zinc-800/80 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500 block mb-1">
                        GitHub
                      </span>
                      <a
                        href={PORTFOLIO_DATA.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-zinc-100 hover:text-[#10b981] transition-colors truncate block"
                      >
                        {PORTFOLIO_DATA.contact.githubDisplay}
                      </a>
                    </div>
                    <a
                      href={PORTFOLIO_DATA.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open GitHub profile"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#111114] border border-zinc-800/80 font-mono-tech text-xs text-zinc-400 hover:text-[#10b981] hover:border-[#10b981]/60 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Footer */}
            <footer className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono-tech text-xs text-zinc-500">
              <span>{PORTFOLIO_DATA.headline}</span>
              <span>{PORTFOLIO_DATA.location}</span>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}