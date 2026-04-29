
import { useState, useEffect } from "react";

function Ejercicio1({ volver }) {
  const [color, setColor] = useState("white");

  useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);

  const cambiarColor = () => {
    const nuevoColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(nuevoColor);
  };

  return (
    <div>
      <h1>1. Cambiador de Color de Fondo</h1>

      <button onClick={volver}>Index</button>

      <br />

      <button onClick={cambiarColor}>
        Cambiar color
      </button>
    </div>
  );
}

export default Ejercicio1;