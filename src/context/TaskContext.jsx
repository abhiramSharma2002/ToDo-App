import { createContext, useContext, useState, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("tasks", []);

//   const [filter, setFilter] = useState({
//     search: "",
//     status: "all",
//     priority: "all",
//   });

  const [filter, setFilter] = useState({
  search: "",
  status: "all",
  priority: "all",
  date: "all", // 🔥 NEW
});

  // ➕ Add Task
  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  // ❌ Delete Task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ✏️ Update Task
  const updateTask = (id, newData) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...newData } : t
      )
    );
  };

  // 🔍 Filtered Tasks (Optimized)
  const filteredTasks = useMemo(() => {
  return tasks.filter((task) => {
    const title = task.title?.toLowerCase() || "";

    return (
      title.includes(filter.search.toLowerCase()) &&
      (filter.status === "all" || task.status === filter.status) &&
      (filter.priority === "all" || task.priority === filter.priority) &&
      (filter.date === "all" || task.date === filter.date) // 🔥 NEW
    );
  });
}, [tasks, filter]);

  // 📊 Derived Stats (FOR ANALYTICS)
  const stats = useMemo(() => {
    const total = tasks.length;

    const completed = tasks.filter((t) => t.status === "done").length;
    const todo = tasks.filter((t) => t.status === "todo").length;
    const progress = tasks.filter((t) => t.status === "progress").length;

    const low = tasks.filter((t) => t.priority === "low").length;
    const medium = tasks.filter((t) => t.priority === "medium").length;
    const high = tasks.filter((t) => t.priority === "high").length;

    return {
      total,
      completed,
      todo,
      progress,
      low,
      medium,
      high,
      completionRate: total
        ? ((completed / total) * 100).toFixed(0)
        : 0,
    };
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        filteredTasks,
        stats, // 🔥 NEW (important)
        addTask,
        deleteTask,
        updateTask,
        setFilter,
        filter,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);