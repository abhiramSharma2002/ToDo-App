import { useTasks } from "../context/TaskContext";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Analytics() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const todo = tasks.filter((t) => t.status === "todo").length;
  const progress = tasks.filter((t) => t.status === "progress").length;

  const completionRate = total
    ? ((completed / total) * 100).toFixed(0)
    : 0;

  // 🔥 Priority Data
  const priorityData = [
    { name: "Low", value: tasks.filter((t) => t.priority === "low").length },
    { name: "Medium", value: tasks.filter((t) => t.priority === "medium").length },
    { name: "High", value: tasks.filter((t) => t.priority === "high").length },
  ];

  // 🔥 Status Data
  const statusData = [
    { name: "Todo", value: todo },
    { name: "Progress", value: progress },
    { name: "Done", value: completed },
  ];

  const COLORS = ["#22c55e", "#eab308", "#ef4444"];
  const STATUS_COLORS = ["#64748b", "#3b82f6", "#22c55e"];

  return (
    <div className="space-y-6">

      {/* 🔥 Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card title="Total Tasks" value={total} />
        <Card title="Completed" value={completed} />
        <Card title="In Progress" value={progress} />
        <Card title="Completion %" value={completionRate + "%"} />
      </div>

      {/* 🔥 Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Priority Pie */}
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Priority Distribution
          </h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={priorityData} dataKey="value" outerRadius={90}>
                {priorityData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status Pie */}
        <div className="bg-white/5 p-6 rounded-xl border border-white/10">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Task Status Overview
          </h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={statusData} dataKey="value" outerRadius={90}>
                {statusData.map((_, index) => (
                  <Cell key={index} fill={STATUS_COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* 🔥 Bar Chart */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Tasks by Status
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={statusData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="value" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 Detailed Summary */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <h2 className="text-lg font-semibold mb-3 text-white">
          Summary
        </h2>

        <div className="text-sm text-gray-300 space-y-1">
          <p>📌 Total Tasks: {total}</p>
          <p>✅ Completed: {completed}</p>
          <p>⏳ In Progress: {progress}</p>
          <p>📝 Todo: {todo}</p>
          <p>📊 Completion Rate: {completionRate}%</p>
        </div>
      </div>

    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white/5 p-5 rounded-xl border border-white/10 hover:border-blue-500/40 transition">
      <h3 className="text-gray-400 text-sm">{title}</h3>
      <p className="text-2xl font-bold mt-2 text-white">{value}</p>
    </div>
  );
}