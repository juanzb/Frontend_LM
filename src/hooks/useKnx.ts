import { useState, useEffect } from "react";

export const useKNX = () => {
  const [luzEncendida, setLuzEncendida] = useState<boolean>(false);
  const [temp, setTemp] = useState<number>(24.5); // Valor inicial para desarrollo

  useEffect(() => {
    // Solo se ejecuta si los objetos de la LM existen (en el navegador de la LM)
    if (window.objectStore) {
      // 1. Escuchar estado real de la luz (1/2/1)
      window.objectStore.addListener("1/2/1", (obj) => {
        setLuzEncendida(!!obj.value);
      });

      // 2. Escuchar temperatura (2/1/1)
      window.objectStore.addListener("2/1/1", (obj) => {
        setTemp(Number(obj.value));
      });

      // 3. Cargar valores actuales al abrir la app
      const initialLuz = window.objectStore.getValue("1/2/1");
      const initialTemp = window.objectStore.getValue("2/1/1");
      if (initialLuz !== undefined) setLuzEncendida(!!initialLuz);
      if (initialTemp !== undefined) setTemp(Number(initialTemp) || 24.5);
    }
  }, []);

  const enviarComandoLuz = () => {
    if (window.grp) {
      // Si estamos en la LM, enviamos al bus
      window.grp.write("1/1/1", !luzEncendida, "bool");
    } else {
      // Si estamos en PC, simulamos el cambio visual
      setLuzEncendida(!luzEncendida);
      console.log("PC Mode: Enviando comando a 1/1/1");
    }
  };

  return { luzEncendida, temp, enviarComandoLuz };
};
