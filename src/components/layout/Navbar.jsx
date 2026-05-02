export default function Navbar() {
  return (
    <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 backdrop-blur-xl bg-white/5">
      <h1 className="text-lg font-semibold tracking-wide">
        TaskFlow
      </h1>

      <div className="text-sm text-gray-400">
        Productivity Dashboard
      </div>
    </div>
  );
}