import { useState, useEffect } from "react";
import { useTasks } from "../../context/TaskContext";

export default function TaskFilters() {
  const { setFilter, filter } = useTasks();
  const [search, setSearch] = useState("");

  // 🔥 Debounced Search
  useEffect(() => {
    const delay = setTimeout(() => {
      setFilter((prev) => ({
        ...prev,
        search,
      }));
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="flex flex-wrap gap-3 mb-6 items-center">

      {/* 🔍 Search */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
        className="flex-1 min-w-[200px] p-3 rounded-lg bg-[#111] text-white border border-gray-800 focus:outline-none focus:border-blue-500 transition"
      />

      {/* 📌 Status */}
      <select
        value={filter.status}
        onChange={(e) =>
          setFilter((prev) => ({ ...prev, status: e.target.value }))
        }
        className="p-3 rounded-lg bg-[#111] text-white border border-gray-800"
      >
        <option value="all">All Status</option>
        <option value="todo">Todo</option>
        <option value="progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      {/* ⚡ Priority */}
      <select
        value={filter.priority}
        onChange={(e) =>
          setFilter((prev) => ({ ...prev, priority: e.target.value }))
        }
        className="p-3 rounded-lg bg-[#111] text-white border border-gray-800"
      >
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      {/* 📅 Date Filter */}
      <input
        type="date"
        value={filter.date === "all" ? "" : filter.date}
        onChange={(e) =>
          setFilter((prev) => ({
            ...prev,
            date: e.target.value || "all",
          }))
        }
        className="p-3 rounded-lg bg-[#111] text-white border border-gray-800"
      />

      {/* 🔥 Today Button */}
      <button
        onClick={() =>
          setFilter((prev) => ({
            ...prev,
            date: today,
          }))
        }
        className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded text-sm transition"
      >
        Today
      </button>

      {/* ❌ Clear Filters */}
      <button
        onClick={() =>
          setFilter({
            search: "",
            status: "all",
            priority: "all",
            date: "all",
          })
        }
        className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm transition"
      >
        Clear
      </button>

    </div>
  );
}