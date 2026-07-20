"use strict";

export interface Project {
  id: string;
  title: string;
  slug: string;
  problem: string;
  solution: string;
  technology: string[];
  duration: string;
  gallery: string[];
  livePreviewUrl: string;
  githubUrl: string;
  clientReview: {
    author: string;
    role: string;
    rating: number;
    text: string;
  };
  category: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  clientChallenge: string;
  research: string;
  strategy: string;
  uiDesign: string;
  development: string;
  seo: string;
  performanceImprovements: string;
  results: string;
  lessonsLearned: string;
  category: string;
  duration: string;
  technology: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  imageUrl: string;
  author: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export const mockProjects: Project[] = [
  {
    id: "proj_1",
    title: "Zibtek Custom Software",
    slug: "zibtek",
    problem: "Zibtek required a robust frontend engineering partner to accelerate their custom software delivery and design modern client-facing application interfaces.",
    solution: "We integrated a dedicated squad of Next.js and TypeScript experts, refactoring their client portals with tailwind-based micro-interactions and high-performance serverless endpoints.",
    technology: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
    duration: "Ongoing",
    gallery: ["/images/portfolio/zibtek.webp"],
    livePreviewUrl: "https://www.zibtek.com/",
    githubUrl: "",
    clientReview: {
      author: "Eliseo S.",
      role: "VP of Engineering",
      rating: 5,
      text: "Clay Tech has been an exceptional partner for our software development needs. Their expertise in Next.js and frontend performance helped us deliver critical features ahead of schedule."
    },
    category: "Web Development"
  },
  {
    id: "proj_2",
    title: "Viyal Design Studio",
    slug: "viyal-design-studio",
    problem: "A boutique fashion and ethnic wear brand needed an elegant, fast-loading, and mobile-friendly e-commerce experience to showcase their collections and drive online sales.",
    solution: "Designed a premium Shopify headless storefront using Next.js, featuring optimized image galleries, micro-animations, and a seamless checkout process with localized payment options.",
    technology: ["Next.js", "React", "Shopify API", "Tailwind CSS", "Framer Motion"],
    duration: "4 Weeks",
    gallery: ["/images/portfolio/viyal.webp"],
    livePreviewUrl: "https://www.viyaldesignstudio.in/",
    githubUrl: "",
    clientReview: {
      author: "Viyal Team",
      role: "Creative Director",
      rating: 5,
      text: "Our online storefront is gorgeous and loads instantly. Sales on mobile have increased significantly since we launched our headless e-commerce store with Clay Tech."
    },
    category: "E-Commerce"
  },
  {
    id: "proj_3",
    title: "Athenatec AI Academy",
    slug: "athenatec",
    problem: "Athenatec needed a high-performance landing platform for their Agentic AI Training program, featuring dynamic course registration, SEO optimization, and interactive syllabus guides.",
    solution: "Built an ultra-fast Next.js platform leveraging Static Site Generation (SSG), interactive curriculum grids, and a secure CRM integration for lead management.",
    technology: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    duration: "3 Weeks",
    gallery: ["/images/portfolio/athenatec.webp"],
    livePreviewUrl: "https://www.athenatec.com/",
    githubUrl: "",
    clientReview: {
      author: "Naveen K.",
      role: "Founder",
      rating: 5,
      text: "The landing page is fast and looks extremely professional. Registration conversion rate has doubled, and the page speeds are incredible on mobile devices."
    },
    category: "AI Solutions"
  }
];

export const mockCaseStudies: CaseStudy[] = [
  {
    id: "case_1",
    title: "Next-Gen Frontend Integration for Zibtek",
    slug: "zibtek-case-study",
    clientChallenge: "Zibtek needed to scale its engineering capacity and deliver modern, high-fidelity user interfaces for their custom enterprise software clients.",
    research: "We audited their codebase, identifying performance bottlenecks in legacy rendering systems and inconsistent component designs.",
    strategy: "Deploy a dedicated Next.js/TypeScript squad, construct a reusable component library, and transition from traditional state management to server-side fetching.",
    uiDesign: "A modular, accessible dashboard system with dark mode support, clean data tables, and snappy page transitions.",
    development: "Developed custom layout systems using Tailwind and Radix UI components, integrated with Node.js and GraphQL backends.",
    seo: "Optimized bundle size, reduced loading latency, and established strict typing for cleaner codebase maintenance.",
    performanceImprovements: "Overall page speed rose by 45%, with interactive dashboard load times decreasing under 1.2 seconds.",
    results: "Successfully deployed three enterprise dashboards, receiving 100% positive feedback from client stakeholders.",
    lessonsLearned: "Standardizing component designs early drastically accelerates parallel feature development.",
    category: "Web Development",
    duration: "Ongoing",
    technology: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux"]
  },
  {
    id: "case_2",
    title: "E-Commerce Headless Storefront for Viyal Design Studio",
    slug: "viyal-case-study",
    clientChallenge: "Viyal Design Studio needed to capture the growing mobile luxury apparel market but was held back by a slow-loading template store.",
    research: "Discovered that heavy, uncompressed product image assets and synchronous page loads were causing high cart abandonment on mobile.",
    strategy: "Rebuild the front-end dynamically using Next.js App Router and Shopify Storefront API for headless commerce, utilizing edge image optimization.",
    uiDesign: "A minimal, luxury-focused UI design featuring micro-interactions, responsive sizing, and high-fidelity image carousels.",
    development: "Crafted a static-first Next.js catalog rendering engine with serverless cart state synchronization.",
    seo: "Structured data mapping for products, canonical clean links, and optimized images for mobile search ranking.",
    performanceImprovements: "Mobile Lighthouse score rose from 35 to 98, with sub-second navigation.",
    results: "Mobile conversion rates increased by 42% in the first month following launch.",
    lessonsLearned: "Headless commerce enables extreme speed, which translates directly to higher sales conversion.",
    category: "E-Commerce",
    duration: "4 Weeks",
    technology: ["Next.js", "React", "Shopify API", "Tailwind CSS", "Framer Motion"]
  },
  {
    id: "case_3",
    title: "Agentic AI Platform for Athenatec",
    slug: "athenatec-case-study",
    clientChallenge: "Athenatec launched their Agentic AI training program and needed a high-performance landing experience to convert incoming ad traffic.",
    research: "Audited ad referral maps and observed high drop-off rates on slow loading forms and static syllabuses.",
    strategy: "Rebuild the site using Next.js Static Site Generation (SSG) with optimized form submissions directly to their CRM backend.",
    uiDesign: "A futuristic, dark glassmorphic UI representing AI technologies with neon blue accents and clean layouts.",
    development: "Implemented Tailwind UI components, custom Framer Motion page scroll triggers, and serverless API handlers for lead intake.",
    seo: "Optimized for local AI training keywords, dynamic page loading, and structured course schemas.",
    performanceImprovements: "Landing page speed index rose by 60%, scoring a perfect 100/100 on Lighthouse.",
    results: "Syllabus downloads and course registrations increased by 120%.",
    lessonsLearned: "Combining rapid SSG load times with dynamic interactive curriculums maximizes conversion of tech audiences.",
    category: "AI Solutions",
    duration: "3 Weeks",
    technology: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"]
  }
];

export const mockBlogs: BlogPost[] = [
  {
    id: "blog_1",
    title: "Why Next.js is the Ultimate Framework for SaaS in 2026",
    slug: "nextjs-ultimate-saas-framework",
    excerpt: "Discover why tech startups are choosing Next.js App Router to launch and scale SaaS platforms with sub-second load times.",
    content: "Next.js has evolved into the absolute industry standard for building modern Software-as-a-Service (SaaS) products. By combining Server Component optimization, Static Site Generation (SSG), and incremental static regeneration, Next.js gives developers the tools to deploy SEO-friendly marketing pages and highly dynamic, secure dashboard architectures in a single unified repository. In this article, we break down why caching, Edge runtime options, and integrated API routing make it the ultimate accelerator for startups looking to launch globally.",
    category: "Next.js",
    publishedAt: "July 12, 2026",
    imageUrl: "/api/placeholder/600/400",
    author: "Ramprasath Manoharan",
    readTime: "5 Min Read"
  },
  {
    id: "blog_2",
    title: "The Step-by-Step Guide to Automating Customer Workflows with AI Agents",
    slug: "automating-workflows-ai-agents",
    excerpt: "Learn how to build customer support bots using OpenAI API, LangChain, and Node.js for workflows.",
    content: "Artificial Intelligence has moved past simple chat prompts. Companies are now implementing custom AI agents that can read database schedules, write reservation details, trigger mail sequences, and verify pricing details dynamically. This tutorial guides you through setting up a Node.js LangChain helper connected to OpenAI API, outlining prompt structures, safety guardrails, and caching configurations to build secure automation workflows.",
    category: "AI",
    publishedAt: "July 08, 2026",
    imageUrl: "/api/placeholder/600/400",
    author: "Clay Tech Engineering",
    readTime: "8 Min Read"
  },
  {
    id: "blog_3",
    title: "Mastering Core Web Vitals to Rank #1 on Google Search",
    slug: "mastering-core-web-vitals",
    excerpt: "SEO has changed. Learn how Largest Contentful Paint, Cumulative Layout Shift, and Interaction to Next Paint drive rankings.",
    content: "Search Engine Optimization is no longer just about repeating keywords. Google's page experience signals directly tie rank authority to speed metrics: LCP, CLS, and INP. This article walks you through modern performance tuning tactics, including font preloading, SVG inline optimization, CSS layout stability, and dynamic script delaying to achieve perfect 100/100 Core Web Vitals grades.",
    category: "SEO",
    publishedAt: "June 28, 2026",
    imageUrl: "/api/placeholder/600/400",
    author: "Marketing Specialist",
    readTime: "6 Min Read"
  }
];

export const mockTestimonials: Testimonial[] = [
  {
    id: "t_1",
    name: "Eliseo S.",
    role: "VP of Engineering",
    company: "Zibtek",
    rating: 5,
    text: "Clay Tech has been an exceptional partner for our software development needs. Their expertise in Next.js and frontend performance helped us deliver critical features ahead of schedule."
  },
  {
    id: "t_2",
    name: "Viyal Team",
    role: "Creative Director",
    company: "Viyal Design Studio",
    rating: 5,
    text: "Our online storefront is gorgeous and loads instantly. Sales on mobile have increased significantly since we launched our headless e-commerce store with Clay Tech."
  },
  {
    id: "t_3",
    name: "Naveen K.",
    role: "Founder",
    company: "Athenatec",
    rating: 5,
    text: "The landing page is fast and looks extremely professional. Registration conversion rate has doubled, and the page speeds are incredible on mobile devices."
  }
];

export const mockFAQs: FAQ[] = [
  {
    id: "faq_1",
    question: "How long does a website take to build?",
    answer: "A standard landing page takes 1-2 weeks. A complete custom business website takes 3-4 weeks, while complex SaaS platforms or customized e-commerce portals can take 6-12 weeks depending on features."
  },
  {
    id: "faq_2",
    question: "How much does a website project cost?",
    answer: "Our pricing starts at ₹15,000 for standard starter websites, ₹35,000 for custom business portals with CMS capabilities, and tailored pricing for complex SaaS platforms or cloud applications."
  },
  {
    id: "faq_3",
    question: "Can you redesign existing websites?",
    answer: "Yes, we regularly perform redesign audits. We migrate legacy systems (Drupal, WordPress, PHP) to modern, secure Next.js frameworks, improving speed, SEO authority, and UI conversions."
  },
  {
    id: "faq_4",
    question: "Do you provide search engine optimization (SEO)?",
    answer: "Yes! Every website we build includes structural SEO setup (sitemaps, schema markup, Core Web Vitals tuning). We also offer monthly technical and local SEO growth packages."
  },
  {
    id: "faq_5",
    question: "Do you provide ongoing website maintenance?",
    answer: "Yes. Our monthly maintenance contracts include 24/7 uptime monitoring, daily backups, dependency security updates, regular content modifications, and server management."
  }
];

export const mockPricingPlans: PricingPlan[] = [
  {
    id: "plan_1",
    name: "Starter",
    price: "₹15,000+",
    description: "Perfect for startups and small local businesses looking to establish a secure, modern digital presence.",
    features: [
      "Up to 5 Pages Custom Design",
      "Mobile Responsive Layout",
      "SEO Ready Architecture",
      "Contact Form Integration",
      "Speed Optimized Static Build",
      "1 Month Launch Support"
    ],
    cta: "Choose Starter Plan",
    popular: false
  },
  {
    id: "plan_2",
    name: "Professional",
    price: "₹35,000+",
    description: "Best for growing businesses needing dynamic features, a blog engine, and self-managed content edits.",
    features: [
      "Up to 15 Pages Responsive Design",
      "Integrated Headless CMS / Blog",
      "Vibrant Custom Animations",
      "Google Analytics & SEO Config",
      "Custom Dynamic API Endpoints",
      "Speed Tuning (90+ Lighthouse)",
      "3 Months Dedicated Support"
    ],
    cta: "Choose Professional Plan",
    popular: true
  },
  {
    id: "plan_3",
    name: "Enterprise",
    price: "Custom Pricing",
    description: "Designed for enterprises, SaaS platforms, and custom software systems requiring secure cloud architecture.",
    features: [
      "Unlimited Dynamic Pages",
      "Full User Auth & Client Portal",
      "Interactive Admin Control Panel",
      "AI Assistant / Chatbot Integration",
      "Custom Serverless Database (MongoDB)",
      "Continuous Backups & Cloud Deploy",
      "SLA Maintenance Contract"
    ],
    cta: "Contact Enterprise Sales",
    popular: false
  }
];
