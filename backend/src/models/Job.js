const mongoose = require("mongoose");

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const JobSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    status: { type: String, enum: STATUSES, default: "Applied", index: true },
    link: { type: String, default: "" },
    location: { type: String, default: "" },
    salary: { type: String, default: "" },
    notes: { type: String, default: "" },
    appliedDate: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", JobSchema);
module.exports.STATUSES = STATUSES;
