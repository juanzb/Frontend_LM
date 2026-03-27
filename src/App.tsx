import { useKNX } from "./hooks/useKnx";

function App() {
  const { luzState, temp, toggleLuz, isReady } = useKNX();

  if (!isReady && window.location.hostname !== "localhost") {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-center justify-center items-center">
        <div className="text-blue-500 font-mono animate-pulse">
          CARGANDO BUS KNX...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 font-sans flex flex-col items-center">
      <div className="w-full max-w-md">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-black tracking-tighter text-white">
            COLMOTICA<span className="text-blue-500">.</span>
          </h1>
          <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/50 rounded-full text-[10px] font-bold text-blue-500">
            SISTEMA ACTIVO
          </div>
        </header>

        <div className="space-y-6">
          {/* Card Luz */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <span
                className={`text-6xl transition-all ${luzState ? "drop-shadow-[0_0_10px_#eab308]" : "opacity-20 grayscale"}`}
              >
                💡
              </span>
              <div className="text-right">
                <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">
                  Iluminación
                </p>
                <p
                  className={`font-black ${luzState ? "text-yellow-500" : "text-slate-600"}`}
                >
                  {luzState ? "ON" : "OFF"}
                </p>
              </div>
            </div>
            <button
              onClick={toggleLuz}
              className={`w-full py-5 rounded-2xl font-black text-xl transition-all active:scale-95 ${
                luzState
                  ? "bg-red-500 shadow-lg shadow-red-900/40"
                  : "bg-blue-600 shadow-lg shadow-blue-900/40"
              }`}
            >
              {luzState ? "APAGAR" : "ENCENDER"}
            </button>
          </div>

          {/* Card Temperatura */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <span className="text-cyan-500 font-bold text-xs tracking-widest uppercase">
                Clima
              </span>
              <span className="text-2xl">🌡️</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-8xl font-black text-white tracking-tighter">
                {temp.toFixed(1)}
              </span>
              <span className="text-3xl font-bold text-blue-500">°C</span>
            </div>
            <div className="mt-8 h-2 bg-slate-800 rounded-full">
              <div
                className="h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] transition-all duration-1000"
                style={{ width: `${Math.min((temp / 40) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
