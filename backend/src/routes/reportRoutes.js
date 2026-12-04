import { Router } from "express";
import mongoose from "mongoose";
import Report from "../models/Report.js";
import Alert from "../models/Alert.js";
import { demoStore } from "../data/demoStore.js";

const router = Router();
const categories = ["Illegal Hunting", "Deforestation", "Forest Fire", "Wildlife Threat", "Water Pollution", "Other"];

router.get("/", async (req, res, next) => {
  try {
    const { status, category } = req.query;
    if (mongoose.connection.readyState === 1) {
      const filter = {}; if (status) filter.status = status; if (category) filter.category = category;
      return res.json(await Report.find(filter).sort({ createdAt: -1 }).limit(100));
    }
    let items = [...demoStore.reports];
    if (status) items = items.filter(item => item.status === status);
    if (category) items = items.filter(item => item.category === category);
    res.json(items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, category, description, location = {}, reporterName, isAnonymous = false, imageUrl = "" } = req.body;
    if (!title?.trim() || !description?.trim() || !categories.includes(category)) return res.status(400).json({ message: "Title, description and a valid category are required." });
    const payload = { title: title.trim(), category, description: description.trim(), location, reporterName: isAnonymous ? "Anonymous" : (reporterName || "Community member"), isAnonymous, imageUrl, status: "Pending" };
    let created;
    if (mongoose.connection.readyState === 1) created = await Report.create(payload);
    else { created = { _id: `demo-${Date.now()}`, ...payload, createdAt: new Date().toISOString() }; demoStore.reports.unshift(created); }
    const alertPayload = { type: "Incident report", title: "New wildlife incident reported", message: `${category}: ${title}`, severity: category === "Forest Fire" ? "High" : "Low", status: "Open" };
    if (mongoose.connection.readyState === 1) await Alert.create(alertPayload);
    else demoStore.alerts.unshift({ _id: `demo-a-${Date.now()}`, ...alertPayload, createdAt: new Date().toISOString() });
    res.status(201).json(created);
  } catch (error) { next(error); }
});

router.patch("/:id/status", async (req, res, next) => {
  try {
    const allowed = ["Pending", "In Progress", "Resolved", "Rejected"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid report status." });
    if (mongoose.connection.readyState === 1) {
      const updated = await Report.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
      if (!updated) return res.status(404).json({ message: "Report not found." });
      return res.json(updated);
    }
    const item = demoStore.reports.find(r => r._id === req.params.id);
    if (!item) return res.status(404).json({ message: "Report not found." });
    item.status = req.body.status; res.json(item);
  } catch (error) { next(error); }
});
export default router;
