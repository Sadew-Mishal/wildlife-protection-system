import { Router } from "express";
import mongoose from "mongoose";
import SatelliteEvent from "../models/SatelliteEvent.js";
import { demoStore } from "../data/demoStore.js";
const router = Router();
router.get("/events", async (_req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) return res.json(await SatelliteEvent.find().sort({ detectedAt: -1 }).limit(100));
    res.json(demoStore.satelliteEvents);
  } catch (error) { next(error); }
});
export default router;
