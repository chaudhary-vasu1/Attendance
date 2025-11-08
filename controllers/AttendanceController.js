// controllers/attendanceController.js
import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";

export const markAttendance = async (req, res) => {
  try {
    const { studentId, status, date } = req.body;
    if (!studentId || !status) return res.status(400).json({ message: "studentId and status required" });

    // validate student
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    // normalize date to midnight for daily uniqueness
    const d = date ? new Date(date) : new Date();
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());

    // upsert attendance (create or update)
    const record = await Attendance.findOneAndUpdate(
      { student: studentId, date: day },
      { student: studentId, status, date: day },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(record);
  } catch (err) {
    // handle unique index conflict
    if (err.code === 11000) return res.status(409).json({ message: "Attendance already marked for this student/date" });
    res.status(500).json({ message: err.message });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const { studentId } = req.query; // optional filter
    const filter = studentId ? { student: studentId } : {};
    const records = await Attendance.find(filter)
      .populate("student", "name rollNumber className")
      .sort({ date: -1, createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// summary for a student or overall
export const getSummary = async (req, res) => {
  try {
    // very simple summary - total records per status
    const pipeline = [
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ];
    const summary = await Attendance.aggregate(pipeline);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
