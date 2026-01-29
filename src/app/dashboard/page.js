"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
    } else {
      setUser(storedUser);
      const savedTasks = JSON.parse(
        localStorage.getItem(`tasks-${storedUser}`) || "[]"
      );
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`tasks-${user}`, JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const progress = tasks.length
    ? Math.round(
        (tasks.filter((t) => t.completed).length / tasks.length) * 100
      )
    : 0;

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <main className="container">
      <h1>Welcome, {user}</h1>
      <button onClick={logout}>Logout</button>

      <div className="input-box">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="New task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <p>{progress}% Completed</p>

      <ul className="task-list">
        {tasks.map((t, i) => (
          <li key={i} className={t.completed ? "done" : ""}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTask(i)}
            />
            <span>{t.text}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
