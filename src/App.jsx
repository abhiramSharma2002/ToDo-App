import { useState } from "react";
import { motion } from "framer-motion";
import { Toaster } from "react-hot-toast";

import Analytics from "./pages/Analytics";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import TaskForm from "./components/task/TaskForm";
import TaskList from "./components/task/TaskList";
import TaskFilters from "./components/task/TaskFilters";
import { TaskProvider } from "./context/TaskContext";

function App() {
  const [page, setPage] = useState("tasks");

  return (
    <TaskProvider>

      {/* 🔔 Toast System */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />

      <div className="flex h-screen text-white bg-[#0a0a0a] relative overflow-hidden">

        {/* 🔥 Animated Gradient Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute w-[600px] h-[600px] bg-blue-500/20 blur-[120px] top-[-100px] left-[-100px] animate-pulse"></div>
          <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[120px] bottom-[-100px] right-[-100px] animate-pulse"></div>
          <div className="absolute w-[400px] h-[400px] bg-red-500/20 blur-[100px] top-1/2 left-1/2"></div>
        </div>

        {/* Sidebar */}
        <div className="w-64 border-r border-white/10 backdrop-blur-xl bg-white/5">
          <Sidebar setPage={setPage} />
        </div>

        {/* Right Side */}
        <div className="flex flex-col flex-1">

          <Navbar />

          <div className="flex-1 p-6 overflow-y-auto">

            <motion.div
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="max-w-6xl mx-auto space-y-6"
            >
              {page === "tasks" && (
                <>
                  <TaskForm />
                  <TaskFilters />
                  <TaskList />
                </>
              )}

              {page === "analytics" && <Analytics />}
            </motion.div>

          </div>
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;