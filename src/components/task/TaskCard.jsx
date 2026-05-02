import { motion } from "framer-motion";
import { useTasks } from "../../context/TaskContext";
import toast from "react-hot-toast";

export default function TaskCard({ task }) {
  const { deleteTask, updateTask } = useTasks();

  const priorityColors = {
    low: "bg-green-500/20 text-green-400 border border-green-400/20",
    medium: "bg-yellow-500/20 text-yellow-400 border border-yellow-400/20",
    high: "bg-red-500/20 text-red-400 border border-red-400/20",
  };

  const statusColors = {
    todo: "bg-gray-700 hover:bg-gray-600",
    progress: "bg-blue-600 hover:bg-blue-500",
    done: "bg-green-600 hover:bg-green-500",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 
      hover:border-blue-500 hover:bg-white/10 transition duration-300"
    >
      {/* Top */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-white">
            {task.title}
          </h3>

          {/* 📅 Date */}
          <p className="text-xs text-gray-400 mt-1">
            📅 {task.date}
          </p>
        </div>

        <button
          onClick={() => {
            deleteTask(task.id);
            toast.error("Task deleted ❌");
          }}
          className="text-gray-500 hover:text-red-500 text-sm transition"
        >
          ✕
        </button>
      </div>

      {/* Priority */}
      <span
        className={`text-xs px-2 py-1 rounded mt-3 inline-block ${priorityColors[task.priority]}`}
      >
        {task.priority}
      </span>

      {/* Status */}
      <div className="flex gap-2 mt-3">
        {["todo", "progress", "done"].map((status) => (
          <button
            key={status}
            onClick={() => {
              updateTask(task.id, { status });
              toast.success(`Moved to ${status} ✅`);
            }}
            className={`text-xs px-2 py-1 rounded transition text-white
              ${
                task.status === status
                  ? statusColors[status] + " ring-2 ring-white/30"
                  : "bg-[#1a1a1a] border border-gray-700 hover:border-blue-500"
              }`}
          >
            {status}
          </button>
        ))}
      </div>
    </motion.div>
  );
}