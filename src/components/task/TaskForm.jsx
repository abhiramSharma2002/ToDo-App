import { useState } from "react";
import { useTasks } from "../../context/TaskContext";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";

export default function TaskForm() {
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Task cannot be empty ❌");
      return;
    }

    addTask({
  id: uuidv4(),
  title,
  priority,
  status: "todo",
  date: new Date().toISOString().split("T")[0], // ✅ YYYY-MM-DD
  createdAt: Date.now(), // optional but pro
});

    toast.success("Task added 🚀");

    setTitle("");
    setPriority("medium");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap gap-3 items-center"
    >

      {/* Input */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task..."
        className="flex-1 min-w-[200px] p-3 rounded-lg bg-white/5 border border-white/10 
        focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition"
      />

      {/* Priority */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="p-3 rounded-lg bg-white/5 border border-white/10 text-white"
      >
        <option value="low" className="bg-black text-white">Low</option>
        <option value="medium" className="bg-black text-white">Medium</option>
        <option value="high" className="bg-black text-white">High</option>
      </select>

      {/* Button */}
      <button
        type="submit"
        className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 
        active:scale-95 transition"
      >
        Add
      </button>

    </form>
  );
}