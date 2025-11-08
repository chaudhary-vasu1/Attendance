import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, required: true },
  lecture: { type: String, required: true },
  present: { type: Boolean, required: true },
  date: { type: String, required: true },  // e.g. 2025-11-08
  time: { type: String, required: true },  // e.g. 16:45
}, { timestamps: true });

export default mongoose.model("Student", studentSchema);
