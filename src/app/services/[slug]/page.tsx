"use strict";

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Code, Cpu, Gauge, Globe, Rocket, ShieldAlert, Sparkles } from "lucide-react";
import { Metadata } from "next";
import ServiceDetailClient from "./ServiceDetailClient";

// Data mapping for 16 SEO landing pages
interface ServiceData {
  title: string;
  metaDesc: string;
  headline: string;
  subheading: string;
  overview: string;
  features: string[];
  techStack: string[];
  whyUs: string[];
}

const servicesData: Record<string, ServiceData> = {
  "nextjs-development-company": {
    title: "Next.js Development Company | Clay Tech",
    metaDesc: "Hire Next.js developers from Clay Tech to build high-performance websites, serverless SaaS platforms, and headless e-commerce architectures.",
    headline: "Premium Next.js Development Services",
    subheading: "Deploy server-side rendered apps with sub-second page transition speeds.",
    overview: "Next.js is the premier React framework for building fast web applications. As a dedicated Next.js development agency, Clay Tech builds production systems using App Router, static site generation, server components, and edge caching for search engines and conversion metrics.",
    features: [
      "Next.js App Router & Server Components configuration",
      "Headless CMS integration (MongoDB, Strapi, Sanity)",
      "Serverless deployment using Vercel or AWS cloud",
      "Incremental Static Regeneration (ISR) configuration",
      "Tailwind CSS styling setups"
    ],
    techStack: ["Next.js", "React", "TypeScript", "Vercel", "Tailwind CSS"],
    whyUs: ["Page speeds under 1.2s", "Perfect Lighthouse score compliance", "Secure serverless API structures"]
  },
  "react-development-company": {
    title: "React Development Company | Clay Tech",
    metaDesc: "Clay Tech builds responsive web applications and dynamic user interfaces using React.js. Hire senior React frontend engineers.",
    headline: "Custom React.js Frontend Engineering",
    subheading: "Build modular, reactive, and beautiful interfaces tailored for modern business platforms.",
    overview: "React.js powers dynamic dashboards, client portals, and e-commerce frontends. We write modular, well-tested, and performant React applications optimized with state managers (Redux, Zustand) and styled with clean CSS.",
    features: [
      "Single Page Application (SPA) development",
      "Custom component library creation",
      "Dynamic state management (Zustand, Context API)",
      "Third-party REST/GraphQL API integrations",
      "Interactive data charts and dashboards"
    ],
    techStack: ["React.js", "Zustand", "Framer Motion", "Tailwind CSS", "Vite"],
    whyUs: ["Highly reusable modular codebase", "Excellent touch latency and animations", "Clean TypeScript patterns"]
  },
  "angular-development-company": {
    title: "Angular Development Company | Clay Tech",
    metaDesc: "Enterprise Angular application development company. We build structured, secure, and type-safe portals using Angular.",
    headline: "Enterprise Angular Development",
    subheading: "Type-safe, robust, and scalable solutions for corporate systems and dashboards.",
    overview: "Angular provides a structured architecture suitable for large-scale enterprise platforms, corporate dashboards, and SaaS backends. Our Angular team writes secure TypeScript applications with modular layouts.",
    features: [
      "Angular CLI and workspace configuration",
      "RxJS reactive state and stream handling",
      "Enterprise admin dashboard systems",
      "Custom directives and pipelines",
      "Robust unit testing structures"
    ],
    techStack: ["Angular", "TypeScript", "RxJS", "SCSS", "Karma/Jasmine"],
    whyUs: ["Strict architectural discipline", "Ideal for high-security fintech/corporate tools", "Robust data bindings"]
  },
  "nodejs-development-company": {
    title: "Node.js Development Company | Clay Tech",
    metaDesc: "Clay Tech builds scalable backends, REST APIs, and real-time microservices using Node.js, Express, and NestJS.",
    headline: "Scalable Node.js Backend Services",
    subheading: "Power your apps with high-concurrency server APIs and databases.",
    overview: "Node.js provides an efficient event-driven architecture for APIs. We construct backend servers, database pipelines, and secure JWT-based auth routes using Node.js, Express, NestJS, and MongoDB.",
    features: [
      "RESTful API design and implementation",
      "JWT and OAuth secure authentication schemes",
      "Real-time sockets & push notification servers",
      "Database schema definitions (Mongoose, Prisma)",
      "Microservice integration and message queues"
    ],
    techStack: ["Node.js", "Express", "NestJS", "MongoDB", "PostgreSQL"],
    whyUs: ["High concurrency server clusters", "Automated unit test coverage", "Secure encryption protocols"]
  },
  "web-design-company": {
    title: "Web Design Company | Premium UI/UX | Clay Tech",
    metaDesc: "Stunning UI/UX designs, wireframes, and digital prototypes created by Clay Tech's graphic design team. Build gorgeous websites.",
    headline: "Creative Web Design & UI/UX Solutions",
    subheading: "Vibrant color palettes, glassmorphism elements, and modern layouts.",
    overview: "Digital design establishes immediate credibility. We design clean, high-fidelity visual interfaces in Figma, translating your core brand values into mobile-first structures with smooth hover micro-animations.",
    features: [
      "Custom web template design (Figma files)",
      "Interactive component prototypes",
      "Mobile-first responsive wireframing",
      "Vibrant brand design systems",
      "Accessibility (WCAG) design compliance"
    ],
    techStack: ["Figma", "Adobe CC", "Tailwind CSS", "CSS Modules"],
    whyUs: ["Stunning first-impression grids", "High-contrast read layouts", "Fluid custom transition mapping"]
  },
  "website-development-company": {
    title: "Website Development Company | Clay Tech",
    metaDesc: "Website development agency in India. We construct business pages, blogs, and custom software systems using modern frameworks.",
    headline: "Full-Stack Website Development",
    subheading: "High-performance websites engineered to load fast and capture user leads.",
    overview: "Your website is your primary business engine. Clay Tech constructs fully functional corporate sites, landing pages, blogs, and customer portals with speed, security, and responsive layouts.",
    features: [
      "Custom corporate and portfolio site builds",
      "Integrated lead capture and database hooks",
      "Uptime deployment and hosting configuration",
      "Responsive layout grids",
      "Headless CMS setups"
    ],
    techStack: ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"],
    whyUs: ["SEO optimized frameworks", "Fully custom, zero bloated templates", "24/7 post-launch maintenance support"]
  },
  "seo-services": {
    title: "SEO Services | Organic Search Growth | Clay Tech",
    metaDesc: "Increase search rankings, organic clicks, and customer acquisitions with Clay Tech's comprehensive SEO packages.",
    headline: "Search Engine Optimization Services",
    subheading: "Raise your search visibility on Google and drive customer acquisitions.",
    overview: "SEO is the highest ROI marketing channel. We implement on-page content structures, write semantic HTML tags, create dynamic sitemaps, and optimize performance parameters to rank your keywords highly.",
    features: [
      "Semantic HTML & Schema integration",
      "Keyword positioning research",
      "Google Search Console & Analytics setups",
      "Core Web Vitals loading optimization",
      "Monthly SEO ranking report cards"
    ],
    techStack: ["Google Search Console", "Google Analytics", "Schema Markup", "Screaming Frog"],
    whyUs: ["White-hat semantic optimization", "100/100 Core Web Vitals targets", "Measurable ranking improvements"]
  },
  "technical-seo": {
    title: "Technical SEO Expert Services | Clay Tech",
    metaDesc: "Clay Tech resolves crawler crawl errors, site indexation blocks, and performance lags to boost rank authority.",
    headline: "Advanced Technical SEO Services",
    subheading: "Audit sitemaps, resolve indexation blocks, and boost crawlers authority.",
    overview: "Technical errors block search bots from crawling pages correctly. We audit canonical links, redirect configurations, HTTPS security profiles, and javascript indexation files to solve index blocks.",
    features: [
      "Canonicalization & redirect mapping",
      "XML Sitemap and robots.txt optimizations",
      "Structured JSON-LD schema markup",
      "JavaScript render & hydration debugging",
      "Page load speed compression"
    ],
    techStack: ["Lighthouse", "Schema Validator", "Google PageSpeed Tools"],
    whyUs: ["Crawler-friendly architecture", "Elimination of crawl budget leaks", "Clean header structures"]
  },
  "local-seo": {
    title: "Local SEO Specialist | Clay Tech",
    metaDesc: "Rank #1 on Google Maps and localized search terms. Optimize Google Business Profile and capture local leads.",
    headline: "Local Search Optimization Solutions",
    subheading: "Dominate Google Map listings and local directories.",
    overview: "Local SEO ensures that local consumers find your business first. We optimize Google Business Profiles, integrate location schemas, target geo-keywords, and list your business in regional directories.",
    features: [
      "Google Business Profile optimization",
      "Localized landing page creation",
      "Geo-targeted keyword mapping",
      "Regional directory citations sync",
      "Local schema markup implementation"
    ],
    techStack: ["Google Maps API", "Local Schema", "Directory Sync tools"],
    whyUs: ["Direct leads from Google Maps", "Enhanced neighborhood reach", "High conversion rates"]
  },
  "ai-development-company": {
    title: "AI Development Company | Clay Tech",
    metaDesc: "Clay Tech builds customized AI software, LLM APIs, LangChain agents, and customer chat assistants.",
    headline: "Advanced AI Development Solutions",
    subheading: "Automate manual tasks and workflows with artificial intelligence.",
    overview: "Artificial intelligence accelerates productivity. Clay Tech develops customized AI software, builds LLM APIs, constructs pinecone vector search parameters, and develops LangChain agent automations.",
    features: [
      "Custom OpenAI / Claude API middleware",
      "Pinecone and Vector Database parameters",
      "LangChain agent pipeline workflows",
      "Workflow process automations",
      "Secure custom data fine-tuning"
    ],
    techStack: ["OpenAI API", "LangChain", "Pinecone", "Python", "Node.js"],
    whyUs: ["Highly customized agent logic", "Strict prompt safety boundaries", "Sub-second database retrieval rates"]
  },
  "ai-chatbot-development": {
    title: "AI Chatbot Development | Clay Tech",
    metaDesc: "Build intelligent customer support chatbots utilizing OpenAI, Gemini, and LangChain to automate bookings and tickets.",
    headline: "Intelligent AI Chatbot Development",
    subheading: "Automate 60% of customer support queries with 24/7 chat support.",
    overview: "Support chatbots answer customer queries instantly. We construct intelligent chatbot interfaces trained on your company knowledge base, connected to appointment databases, and styled to match your branding.",
    features: [
      "24/7 autonomous query response bots",
      "Knowledge base indexing (RAG pipeline)",
      "Database appointment booking sync",
      "Seamless support ticket pass to staff",
      "Multilingual translation integrations"
    ],
    techStack: ["OpenAI", "Gemini", "LangChain", "Pinecone", "WebSockets"],
    whyUs: ["Drastic reduction in support team load", "Immediate booking completions", "Secure user data caching"]
  },
  "saas-development-company": {
    title: "SaaS Development Company | Clay Tech",
    metaDesc: "Scale your Software-as-a-Service product with Clay Tech. Custom user portals, Stripe billing, and secure dashboards.",
    headline: "Full-Lifecycle SaaS Development",
    subheading: "Scalable user panels, stripe subscription billings, and secure backend engines.",
    overview: "SaaS platforms require high security, database caching, and clean user dashboards. Clay Tech develops subscription portals, integrates stripe APIs, and optimizes backend engines to run workloads safely.",
    features: [
      "User Authentication (JWT, OAuth, NextAuth)",
      "Stripe Subscription & Billing integration",
      "Multi-tenant data architectures",
      "Secure database clusters (MongoDB, Postgres)",
      "Admin Analytics Dashboard creation"
    ],
    techStack: ["Next.js", "Node.js", "MongoDB", "Stripe API", "JWT"],
    whyUs: ["Highly secure tenant spaces", "Instant Stripe webhook syncing", "Zero database downtime architectures"]
  },
  "landing-page-design": {
    title: "Landing Page Design Services | Clay Tech",
    metaDesc: "Convert clicks to customers with Clay Tech's landing page design packages. High conversion copywriting & design.",
    headline: "High-Converting Landing Page Design",
    subheading: "Designed to maximize conversion rates and drive advertisement return.",
    overview: "Landing pages must load instantly and direct users to a single action. We design focused landing layouts with Framer Motion animations, write conversion-centric headlines, and build fast submission forms.",
    features: [
      "Framer Motion landing animations",
      "Direct email and lead API databases",
      "A/B testable landing structures",
      "Clear call-to-action layout setups",
      "Fast page loads (LCP < 1.0s)"
    ],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    whyUs: ["Average 15-25% signup conversion rates", "Perfect mobile compatibility", "Clean database recording"]
  },
  "website-maintenance-services": {
    title: "Website Maintenance Services | Clay Tech",
    metaDesc: "Uptime monitoring, database backups, security patches, and library updates managed by Clay Tech experts.",
    headline: "Website Maintenance & Support Contracts",
    subheading: "Uptime monitoring, backups, and security packages to keep your site safe.",
    overview: "Unmonitored servers crash or suffer database bugs. Clay Tech maintains website systems by running daily backups, scheduling security patches, optimizing loading parameters, and writing monthly content edits.",
    features: [
      "24/7 uptime monitoring & server checks",
      "Daily off-site database backups",
      "NPM library security upgrades",
      "Fast bug resolution schedules",
      "Regular text and image content updates"
    ],
    techStack: ["AWS CloudWatch", "GitHub Actions", "MongoDB Atlas Backups"],
    whyUs: ["99.9% uptime SLA contracts", "Fast 2-hour bug fix turnarounds", "Detailed monthly report cards"]
  },
  "ecommerce-development": {
    title: "E-commerce Development Company | Clay Tech",
    metaDesc: "Custom headless e-commerce store development. Stripe payments, fast product queries, and inventory integration.",
    headline: "Headless E-commerce Solutions",
    subheading: "Deploy headless storefronts with sub-second product page transitions.",
    overview: "Fast page speeds increase e-commerce sales. Clay Tech develops headless storefront architectures using Next.js, Stripe, and fast MongoDB database configurations to deliver desktop shopping speeds.",
    features: [
      "Headless checkout storefront setups",
      "Stripe and payment gateway integrations",
      "Fast catalog filtering systems",
      "Custom product stock trackers",
      "Automated receipt email triggers"
    ],
    techStack: ["Next.js", "Stripe API", "MongoDB", "AWS S3", "Tailwind CSS"],
    whyUs: ["Lighthouse speed score of 98+", "Conversion rates jump of 30-40%", "Custom checkout layouts"]
  },
  "manufacturing-software-solutions": {
    title: "Manufacturing Software Solutions | Clay Tech",
    metaDesc: "Custom manufacturing software. Inventory trackers, equipment logs, and ERP system integrations.",
    headline: "Industrial Manufacturing Software ERPs",
    subheading: "Optimize inventory cycles, equipment logs, and production pipelines.",
    overview: "Industrial manufacturing plants require reliable tracking. Clay Tech builds customized ERP software, equipment status dashboards, stock calculators, and automated worker dispatch tools.",
    features: [
      "Custom inventory calculation databases",
      "Equipment maintenance status boards",
      "Raw materials supply tracking metrics",
      "Role-based worker access controls",
      "PDF reporting and barcode logs integration"
    ],
    techStack: ["React", "Express API", "MongoDB", "TypeScript", "Node.js"],
    whyUs: ["Tailored for floor manager usage", "Optimized database read speeds", "High uptime server environments"]
  }
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) {
    return {
      title: "Service Not Found",
      description: "Service is not listed in our database."
    };
  }
  return {
    title: service.title,
    description: service.metaDesc,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} slug={slug} />;
}
