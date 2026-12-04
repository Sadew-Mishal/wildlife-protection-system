import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.log("MONGO_URI not set — running with temporary in-memory demo data.");
    return false;
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected.");
  return true;
}
