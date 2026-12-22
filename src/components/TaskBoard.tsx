// "use client";

// import { useEffect, useState } from "react";

// type TaskStatus = "todo" | "in-progress" | "done";

// type Task = {
//   id: string;
//   title: string;
//   description: string;
//   status: TaskStatus;
// };

// const COLUMNS: { key: TaskStatus; label: string }[] = [
//   { key: "todo", label: "To Do" },
//   { key: "in-progress", label: "In Progress" },
//   { key: "done", label: "Done" },
// ];

// export default function TaskBoard() {
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [draggedId, setDraggedId] = useState<string | null>(null);

//   async function loadTasks() {
//     try {
//       setError("");
//       const res = await fetch("/api/tasks");
//       if (!res.ok) throw new Error("Failed to load tasks");
//       const data: Task[] = await res.json();
//       setTasks(data);
//     } catch {
//       setError("Could not load tasks. Please refresh.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadTasks();
//   }, []);

//   async function handleCreate(e: React.FormEvent) {
//     e.preventDefault();
//     if (!title.trim()) {
//       setError("Please enter a task title.");
//       return;
//     }

//     try {
//       setError("");
//       const res = await fetch("/api/tasks", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ title, description }),
//       });
//       if (!res.ok) throw new Error("Failed to create task");
//       const created: Task = await res.json();
//       setTasks((prev) => [created, ...prev]);
//       setTitle("");
//       setDescription("");
//     } catch {
//       setError("Could not create task.");
//     }
//   }

//   async function handleMove(taskId: string, newStatus: TaskStatus) {
//     setTasks((prev) =>
//       prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
//     );

//     try {
//       const res = await fetch(`/api/tasks/${taskId}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus }),
//       });
//       if (!res.ok) throw new Error("Failed to update task");
//     } catch {
//       setError("Could not update task status.");
//       loadTasks();
//     }
//   }

//   async function handleDelete(taskId: string) {
//     try {
//       setError("");
//       const res = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
//       if (!res.ok) throw new Error("Failed to delete task");
//       setTasks((prev) => prev.filter((t) => t.id !== taskId));
//     } catch {
//       setError("Could not delete task.");
//     }
//   }

//   return (
//     <div className="mt-8 space-y-8">
//       <form
//         onSubmit={handleCreate}
//         className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row"
//       >
//         <input
//           type="text"
//           placeholder="Task title..."
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600"
//         />
//         <input
//           type="text"
//           placeholder="Short description (optional)"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600"
//         />
//         <button
//           type="submit"
//           className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
//         >
//           Add Task
//         </button>
//       </form>

//       {error && (
//         <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
//           {error}
//         </p>
//       )}

//       {loading ? (
//         <p className="text-slate-600">Loading tasks...</p>
//       ) : (
//         <div className="grid gap-6 md:grid-cols-3">
//           {COLUMNS.map((col) => {
//             const colTasks = tasks.filter((t) => t.status === col.key);
//             return (
//               <section
//                 key={col.key}
//                 onDragOver={(e) => e.preventDefault()}
//                 onDrop={() => {
//                   if (draggedId) {
//                     handleMove(draggedId, col.key);
//                     setDraggedId(null);
//                   }
//                 }}
//                 className="min-h-64 rounded-xl border border-slate-200 bg-slate-100 p-4"
//               >
//                 <h2 className="mb-4 font-semibold text-slate-800">
//                   {col.label} ({colTasks.length})
//                 </h2>

//                 <div className="space-y-3">
//                   {colTasks.map((task) => (
//                     <article
//                       key={task.id}
//                       draggable
//                       onDragStart={() => setDraggedId(task.id)}
//                       className="cursor-grab rounded-lg border border-slate-200 bg-white p-4 shadow-sm active:cursor-grabbing"
//                     >
//                       <h3 className="font-medium text-slate-900">
//                         {task.title}
//                       </h3>
//                       {task.description && (
//                         <p className="mt-1 text-sm text-slate-600">
//                           {task.description}
//                         </p>
//                       )}
//                       <button
//                         type="button"
//                         onClick={() => handleDelete(task.id)}
//                         className="mt-3 text-xs font-medium text-red-600 hover:underline"
//                       >
//                         Delete
//                       </button>
//                     </article>
//                   ))}
//                 </div>
//               </section>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";

