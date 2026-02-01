"use client";
import { useState } from "react";

export default function CalendarSection({ tasks, selectedDate, setSelectedDate }) {

  const tasksForDate = tasks.filter(
    (t) => t.date === selectedDate
  );

  return (
    <div className="card mt-6">
      <h2 className="heading-md mb-4">Calendar</h2>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
        className="input mb-4"
      />
      <ul>
        {tasksForDate.length === 0 && <li>No tasks for this date.</li>}
        {tasksForDate.map((task) => (
          <li key={task.id}>
            {task.title} {task.completed ? "(Completed)" : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}