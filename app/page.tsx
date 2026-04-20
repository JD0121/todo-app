"use client";

import { useState, useEffect } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  // Load tasks from API on mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (task.trim() === "") return;
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: task }),
    });
    setTask("");
    loadTasks();
  };

  const toggleTask = async (id: number, completed: boolean) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    loadTasks();
  };

  const deleteTask = async (id: number) => {
    await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
    });
    loadTasks();
  };

  const startEdit = (id: number, currentTitle: string) => {
    setEditingId(id);
    setEditTitle(currentTitle);
  };

  const saveEdit = async (id: number) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle }),
    });
    setEditingId(null);
    setEditTitle("");
    loadTasks();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black">
      <main className="w-full max-w-md p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center text-black dark:text-white mb-6">
          My TODO App
        </h1>

        {/* Input + Add button */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Write your todo here..."
            className="flex-1 px-3 py-2 border rounded-md dark:bg-zinc-800 dark:text-white
                       focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-blue-600 text-white rounded-md 
                       hover:bg-blue-700 hover:scale-105 transition-transform"
          >
            Add
          </button>
        </div>

        {/* Task list */}
        <ul className="space-y-3">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center px-3 py-2 border rounded-lg 
                         dark:border-zinc-700 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTask(t.id, t.completed)}
                  className="accent-blue-600 scale-110 transition-transform"
                />
                {editingId === t.id ? (
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(t.id);
                      if (e.key === "Escape") {
                        setEditingId(null);
                        setEditTitle("");
                      }
                    }}
                    className="px-2 py-1 border rounded-md dark:bg-zinc-800 dark:text-white
                               focus:ring-2 focus:ring-green-500"
                  />
                ) : (
                  <span
                    className={`cursor-pointer ${
                      t.completed
                        ? "line-through text-gray-400 italic"
                        : "text-black dark:text-white font-medium"
                    }`}
                  >
                    {t.title}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                {editingId === t.id ? (
                  <button
                    onClick={() => saveEdit(t.id)}
                    className="px-2 py-1 text-sm bg-green-600 text-white rounded 
                               hover:bg-green-700 transition-colors"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(t.id, t.title)}
                    className="px-2 py-1 text-sm bg-yellow-500 text-white rounded 
                               hover:bg-yellow-600 transition-colors"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => deleteTask(t.id)}
                  className="px-2 py-1 text-sm bg-red-600 text-white rounded 
                             hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
