import React, { useEffect, useMemo, useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

import Shell from "../components/Shell.jsx";
import Navbar from "../components/Navbar.jsx";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Modal from "../components/Modal.jsx";
import JobForm from "../components/JobForm.jsx";
import KanbanColumn from "../components/KanbanColumn.jsx";
import api from "../lib/api.js";

import { PieChart, Pie, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [analytics, setAnalytics] = useState({ statusCounts: {}, weekly: [] });
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const [jobsRes, aRes] = await Promise.all([
        api.get("/api/jobs", { params: { q } }),
        api.get("/api/jobs/analytics")
      ]);
      setJobs(jobsRes.data || []);
      setAnalytics(aRes.data || { statusCounts: {}, weekly: [] });
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to load data");
    }
  }

  useEffect(() => { load(); }, []);
  useEffect(() => {
    const t = setTimeout(() => load(), 350);
    return () => clearTimeout(t);
  }, [q]);

  const byStatus = useMemo(() => {
    const map = {};
    for (const s of STATUSES) map[s] = [];
    for (const j of jobs) map[j.status]?.push(j);
    return map;
  }, [jobs]);

  const pieData = STATUSES.map(s => ({ name: s, value: analytics.statusCounts?.[s] || 0 }));
  const weeklyData = (analytics.weekly || []).map(w => ({ week: w.week, count: w.count }));

  function openNew() {
    setEditing(null);
    setOpen(true);
  }

  function openEdit(job) {
    setEditing(job);
    setOpen(true);
  }

  async function saveJob(data) {
    try {
      if (editing) {
        const res = await api.patch(`/api/jobs/${editing._id}`, data);
        setJobs(prev => prev.map(j => j._id === editing._id ? res.data : j));
      } else {
        const res = await api.post("/api/jobs", data);
        setJobs(prev => [res.data, ...prev]);
      }
      setOpen(false);
      setEditing(null);
      const aRes = await api.get("/api/jobs/analytics");
      setAnalytics(aRes.data);
    } catch (e) {
      alert(e?.response?.data?.error || "Save failed");
    }
  }

  async function deleteJob(job) {
    if (!confirm("Delete this job?")) return;
    try {
      await api.delete(`/api/jobs/${job._id}`);
      setJobs(prev => prev.filter(j => j._id !== job._id));
      const aRes = await api.get("/api/jobs/analytics");
      setAnalytics(aRes.data);
    } catch (e) {
      alert(e?.response?.data?.error || "Delete failed");
    }
  }

  function findStatusForId(id) {
    for (const s of STATUSES) {
      if (byStatus[s].some(j => j._id === id)) return s;
    }
    return null;
  }

  async function onDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const fromStatus = findStatusForId(activeId);
    let toStatus = findStatusForId(overId);

    // If dropping into empty column, overId might be a column container id in future; for simplicity we treat overId as job id.
    if (!fromStatus) return;
    if (!toStatus) toStatus = fromStatus;

    if (fromStatus === toStatus && activeId !== overId) {
      // Reorder within same column
      const items = byStatus[fromStatus];
      const oldIndex = items.findIndex(j => j._id === activeId);
      const newIndex = items.findIndex(j => j._id === overId);
      const moved = arrayMove(items, oldIndex, newIndex);
      // rebuild jobs with new order for that column
      const other = jobs.filter(j => j.status !== fromStatus);
      setJobs([...moved, ...other]);
      return;
    }

    if (fromStatus !== toStatus) {
      // Optimistic update status
      setJobs(prev => prev.map(j => j._id === activeId ? { ...j, status: toStatus } : j));
      try {
        await api.patch(`/api/jobs/${activeId}`, { status: toStatus });
        const aRes = await api.get("/api/jobs/analytics");
        setAnalytics(aRes.data);
      } catch (e) {
        // rollback on failure
        setJobs(prev => prev.map(j => j._id === activeId ? { ...j, status: fromStatus } : j));
        alert(e?.response?.data?.error || "Failed to move job");
      }
    }
  }

  return (
    <Shell
      title="Your pipeline"
      subtitle="Track applications with drag & drop and show analytics during interviews."
      right={<Navbar onNewJob={openNew} />}
    >
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">Kanban Board</div>
              <div className="text-xs text-slate-300">Drag cards to update status (auto-syncs to backend).</div>
            </div>
            <div className="w-full md:max-w-sm">
              <Input label="Search (company, role, location)" value={q} onChange={e=>setQ(e.target.value)} placeholder="e.g., RBC, Data Analyst, Toronto" />
            </div>
          </div>

          {err ? <div className="mt-3 text-sm text-rose-200">{err}</div> : null}

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
              {STATUSES.map((s) => (
                <KanbanColumn
                  key={s}
                  title={s}
                  items={byStatus[s] || []}
                  onEdit={openEdit}
                  onDelete={deleteJob}
                />
              ))}
            </DndContext>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="p-4">
            <div className="text-sm font-semibold">Status distribution</div>
            <div className="text-xs text-slate-300">Quick snapshot for interview narration.</div>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-300">
              {STATUSES.map(s => (
                <div key={s} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 px-3 py-2">
                  <span>{s}</span>
                  <span className="text-slate-100 font-semibold">{analytics.statusCounts?.[s] || 0}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-sm font-semibold">Weekly applications</div>
            <div className="text-xs text-slate-300">Trend for the last ~8 weeks (ISO week).</div>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" hide />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => { setOpen(false); setEditing(null); }}
        title={editing ? "Edit job" : "Create job"}
      >
        <JobForm initial={editing} onSubmit={saveJob} onCancel={() => { setOpen(false); setEditing(null); }} />
      </Modal>
    </Shell>
  );
}
