
const dns = require("node:dns");

// Fix MongoDB Atlas DNS resolution
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

let connectionPromise;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is missing");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000
    }).catch(err => {
      connectionPromise = null;
      throw err;
    });
  }

  await connectionPromise;
}

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Student Management API"
  });
});

// Connect MongoDB before student operations
app.use("/api/students", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("MongoDB connection error:", err.message);

    res.status(503).json({
      message: "Database connection failed",
      error: err.message
    });
  }
});

// Get all students and search
app.get("/api/students", async (req, res) => {
  try {
    const filter = {};

    if (req.query.department) {
      filter.department = req.query.department;
    }

    if (req.query.search) {
      const q = String(req.query.search).trim();

      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
        { studentId: { $regex: q, $options: "i" } }
      ];
    }

    const students = await Student.find(filter).sort({
      createdAt: -1
    });

    res.json(students);
  } catch (err) {
    res.status(500).json({
      message: "Could not fetch students",
      error: err.message
    });
  }
});

// Add a student
app.post("/api/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({
      message: err.code === 11000
        ? "Student ID or email already exists"
        : err.message
    });
  }
});

// Update a student
app.put("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json(student);
  } catch (err) {
    res.status(400).json({
      message: err.code === 11000
        ? "Student ID or email already exists"
        : err.message
    });
  }
});

// Delete a student
app.delete("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json({
      message: "Student deleted successfully"
    });
  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
});

// General error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Internal server error"
  });
});

module.exports = app;
