/**
 * Content arrays for the Gracious Marketing homepage.
 *
 * These are shaped to mirror a WordPress JSON REST API response so each
 * section can later be swapped for a `fetch()` call (e.g.
 * `GET /wp-json/wp/v2/services`) without changing the components.
 */

import {
  ShoppingBag,
  Filter,
  Workflow,
  Search,
  Megaphone,
  Code2,
  BadgeDollarSign,
  TrendingUp,
  FolderCheck,
  Clock3,
  Smile,
  Zap,
  FileSearch,
  PencilRuler,
  Hammer,
  Rocket,
  LineChart,
  type LucideIcon,
} from "lucide-react"

export type NavLink = { id: string; label: string; href: string }

export const navLinks: NavLink[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "services", label: "Services", href: "#services" },
  { id: "case-studies", label: "Case Studies", href: "#case-studies" },
  { id: "about", label: "About", href: "#about" },
  { id: "process", label: "Process", href: "#process" },
  { id: "testimonials", label: "Testimonials", href: "#testimonials" },
  { id: "growth-review", label: "Free Review", href: "#growth-review" },
]

export const trustedBy: string[] = [
  "Shopify",
  "Checkout Champ",
  "Funnelish",
  "HighLevel",
  "ClickFunnels",
  "BigCommerce",
  "WordPress",
]

export type Service = {
  id: string
  number: string
  icon: LucideIcon
  title: string
  description: string
  points: string[]
  cta: string
}

export const services: Service[] = [
  {
    id: "ecommerce",
    number: "01",
    icon: ShoppingBag,
    title: "eCommerce Development",
    description: "Build and optimize an online store designed to create a better customer experience and increase conversions.",
    points: ["Shopify Development", "BigCommerce Development", "Custom Theme Development", "Apps & Integrations", "Store Optimization"],
    cta: "Explore eCommerce Solutions",
  },
  {
    id: "funnels", number: "02", icon: Filter, title: "Sales Funnels & Conversion",
    description: "Create strategic customer journeys that move prospects from interest to action while increasing conversion opportunities.",
    points: ["Sales Funnel Development", "Checkout Optimization", "Upsells & Downsells", "Offer Strategy", "A/B Testing"], cta: "Explore Funnel Solutions",
  },
  {
    id: "crm", number: "03", icon: Workflow, title: "CRM & Marketing Automation",
    description: "Connect your leads, customers and marketing systems so your business can follow up faster and convert more opportunities.",
    points: ["CRM Setup", "Lead Management", "Email & SMS Automation", "Pipeline & Workflow Automation", "Customer Follow-Up"], cta: "Explore Automation Solutions",
  },
  {
    id: "seo", number: "04", icon: Search, title: "SEO & Content Marketing",
    description: "Improve your search visibility and attract more qualified visitors with a strategy built around your business and audience.",
    points: ["Technical SEO", "On-Page & Off-Page SEO", "Local SEO", "SEO Content", "SEO Strategy"], cta: "Explore SEO Solutions",
  },
  {
    id: "social", number: "05", icon: Megaphone, title: "Social Media Marketing",
    description: "Reach the right audience and build a stronger digital presence through strategic content and paid social campaigns.",
    points: ["Facebook & Instagram Ads", "Social Media Strategy", "Content Strategy", "Community Management", "Analytics & Reporting"], cta: "Explore Social Media Solutions",
  },
  {
    id: "web", number: "06", icon: Code2, title: "Web Development",
    description: "Create fast, flexible and conversion-focused websites with the functionality your business needs to grow.",
    points: ["WordPress Development", "Custom Web Development", "HTML / CSS / JavaScript", "API Integrations", "Maintenance & Support"], cta: "Explore Web Solutions",
  },
]

export type Stat = { id: string; icon: LucideIcon; value: string; label: string }

