import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/db.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import iotRoutes from "./routes/iotRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";
import satelliteRoutes from "./routes/satelliteRoutes.js";
import chatbotRoutes from "./routes/chatbotRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "wildlife-protection-api", database: process.env.MONGO_URI ? "configured" : "demo-memory" }));
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/iot", iotRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/satellite", satelliteRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
try {
  await connectDatabase();
  app.listen(port, () => console.log(`Wildlife Protection API listening on http://localhost:${port}`));
} catch (error) {
  console.error("Could not start API:", error.message);
  process.exit(1);
}
