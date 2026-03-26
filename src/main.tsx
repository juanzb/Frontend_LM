import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Mock de LogicMachine para desarrollo
if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
  console.log("🛠️ Mock de LogicMachine activado para desarrollo");

  // Simular grp.write
  window.grp = {
    write: (addr, val) => console.log(`[LM MOCK] Escritura en ${addr}: ${val}`),
    read: (addr) => console.log(`[LM MOCK] Lectura en ${addr}`),
  };

  // Simular objectStore
  window.objectStore = {
    addListener: (addr, cb) => {
      console.log(`[LM MOCK] Escuchando cambios en ${addr}`);
      // Simular un cambio de temperatura aleatorio cada 10s para ver la UI moverse
      if (addr === "2/1/1") {
        setInterval(() => {
          cb({ address: addr, value: 20 + Math.random() * 5 });
        }, 10000);
      }
    },
    getValue: (addr) => (addr === "2/1/1" ? 22.5 : false),
    getValues: () => [],
  };
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
