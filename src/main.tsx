import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Aquí es donde Tailwind CSS inyecta sus estilos

// Usamos 'as HTMLElement' para decirle a TypeScript que estamos seguros de que este elemento existe
const rootElement = document.getElementById("root") as HTMLElement;

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