type TaskStatus = "todo" | "in-progress" | "done";

type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
};

const COLUMNS: {
  key: TaskStatus;
  label: string;
  columnBg: string;
  badgeBg: string;
  dotBg: string;
  cardAccent: string;
}[] = [
  {
    key: "todo",
    label: "To Do",
    columnBg: "bg-slate-100/90 border-slate-200",
    badgeBg: "bg-slate-200 text-slate-700",
    dotBg: "bg-slate-500",
    cardAccent: "border-l-4 border-l-slate-400 bg-white",
  },
  {
    key: "in-progress",
    label: "In Progress",
    columnBg: "bg-amber-50/80 border-amber-200",
    badgeBg: "bg-amber-100 text-amber-800",
    dotBg: "bg-amber-500",
    cardAccent: "border-l-4 border-l-amber-400 bg-amber-50/30",
  },
  {
    key: "done",
    label: "Done",
    columnBg: "bg-emerald-50/80 border-emerald-200",
    badgeBg: "bg-emerald-100 text-emerald-800",
    dotBg: "bg-emerald-500",
    cardAccent: "border-l-4 border-l-emerald-500 bg-emerald-50/30",
  },
];

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<TaskStatus | null>(null);

  async function loadTasks() {
    try {
      setError("");
      const res = await fetch("/api/tasks");
      if (!res.ok) throw new Error("Failed to load tasks");
      const data: Task[] = await res.json();
      setTasks(data);
    } catch {
      setError("Could not load tasks. Please refresh.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error("Failed to create task");
      const created: Task = await res.json();
      setTasks((prev) => [created, ...prev]);
      setTitle("");
      setDescription("");
    } catch {
      setError("Could not create task.");
    }
  }

  async function handleMove(taskId: string, newStatus: TaskStatus) {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update task");
    } catch {
      setError("Could not update task status.");
      loadTasks();
    }
  }

  async function handleDelete(taskId: string) {
    try {
      setError("");
      const res = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete task");
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch {
      setError("Could not delete task.");
    }
  }

  return (
    <div className="mt-8 space-y-8">
      <form
        onSubmit={handleCreate}
        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row"
      >
        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
        <input
          type="text"
          placeholder="Short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          Add Task
        </button>
      </form>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-slate-600">Loading tasks...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            const isOver = dragOverCol === col.key;

            return (
              <section
                key={col.key}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverCol(col.key);
                }}
                onDragLeave={() => setDragOverCol(null)}
                onDrop={() => {
                  if (draggedId) {
                    handleMove(draggedId, col.key);
                    setDraggedId(null);
                  }
                  setDragOverCol(null);
                }}
                className={`min-h-72 rounded-2xl border p-4 shadow-sm transition ${col.columnBg} ${
                  isOver ? "ring-2 ring-blue-400 scale-[1.01]" : ""
                }`}
              >
                <header className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${col.dotBg}`} />
                    <h2 className="font-semibold text-slate-800">
                      {col.label}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${col.badgeBg}`}
                  >
                    {colTasks.length}
                  </span>
                </header>

                <div className="space-y-3">
                  {colTasks.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-300/80 py-8 text-center text-xs text-slate-400">
                      Drop a task here
                    </p>
                  ) : (
                    colTasks.map((task) => (
                      <article
                        key={task.id}
                        draggable
                        onDragStart={() => setDraggedId(task.id)}
                        onDragEnd={() => {
                          setDraggedId(null);
                          setDragOverCol(null);
                        }}
                        className={`cursor-grab rounded-xl border border-slate-200/80 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing ${col.cardAccent}`}
                      >
                        <h3
                          className={`font-medium text-slate-900 ${
                            col.key === "done"
                              ? "line-through text-slate-500"
                              : ""
                          }`}
                        >
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="mt-1 text-sm text-slate-600">
                            {task.description}
                          </p>
                        )}
                        <div className="mt-3 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleDelete(task.id)}
                            className="rounded-md px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
