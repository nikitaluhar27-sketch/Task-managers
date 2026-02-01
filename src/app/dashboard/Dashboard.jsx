"use client";
import { useState } from "react";
import TaskSection from "./TaskSection";
import CalendarSection from "./CalendarSection";
import Analysis from "./Analysis";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="p-6 space-y-6">
      <TaskSection tasks={tasks} setTasks={setTasks} />
      <CalendarSection tasks={tasks} />
      <Analysis tasks={tasks} />
    </div>
  );
}