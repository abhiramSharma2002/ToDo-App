export default function Sidebar({ setPage }) {
  return (
    <div className="h-full p-5 space-y-6">
      <h2 className="text-xl font-bold">🚀 TaskFlow</h2>

      <div className="space-y-3">
        <button
          onClick={() => setPage("tasks")}
          className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition"
        >
          📋 Tasks
        </button>

        <button
          onClick={() => setPage("analytics")}
          className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 transition"
        >
          📊 Analytics
        </button>
      </div>
    </div>
  );
}