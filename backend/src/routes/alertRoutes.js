import { Router } from "express";
import mongoose from "mongoose";
import Alert from "../models/Alert.js";
import { demoStore } from "../data/demoStore.js";
const router = Router();
router.get("/", async (_req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) return res.json(await Alert.find().sort({ createdAt: -1 }).limit(100));
    res.json([...demoStore.alerts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (error) { next(error); }
});
export default router;
