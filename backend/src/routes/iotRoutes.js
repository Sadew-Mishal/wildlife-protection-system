import { Router } from "express";
import mongoose from "mongoose";
import SensorReading from "../models/SensorReading.js";
import Alert from "../models/Alert.js";
import { demoStore } from "../data/demoStore.js";

const router = Router();
router.get("/readings", async (_req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) return res.json(await SensorReading.find().sort({ recordedAt: -1 }).limit(100));
    res.json([...demoStore.readings].sort((a, b) => new Date(b.recordedAt) - new Date(a.recordedAt)));
  } catch (error) { next(error); }
});

router.post("/readings", async (req, res, next) => {
  try {
    const { deviceId, locationName, latitude, longitude, ph, turbidity, tds, temperature } = req.body;
    if (!deviceId || ![ph, turbidity, tds, temperature].every(v => Number.isFinite(Number(v)))) return res.status(400).json({ message: "deviceId and numeric pH, turbidity, TDS and temperature values are required." });
    // These are starter demo thresholds only. Calibrate them for the actual water body and sensor hardware.
    const status = Number(ph) < 6.5 || Number(ph) > 8.5 || Number(turbidity) > 5 ? "Check" : "Normal";
    const payload = { deviceId, locationName, latitude, longitude, ph: Number(ph), turbidity: Number(turbidity), tds: Number(tds), temperature: Number(temperature), status, recordedAt: new Date() };
    let created;
    if (mongoose.connection.readyState === 1) created = await SensorReading.create(payload);
    else { created = { _id: `demo-s-${Date.now()}`, ...payload, recordedAt: new Date().toISOString() }; demoStore.readings.unshift(created); }
    if (status !== "Normal") {
      const alertPayload = { type: "Water quality", title: "Water quality reading needs review", message: `${deviceId} at ${locationName || "unknown location"} reported readings outside the demo thresholds.`, severity: "Medium", status: "Open" };
      if (mongoose.connection.readyState === 1) await Alert.create(alertPayload);
      else demoStore.alerts.unshift({ _id: `demo-a-${Date.now()}`, ...alertPayload, createdAt: new Date().toISOString() });
    }
    res.status(201).json(created);
  } catch (error) { next(error); }
});
export default router;
