"use strict";

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

interface CachedMongoose {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Add global type definition for development hot reloading cache
declare global {
  var mongooseCached: CachedMongoose | undefined;
}

if (!global.mongooseCached) {
  global.mongooseCached = { conn: null, promise: null };
}
const cached = global.mongooseCached!;

export default async function dbConnect(): Promise<typeof mongoose | null> {
  if (!MONGODB_URI) {
    // If MONGODB_URI is not set, log warning once and return null.
    // The APIs will catch this and use fallback mock/in-memory data.
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "Warning: MONGODB_URI is not defined. The application is running in FALLBACK mode using mock database responses."
      );
    }
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((m) => {
      console.log("MongoDB connected successfully");
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error("MongoDB connection failed:", e);
    return null;
  }

  return cached.conn;
}
