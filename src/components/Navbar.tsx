interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
}

export function Navbar({ currentView, setView }: NavbarProps) {
  return (
    <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-2 rounded-3xl shadow-2xl z-50 flex items-center gap-1">
      <button
        onClick={() => setView("home")}
        className={`px-6 py-3 rounded-2xl transition-all flex items-center gap-2 ${
          currentView === "home"
            ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
            : "text-slate-500 hover:text-slate-300"
        }`}
      >
        <span className="text-xl">🏠</span>
        <span className={`text-xs font-bold ${currentView === "home" ? "block" : "hidden md:block"}`}>Inicio</span>
      </button>

      <button
        onClick={() => setView("settings")}
        className={`px-6 py-3 rounded-2xl transition-all flex items-center gap-2 ${
          currentView === "settings"
            ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
            : "text-slate-500 hover:text-slate-300"
        }`}
      >
        <span className="text-xl">⚙️</span>
        <span className={`text-xs font-bold ${currentView === "settings" ? "block" : "hidden md:block"}`}>Ajustes</span>
      </button>
    </nav>
  );
}
