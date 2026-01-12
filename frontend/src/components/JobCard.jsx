import React from "react";
import Card from "./Card.jsx";
import Button from "./Button.jsx";

export default function JobCard({ job, onEdit, onDelete }) {
  return (
    <Card className="p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate">{job.role}</div>
          <div className="text-xs text-slate-300 truncate">{job.company}{job.location ? " • " + job.location : ""}</div>
          {job.link ? (
            <a className="text-xs text-emerald-200 hover:underline" href={job.link} target="_blank" rel="noreferrer">
              Open link
            </a>
          ) : null}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => onEdit(job)} className="text-xs text-slate-300 hover:text-white">Edit</button>
          <button onClick={() => onDelete(job)} className="text-xs text-rose-200 hover:text-rose-100">Delete</button>
        </div>
      </div>
      {job.notes ? <div className="mt-2 text-xs text-slate-300 line-clamp-3">{job.notes}</div> : null}
    </Card>
  );
}
