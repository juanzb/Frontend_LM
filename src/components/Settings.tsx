export function Settings() {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-blue-500 uppercase tracking-widest text-xs">Configuración</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <span className="text-slate-300 font-medium">Modo Oscuro</span>
            <div className="w-12 h-6 bg-blue-600 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <span className="text-slate-300 font-medium">Notificaciones</span>
            <div className="w-12 h-6 bg-slate-700 rounded-full relative">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <span className="text-slate-300 font-medium">Idioma</span>
            <span className="text-blue-500 font-bold">ES</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-blue-500 uppercase tracking-widest text-xs">Información del Sistema</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Versión Firmware</span>
            <span className="text-slate-300">v2.4.1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Uptime</span>
            <span className="text-slate-300">14d 06h 22m</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">IP LogicMachine</span>
            <span className="text-slate-300 font-mono">192.168.1.50</span>
          </div>
        </div>
      </div>
    </div>
  );
}
