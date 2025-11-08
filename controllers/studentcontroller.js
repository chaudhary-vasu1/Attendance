// controllers/studentController.js
import Student from "../models/Student.js";

export const addStudent = async (req, res) => {
  try {
    const { name, rollNumber, className } = req.body;
    if (!name || !rollNumber) return res.status(400).json({ message: "Name and rollNumber are required" });
    const exists = await Student.findOne({ rollNumber });
    if (exists) return res.status(409).json({ message: "Roll number already exists" });

    const student = await Student.create({ name, rollNumber, className });
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ name: 1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
