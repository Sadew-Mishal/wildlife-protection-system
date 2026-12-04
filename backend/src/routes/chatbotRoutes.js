import { Router } from "express";
import mongoose from "mongoose";
import ChatMessage from "../models/ChatMessage.js";
import { demoStore } from "../data/demoStore.js";
const router = Router();
router.post("/", async (req, res, next) => {
  try {
    const { message, sessionId = "demo-session" } = req.body;
    if (!message?.trim()) return res.status(400).json({ message: "Please enter a message." });
    const text = message.toLowerCase();
    let reply = "Thank you for contacting the Wildlife Protection assistant. If there is immediate danger, move to a safe place and contact the relevant local emergency or wildlife authority. You can also submit an incident report through this website.";
    if (text.includes("fire")) reply = "If you see a forest fire, keep a safe distance, do not enter the affected area, note the location, and report it to the relevant local authorities. You can submit a Forest Fire report from the Reports section.";
    else if (text.includes("elephant") || text.includes("train")) reply = "Keep a safe distance from elephants and never approach or attempt to move them. Report the location to wildlife officers. This prototype does not issue railway movement or stopping instructions.";
    else if (text.includes("water")) reply = "You can report suspected water pollution using the Water Pollution incident category. Sensor readings in this demo are indicative only and do not confirm the presence of toxic chemicals.";
    const userMessage = { sessionId, role: "user", content: message.trim() };
    const botMessage = { sessionId, role: "assistant", content: reply };
    if (mongoose.connection.readyState === 1) await ChatMessage.insertMany([userMessage, botMessage]);
    else demoStore.chats.push(userMessage, botMessage);
    res.json({ sessionId, reply, mode: "demo" });
  } catch (error) { next(error); }
});
export default router;