export const stats: Stat[] = [
  { id: "revenue", icon: BadgeDollarSign, value: "$2M+", label: "Revenue Influenced" },
  { id: "conversion", icon: TrendingUp, value: "43%", label: "Avg. Conversion Increase" },
  { id: "projects", icon: FolderCheck, value: "150+", label: "Projects Delivered" },
  { id: "experience", icon: Clock3, value: "10+", label: "Years of Experience" },
  { id: "satisfaction", icon: Smile, value: "100%", label: "Client Satisfaction" },
  { id: "delivery", icon: Zap, value: "Fast", label: "On-Time Delivery" },
]

export type CaseStudy = {
  id: string
  image: string
  platform: string
  title: string
  challenge: string
  whatWeDid: string
  description: string
  metrics: { value: string; label: string }[]
  cta: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: "fashion",
    image: "/case-fashion.png",
    platform: "Shopify",
    title: "Fashion Brand — Shopify Store",
    challenge: "The brand needed a stronger eCommerce experience and more opportunities to improve conversions and customer value.",
    whatWeDid: "Redesigned the Shopify store, improved the customer journey and implemented CheckoutChamp upsells and conversion optimization strategies.",
    description: "Redesigned the Shopify store and improved the customer journey.",
    metrics: [
      { value: "+37%", label: "Conversion Rate" },
      { value: "+62%", label: "Average Order Value" },
      { value: "$215K+", label: "Revenue Increase" },
    ],
    cta: "View Case Study",
  },
  {
    id: "supplement",
    image: "/case-supplement.png",
    platform: "Funnelish",
    title: "Supplement Brand — Funnel Optimization",
    challenge: "The business needed a more effective purchase journey that could increase conversions and customer order value.",
    whatWeDid: "Built and optimized a Funnelish sales funnel with order bumps, upsells and email automation.",
    description: "Built and optimized a Funnelish sales funnel for stronger customer value.",
    metrics: [
      { value: "+43%", label: "Conversion Rate" },
      { value: "+81%", label: "AOV Increase" },
      { value: "$142K+", label: "Revenue Increase" },
    ],
    cta: "View Case Study",
  },
  {
    id: "coaching",
    image: "/case-coaching.png",
    platform: "HighLevel",
    title: "Coaching Business — Lead Generation & Automation",
    challenge: "The business needed a more efficient way to capture, manage and follow up with leads.",
    whatWeDid: "Implemented GoHighLevel automation for lead generation, follow-ups and pipeline management.",
    description: "Implemented GoHighLevel automation for lead generation and follow-up.",
    metrics: [
      { value: "+65%", label: "Leads Increase" },
      { value: "-45%", label: "Cost Per Lead" },
      { value: "$98K+", label: "Revenue Increase" },
    ],
    cta: "View Case Study",
  },
]

export type ProcessStep = {
  id: string
  icon: LucideIcon
  step: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    icon: FileSearch,
    step: "1",
    title: "Discover",
    description: "We understand your business, audience, goals and current challenges.",
  },
  {
    id: "strategize",
    icon: PencilRuler,
    step: "2",
    title: "Strategize",
    description: "We identify opportunities and create a clear plan based on your goals and priorities.",
  },
  {
    id: "build",
    icon: Hammer,
    step: "3",
    title: "Build",
    description: "We develop the website, store, funnel or automation system around the strategy.",
  },
  {
    id: "launch",
    icon: Rocket,
    step: "4",
    title: "Launch",
    description: "We test the experience, resolve issues and launch your solution with confidence.",
  },
  {
    id: "optimize",
    icon: LineChart,
    step: "5",
    title: "Optimize",
    description: "We analyze performance, identify opportunities and continuously improve what matters most.",
  },
]

