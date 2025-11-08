import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// ✅ Get all records
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add a record
router.post("/", async (req, res) => {
  try {
    const { name, rollNumber, lecture, present } = req.body;

    const now = new Date();
    const date = now.toLocaleDateString("en-GB"); // DD/MM/YYYY
    const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

    const student = new Student({
      name,
      rollNumber,
      lecture,
      present,
      date,
      time,
    });

    await student.save();
    res.json({ message: "✅ Attendance added successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Reset all records
router.delete("/reset", async (req, res) => {
  try {
    await Student.deleteMany({});
    res.json({ message: "🧹 All attendance records cleared!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
