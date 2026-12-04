import mongoose from "mongoose";

const satelliteEventSchema = new mongoose.Schema({
  source: { type: String, default: "Unspecified" },
  eventType: { type: String, required: true },
  locationName: String,
  latitude: Number,
  longitude: Number,
  confidence: String,
  detectedAt: { type: Date, default: Date.now },
  status: { type: String, default: "Unverified" }
}, { timestamps: true });

export default mongoose.model("SatelliteEvent", satelliteEventSchema);
