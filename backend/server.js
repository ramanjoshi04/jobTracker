require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./src/routes/auth");
const jobRoutes = require("./src/routes/jobs");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "*";
app.use(cors({ origin: corsOrigin === "*" ? true : corsOrigin, credentials: false }));
app.use(express.json({ limit: "1mb" }));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connect error:", err.message));

app.get("/", (req, res) => res.send("JobTracker API running"));
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`🚀 API listening on http://localhost:${port}`));
