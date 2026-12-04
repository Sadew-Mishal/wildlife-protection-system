import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  type: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  severity: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
  status: { type: String, enum: ["Open", "Acknowledged", "Closed"], default: "Open" },
  relatedId: String
}, { timestamps: true });

export default mongoose.model("Alert", alertSchema);
