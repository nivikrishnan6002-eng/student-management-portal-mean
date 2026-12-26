const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, trim: true, unique: true, uppercase: true },
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"] },
  phone: { type: String, required: true, trim: true, match: [/^[0-9]{10}$/, "Phone must contain 10 digits"] },
  department: { type: String, required: true, enum: ["Information Technology", "Computer Science", "Electronics", "Electrical", "Mechanical", "Civil", "Other"] },
  year: { type: Number, required: true, min: 1, max: 5 },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);