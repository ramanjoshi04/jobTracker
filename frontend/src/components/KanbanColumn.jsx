import React from "react";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import SortableJob from "./SortableJob.jsx";
import Card from "./Card.jsx";

export default function KanbanColumn({ title, items, onEdit, onDelete }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-200">{title}</div>
        <div className="text-xs text-slate-400">{items.length}</div>
      </div>
      <Card className="p-3 bg-slate-900/40">
        <SortableContext items={items.map(i => i._id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-3">
            {items.map(job => (
              <SortableJob key={job._id} job={job} onEdit={onEdit} onDelete={onDelete} />
            ))}
            {items.length === 0 ? (
              <div className="text-xs text-slate-400 py-6 text-center">Drop jobs here</div>
            ) : null}
          </div>
        </SortableContext>
      </Card>
    </div>
  );
}
