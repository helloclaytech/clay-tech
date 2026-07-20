"use strict";

import mongoose, { Schema } from "mongoose";

// --- USER SCHEMA ---
const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "admin" },
  createdAt: { type: Date, default: Date.now },
});

// --- CONTACT SCHEMA ---
const ContactSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// --- LEAD SCHEMA ---
const LeadSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  company: { type: String },
  budget: { type: String },
  timeline: { type: String },
  services: [{ type: String }],
  details: { type: String },
  status: { type: String, default: "New" }, // New, In Progress, Closed, Rejected
  createdAt: { type: Date, default: Date.now },
});

// --- NEWSLETTER SCHEMA ---
const NewsletterSchema = new Schema({
  email: { type: String, required: true, unique: true },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

// --- PROJECT SCHEMA ---
const ProjectSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  problem: { type: String },
  solution: { type: String },
  technology: [{ type: String }],
  duration: { type: String },
  gallery: [{ type: String }],
  livePreviewUrl: { type: String },
  githubUrl: { type: String },
  clientReview: {
    author: { type: String },
    role: { type: String },
    rating: { type: Number, default: 5 },
    text: { type: String },
  },
  category: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// --- BLOG POST SCHEMA ---
const BlogPostSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String },
  content: { type: String },
  category: { type: String },
  imageUrl: { type: String },
  author: { type: String },
  readTime: { type: String },
  publishedAt: { type: Date, default: Date.now },
});

// --- TESTIMONIAL SCHEMA ---
const TestimonialSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String },
  company: { type: String },
  rating: { type: Number, default: 5 },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// --- FAQ SCHEMA ---
const FAQSchema = new Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
});

// --- PRICING SCHEMA ---
const PricingPlanSchema = new Schema({
  name: { type: String, required: true },
  price: { type: String, required: true },
  description: { type: String },
  features: [{ type: String }],
  cta: { type: String },
  popular: { type: Boolean, default: false },
});

// Export models, checking if they are already defined for hot-reloading
export const User = mongoose.models.User || mongoose.model("User", UserSchema, "users");
export const Contact = mongoose.models.Contact || mongoose.model("Contact", ContactSchema, "contacts");
export const Lead = mongoose.models.Lead || mongoose.model("Lead", LeadSchema, "leads");
export const Newsletter = mongoose.models.Newsletter || mongoose.model("Newsletter", NewsletterSchema, "newsletters");
export const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema, "projects");
export const BlogPost = mongoose.models.BlogPost || mongoose.model("BlogPost", BlogPostSchema, "blogs");
export const Testimonial = mongoose.models.Testimonial || mongoose.model("Testimonial", TestimonialSchema, "testimonials");
export const FAQ = mongoose.models.FAQ || mongoose.model("FAQ", FAQSchema, "faqs");
export const PricingPlan = mongoose.models.PricingPlan || mongoose.model("PricingPlan", PricingPlanSchema, "pricing");
export const Category = mongoose.models.Category || mongoose.model("Category", new Schema({ name: String, slug: String }), "categories");
export const Setting = mongoose.models.Setting || mongoose.model("Setting", new Schema({ key: String, value: Schema.Types.Mixed }), "settings");
export const Analytic = mongoose.models.Analytic || mongoose.model("Analytic", new Schema({ path: String, views: { type: Number, default: 1 }, lastVisit: { type: Date, default: Date.now } }), "analytics");
export const Service = mongoose.models.Service || mongoose.model("Service", new Schema({ title: String, slug: String, content: String }), "services");
export const CaseStudy = mongoose.models.CaseStudy || mongoose.model("CaseStudy", new Schema({ title: String, slug: String, content: String, stats: String }), "case_studies");