export type Testimonial = {
  id: string
  quote: string
  name: string
  role: string
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    id: "jessica",
    quote:
      "Gracious Marketing transformed our Shopify store and increased our revenue by 40% within 60 days. Highly recommended!",
    name: "Jessica Williams",
    role: "Founder, LuxeFit",
    avatar: "/avatar-jessica.png",
  },
  {
    id: "mark",
    quote:
      "The funnels and automation built in GoHighLevel changed our business completely. Leads doubled and our sales team loves it.",
    name: "Mark Thompson",
    role: "CEO, GrowthLabs",
    avatar: "/avatar-mark.png",
  },
  {
    id: "sarah",
    quote:
      "Professional, responsive and result-oriented. Best decision we made for our eCommerce business.",
    name: "Sarah Mitchell",
    role: "Co-Founder, PureLife",
    avatar: "/avatar-sarah.png",
  },
]

export type Faq = { id: string; question: string; answer: string }

export const faqs: Faq[] = [
  {
    id: "timeline",
    question: "How long does a project take?",
    answer:
      "Timelines depend on scope. A funnel or landing page can take 1–2 weeks, while a full store build or automation setup typically takes 3–6 weeks. We share a clear roadmap after our strategy call.",
  },
  {
    id: "location",
    question: "Do you work with businesses in New York only?",
    answer:
      "Not at all. We're based in New York, USA, but we work with clients across the US and globally, running projects fully remotely with clear communication.",
  },
  {
    id: "platforms",
    question: "Which platforms do you work on?",
    answer:
      "Shopify, BigCommerce, WordPress, WooCommerce, ClickFunnels, Funnelish, CheckoutChamp and GoHighLevel — plus custom development when you need it.",
  },
  {
    id: "support",
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We offer maintenance and growth retainers so your store, funnels and automations keep performing and improving after launch.",
  },
  {
    id: "existing",
    question: "Can you improve my existing store or funnel?",
    answer:
      "Absolutely. We start with a free audit to find conversion leaks and quick wins, then optimize your existing setup for better performance.",
  },
  {
    id: "submission",
    question: "What happens after I submit the form? ",
    answer:
      "We'll review your enquiry and get in touch to understand your business, goals and current challenges. From there, we'll discuss the most suitable next steps.",
  },
  {
    id: "growth",
    question: "What is included in the free growth review?",
    answer:
      "We'll discuss your current digital setup, business goals and challenges and identify potential opportunities for improvement. The goal is to give you a clearer understanding of what could be improved and what to prioritize next. ",
  },
  {
    id: "scope",
    question: "Will you provide a fixed project scope before starting? ",
    answer:
      "Yes. Once we understand your requirements, we can define the project scope, key deliverables, timeline and expected next steps before work begins. This gives you a clear understanding of what is included.  ",
  },
   {
    id: "integrate",
    question: "Can you integrate third-party tools with our website or store?",
    answer:
      "Yes. We can connect your website, eCommerce store or funnel with relevant third-party tools, CRMs, payment systems, marketing platforms and APIs based on your requirements. ",
  },
   {
    id: "industries",
    question: "What industries do you typically work with?",
    answer:
      "We work with businesses across different industries and focus on understanding the specific customer journey, offer and growth goals of each business before recommending a solution. ",
  },
   {
    id: "involvement",
    question: "Will I be involved during the project?",
    answer:
      "Yes. We keep communication open throughout the project so you can review important milestones, provide feedback and stay informed about progress before the final launch. ",
  },
   {
    id: "conversion",
    question: "What if we already have traffic but our conversion rate is low?",
    answer:
      "That's exactly where optimization can make a difference. We can review your existing website, landing pages or funnel to identify potential conversion barriers and opportunities to improve the customer journey and calls to action.",
  },
]

export const footerColumns: { id: string; title: string; links: string[] }[] = [
  {
    id: "services",
    title: "Services",
    links: [
      "eCommerce Development",
      "Sales Funnels",
      "CRM & Automation",
      "SEO & Marketing",
      "Web Development",
    ],
  },
  {
    id: "quick",
    title: "Quick Links",
    links: ["Case Studies", "About Me", "Process", "Testimonials", "FAQ"],
  },
]
