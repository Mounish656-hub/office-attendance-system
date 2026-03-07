const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Load .env from root folder
dotenv.config({ path: "../.env" });

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

// Routes
const authRoutes = require("./routes/authroute");
app.use("/auth", authRoutes);

const attendanceRoutes = require("./routes/attendance");
app.use("/attendance", attendanceRoutes);

const leaveRoutes = require("./routes/leave");
app.use("/leave", leaveRoutes);

const adminRoutes = require("./routes/admin");
app.use("/admin", adminRoutes);

// Connect to MongoDB (no deprecated options)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
