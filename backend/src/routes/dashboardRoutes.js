import { Router } from "express";
import mongoose from "mongoose";
import Report from "../models/Report.js";
import SensorReading from "../models/SensorReading.js";
import Alert from "../models/Alert.js";
import { demoStore } from "../data/demoStore.js";

const router = Router();
router.get("/stats", async (_req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const [totalReports, pendingReports, openAlerts, latestReading] = await Promise.all([
        Report.countDocuments(), Report.countDocuments({ status: "Pending" }), Alert.countDocuments({ status: "Open" }), SensorReading.findOne().sort({ recordedAt: -1 })
      ]);
      return res.json({ totalReports, pendingReports, openAlerts, devicesOnline: latestReading ? 1 : 0 });
    }
    res.json({ totalReports: demoStore.reports.length, pendingReports: demoStore.reports.filter(r => r.status === "Pending").length, openAlerts: demoStore.alerts.filter(a => a.status === "Open").length, devicesOnline: demoStore.readings.length });
  } catch (error) { next(error); }
});
export default router;
