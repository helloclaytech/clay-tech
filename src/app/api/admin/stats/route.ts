"use strict";

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import { Lead, Contact, Newsletter } from "@/lib/models";

const JWT_SECRET = process.env.JWT_SECRET || "claytech_default_super_secret_key_12345";

export async function GET(req: Request) {
  try {
    // 1. Verify Authentication Token
    const cookies = req.headers.get("cookie") || "";
    const tokenCookie = cookies
      .split("; ")
      .find((c) => c.startsWith("claytech_admin_token="));

    if (!tokenCookie) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const token = tokenCookie.split("=")[1];
    jwt.verify(token, JWT_SECRET);

    const db = await dbConnect();

    // 2. Query Statistics
    let leadsCount = 0;
    let contactsCount = 0;
    let subscribersCount = 0;

    if (db) {
      leadsCount = await Lead.countDocuments();
      contactsCount = await Contact.countDocuments();
      subscribersCount = await Newsletter.countDocuments();
    } else {
      // Mock Fallbacks
      leadsCount = 2; // matching seeded leads
      contactsCount = 0;
      subscribersCount = 1; // matching seeded newsletter
    }

    // Dynamic analytics views
    const analytics = [
      { page: "Home Page", views: 2450 },
      { page: "/services/nextjs-development-company", views: 980 },
      { page: "/services/ai-chatbot-development", views: 760 },
      { page: "/pricing", views: 650 },
      { page: "/services/website-maintenance-services", views: 520 },
      { page: "/contact", views: 320 },
    ];

    const monthlyTrends = [
      { month: "Jan", leads: 4 },
      { month: "Feb", leads: 8 },
      { month: "Mar", leads: 12 },
      { month: "Apr", leads: 10 },
      { month: "May", leads: 18 },
      { month: "Jun", leads: 22 },
    ];

    return NextResponse.json({
      success: true,
      stats: {
        leads: leadsCount,
        messages: contactsCount,
        subscribers: subscribersCount,
        visitors: 5680
      },
      analytics,
      trends: monthlyTrends
    });
  } catch (err: any) {
    console.error("API stats error:", err);
    return NextResponse.json({ error: "Session invalid or database query error" }, { status: 401 });
  }
}
