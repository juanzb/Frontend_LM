import React from "react";
import { useKNX } from "./hooks/useKnx";

const App: React.FC = () => {
  const { luzEncendida, temp, enviarComandoLuz } = useKNX();
  const isLM = !!window.grp;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-12 font-sans">
      {/* Header e Indicador de Conexión */}
      <div className="max-w-md mx-auto mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tighter text-blue-500">
          COLMOTICA
        </h1>
        <span
          className={`text-[10px] font-bold px-2 py-1 rounded-md border ${isLM ? "border-green-500 text-green-500" : "border-orange-500 text-orange-500"}`}
        >
          {isLM ? "LM5 ONLINE" : "LOCAL DEV"}
        </span>
      </div>

      <div className="max-w-md mx-auto space-y-6">
        {/* Card de Iluminación */}
        <div className="bg-slate-900 rounded-[2rem] p-8 border border-slate-800 shadow-2xl">
          <div className="flex justify-between items-start mb-8">
            <div
              className={`text-5xl transition-all duration-500 ${luzEncendida ? "drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]" : "opacity-20 grayscale"}`}
            >
              💡
            </div>
            <div className="text-right">
              <p className="text-slate-500 text-xs font-mono">ADDR: 1/1/1</p>
              <p
                className={`text-xs font-black uppercase ${luzEncendida ? "text-yellow-500" : "text-slate-600"}`}
              >
                {luzEncendida ? "Encendido" : "Apagado"}
              </p>
            </div>
          </div>

          <button
            onClick={enviarComandoLuz}
            className={`w-full py-5 rounded-2xl font-bold text-xl transition-all active:scale-95 ${
              luzEncendida
                ? "bg-red-500 hover:bg-red-600 shadow-lg shadow-red-900/40"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-900/40"
            }`}
          >
            {luzEncendida ? "APAGAR" : "ENCENDER"}
          </button>
        </div>

        {/* Card de Temperatura */}
        <div className="bg-slate-900 rounded-[2rem] p-8 border border-slate-800 shadow-2xl overflow-hidden relative">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Temperatura
            </span>
            <span className="text-cyan-500 text-xs font-mono animate-pulse text-2xl">
              🌡️
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-7xl font-black tracking-tighter text-white tabular-nums">
              {temp.toFixed(1)}
            </span>
            <span className="text-2xl font-bold text-cyan-600">°C</span>
          </div>

          {/* Barra de Progreso Dinámica */}
          <div className="mt-8 h-1.5 w-full bg-slate-800 rounded-full">
            <div
              className="h-full bg-cyan-500 transition-all duration-1000 shadow-[0_0_15px_#06b6d4]"
              style={{ width: `${(temp / 45) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
