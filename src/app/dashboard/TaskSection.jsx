"use client";

import { useState } from "react";
import { Trash2, Pencil, Check } from "lucide-react";

export default function TaskSection({ tasks, setTasks, selectedDate }) {
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  /* ================= ADD TASK ================= */
  const addTask = () => {
    if (!title.trim() || !selectedDate) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title,
        completed: false,
        date: selectedDate // Assign selected calendar date
      }
    ]);

    setTitle("");
  };

  /* ================= DELETE TASK ================= */
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  /* ================= TOGGLE COMPLETE ================= */
  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  /* ================= SAVE EDIT ================= */
  const saveEdit = (id) => {
    if (!editingTitle.trim()) return;

    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, title: editingTitle } : task
      )
    );

    setEditingId(null);
    setEditingTitle("");
  };

  // Filter tasks for the selected date
  const tasksForDate = tasks.filter(task => task.date === selectedDate);

  return (
    <section className="card">
      <h2 className="heading-md mb-4">
        Tasks {selectedDate ? `for ${selectedDate}` : ""}
      </h2>

      {/* ADD TASK */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input flex-1"
          disabled={!selectedDate} // Cannot add task without date
        />
        <button onClick={addTask} className="btn-primary" disabled={!selectedDate}>
          Add
        </button>
      </div>

      {/* TASK LIST */}
      <div className="space-y-3">
        {tasksForDate.length === 0 && (
          <p className="text-sm text-slate-500">
            No tasks for this date.
          </p>
        )}

        {tasksForDate.map(task => (
          <div
            key={task.id}
            className="flex items-center justify-between gap-3 p-4 rounded-lg border bg-white"
          >
            {/* LEFT */}
            <div className="flex items-center gap-3 flex-1">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-4 h-4"
              />

              {editingId === task.id ? (
                <input
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  className="input flex-1"
                />
              ) : (
                <span
                  className={`text-sm ${
                    task.completed
                      ? "line-through text-slate-400"
                      : "text-slate-700"
                  }`}
                >
                  {task.title}
                </span>
              )}
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-2">
              {editingId === task.id ? (
                <button
                  onClick={() => saveEdit(task.id)}
                  className="icon-btn text-green-600"
                >
                  <Check size={16} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditingId(task.id);
                    setEditingTitle(task.title);
                  }}
                  className="icon-btn"
                >
                  <Pencil size={16} />
                </button>
              )}

              <button
                onClick={() => deleteTask(task.id)}
                className="icon-btn text-red-500"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}