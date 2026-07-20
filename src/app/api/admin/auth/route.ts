"use strict";

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import { User } from "@/lib/models";

const JWT_SECRET = process.env.JWT_SECRET || "claytech_default_super_secret_key_12345";

// Default seed admin credentials
const SEED_ADMIN = {
  username: "admin",
  passwordHash: "$2a$10$tMh4Psk72jJm61P268H.I.MlhV2a.5x7l3ZtXzV9vL9347h0Wn7Uq", // bcrypt hash of "admin123"
};

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 });
    }

    const db = await dbConnect();
    let userVerified = false;

    if (db) {
      // 1. Database mode
      let user = await User.findOne({ username });
      if (!user && username === SEED_ADMIN.username) {
        // Auto-seed default user if database is empty
        user = await User.create({
          username: SEED_ADMIN.username,
          password: SEED_ADMIN.passwordHash,
          role: "admin",
        });
      }

      if (user) {
        userVerified = await bcrypt.compare(password, user.password);
      }
    } else {
      // 2. Fallback local credentials check
      if (username === SEED_ADMIN.username && password === "admin123") {
        userVerified = true;
      }
    }

    if (!userVerified) {
      return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
    }

    // Sign JWT Token
    const token = jwt.sign(
      { username, role: "admin" },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Set cookie headers
    const response = NextResponse.json({ success: true, username });
    response.cookies.set("claytech_admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
      sameSite: "strict",
    });

    return response;
  } catch (err: any) {
    console.error("API auth error:", err);
    return NextResponse.json({ error: err.message || "Authentication failed" }, { status: 500 });
  }
}

// GET: Check validation of current session token
export async function GET(req: Request) {
  try {
    const cookies = req.headers.get("cookie") || "";
    const tokenCookie = cookies
      .split("; ")
      .find((c) => c.startsWith("claytech_admin_token="));

    if (!tokenCookie) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const token = tokenCookie.split("=")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    return NextResponse.json({ authenticated: true, user: decoded });
  } catch (err) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

// DELETE: Logout by clearing cookies
export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.set("claytech_admin_token", "", {
    httpOnly: true,
    maxAge: 0, // Expire immediately
    path: "/",
  });
  return response;
}
