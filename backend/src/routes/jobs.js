const router = require("express").Router();
const auth = require("../middleware/auth");
const Job = require("../models/Job");
const { STATUSES } = require("../models/Job");
const { pick } = require("../utils/validate");

const UPDATABLE = ["company", "role", "status", "link", "location", "salary", "notes", "appliedDate"];

router.get("/", auth, async (req, res) => {
  const { q, status } = req.query || {};
  const filter = { userId: req.user.id };
  if (status && STATUSES.includes(status)) filter.status = status;

  if (q && String(q).trim()) {
    const needle = String(q).trim();
    filter.$or = [
      { company: { $regex: needle, $options: "i" } },
      { role: { $regex: needle, $options: "i" } },
      { location: { $regex: needle, $options: "i" } },
    ];
  }

  const jobs = await Job.find(filter).sort({ updatedAt: -1 });
  return res.json(jobs);
});

router.post("/", auth, async (req, res) => {
  const data = pick(req.body, UPDATABLE);
  if (!data.company || !data.role) return res.status(400).json({ error: "company and role required" });
  if (data.status && !STATUSES.includes(data.status)) return res.status(400).json({ error: "Invalid status" });

  const job = await Job.create({ ...data, userId: req.user.id });
  return res.json(job);
});

router.patch("/:id", auth, async (req, res) => {
  const data = pick(req.body, UPDATABLE);
  if (data.status && !STATUSES.includes(data.status)) return res.status(400).json({ error: "Invalid status" });

  const job = await Job.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { $set: data },
    { new: true }
  );
  if (!job) return res.status(404).json({ error: "Not found" });
  return res.json(job);
});

router.delete("/:id", auth, async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!job) return res.status(404).json({ error: "Not found" });
  return res.json({ ok: true });
});

// Analytics: status counts + weekly applied trend (last 8 weeks)
router.get("/analytics", auth, async (req, res) => {
  const userId = req.user.id;

  const statusCountsAgg = await Job.aggregate([
    { $match: { userId: new (require("mongoose")).Types.ObjectId(userId) } },
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  const statusCounts = {};
  for (const s of STATUSES) statusCounts[s] = 0;
  for (const row of statusCountsAgg) statusCounts[row._id] = row.count;

  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() - 7 * 8); // last 8 weeks

  const weeklyAgg = await Job.aggregate([
    { $match: { userId: new (require("mongoose")).Types.ObjectId(userId), appliedDate: { $gte: start } } },
    {
      $group: {
        _id: {
          year: { $isoWeekYear: "$appliedDate" },
          week: { $isoWeek: "$appliedDate" }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { "_id.year": 1, "_id.week": 1 } }
  ]);

  // Convert to labels (YYYY-Www)
  const weekly = weeklyAgg.map(r => ({
    week: `${r._id.year}-W${String(r._id.week).padStart(2, "0")}`,
    count: r.count
  }));

  return res.json({ statusCounts, weekly });
});

module.exports = router;
