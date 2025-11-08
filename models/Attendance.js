// models/Attendance.js
import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ["Present", "Absent", "Late"], required: true }
}, { timestamps: true });

attendanceSchema.index({ student: 1, date: 1 }, { unique: true }); // optional: one record per student per date

const Attendance = mongoose.model("Attendance", attendanceSchema);
export default Attendance;
