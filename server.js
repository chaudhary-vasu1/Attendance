import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes.js";
import http from "http";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// ✅ MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/attendanceDB")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/students", studentRoutes);

// ✅ Dynamic Port Handling
const DEFAULT_PORT = 5000;

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`⚠️ Port ${port} in use, trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error("❌ Server error:", err);
    }
  });
}

startServer(DEFAULT_PORT);
