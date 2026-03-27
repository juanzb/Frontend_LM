import { useState, useEffect } from "react";

export const useKNX = () => {
  const [luzState, setLuzState] = useState(false);
  const [temp, setTemp] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const checkSystem = setInterval(() => {
      // Verificamos si los motores de la LM ya están en el window
      if (window.localbus && window.grp) {
        setIsReady(true);
        clearInterval(checkSystem);

        // Forzar lectura inicial al bus KNX
        window.grp.read("1/1/2"); // Estado de luz
        window.grp.read("2/1/1"); // Temperatura

        // Listeners de cambios en tiempo real
        if (window.objectStore) {
          window.objectStore.addListener("1/1/2", (obj: any) =>
            setLuzState(!!obj.value),
          );
          window.objectStore.addListener("2/1/1", (obj: any) =>
            setTemp(Number(obj.value)),
          );

          // Sincronización inmediata si el valor ya existe en caché
          const vLuz = window.objectStore.getValue("1/1/2");
          const vTemp = window.objectStore.getValue("2/1/1");
          if (vLuz !== undefined) setLuzState(!!vLuz);
          if (vTemp !== undefined) setTemp(Number(vTemp));
        }
      }
    }, 500);

    return () => clearInterval(checkSystem);
  }, []);

  const toggleLuz = () => {
    if (window.grp) {
      window.grp.write("1/1/1", !luzState, "bool");
    }
  };

  return { luzState, temp, toggleLuz, isReady };
};
