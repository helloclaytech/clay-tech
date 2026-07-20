"use strict";

import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Newsletter } from "@/lib/models";

let localSubscribers: any[] = [
  { _id: "sub_mock_1", email: "newsletter-test1@gmail.com", active: true, createdAt: new Date(Date.now() - 3600000 * 48) }
];

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please submit a valid email address" }, { status: 400 });
    }

    const db = await dbConnect();
    const payload = { email, active: true, createdAt: new Date() };

    if (db) {
      // Check duplicate
      const existing = await Newsletter.findOne({ email });
      if (existing) {
        return NextResponse.json({ success: true, message: "Already subscribed", mode: "mongodb" });
      }
      const record = await Newsletter.create(payload);
      return NextResponse.json({ success: true, id: record._id, mode: "mongodb" });
    } else {
      const duplicate = localSubscribers.find((s) => s.email === email);
      if (duplicate) {
        return NextResponse.json({ success: true, message: "Already subscribed", mode: "fallback" });
      }
      const generatedId = `sub_mock_${Date.now()}`;
      const mockRecord = { _id: generatedId, ...payload };
      localSubscribers.unshift(mockRecord);
      console.log("Subscribed newsletter user in Fallback Cache:", email);
      return NextResponse.json({ success: true, id: generatedId, mode: "fallback" });
    }
  } catch (err: any) {
    console.error("API newsletter error:", err);
    return NextResponse.json({ error: err.message || "Failed to process newsletter subscription" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = await dbConnect();
    if (db) {
      const records = await Newsletter.find().sort({ createdAt: -1 });
      return NextResponse.json({ success: true, data: records, mode: "mongodb" });
    } else {
      return NextResponse.json({ success: true, data: localSubscribers, mode: "fallback" });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
