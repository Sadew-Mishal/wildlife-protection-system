import mongoose from "mongoose";

const sensorReadingSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  locationName: { type: String, default: "Unknown location" },
  latitude: Number,
  longitude: Number,
  ph: Number,
  turbidity: Number,
  tds: Number,
  temperature: Number,
  status: { type: String, enum: ["Normal", "Check", "Alert"], default: "Normal" },
  recordedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("SensorReading", sensorReadingSchema);
