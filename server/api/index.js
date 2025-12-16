import mongoose from "mongoose";
import app from "../src/app.js";

let isConnected = false;

async function connectMongo() {
  if (isConnected) return;

  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("Missing MONGO_URI environment variable");
  }

  await mongoose.connect(uri);
  isConnected = true;
}

export default async function handler(req, res) {
  try {
    await connectMongo();
    return app(req, res);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("API error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}


