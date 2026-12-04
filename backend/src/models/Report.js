import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true, enum: ["Illegal Hunting", "Deforestation", "Forest Fire", "Wildlife Threat", "Water Pollution", "Other"] },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  location: { name: { type: String, default: "Location not provided" }, latitude: Number, longitude: Number },
  imageUrl: { type: String, default: "" },
  reporterName: { type: String, default: "Community member" },
  isAnonymous: { type: Boolean, default: false },
  status: { type: String, enum: ["Pending", "In Progress", "Resolved", "Rejected"], default: "Pending" }
}, { timestamps: true });

reportSchema.index({ "location.latitude": 1, "location.longitude": 1 });
export default mongoose.model("Report", reportSchema);
