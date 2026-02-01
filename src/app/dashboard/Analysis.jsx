// src/app/dashboard/Analysis.jsx
export default function Analysis({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="card mt-6">
      <h2 className="heading-md mb-4">Analytics</h2>
      <p>Total tasks: {total}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {pending}</p>
    </div>
  );
}