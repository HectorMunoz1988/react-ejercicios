import { useState, useRef } from "react";

function Ejercicio6({ volver }) {
  const [segundos, setSegundos] = useState(0);
  const intervalo = useRef(null);

  const iniciar = () => {
    if (intervalo.current !== null) return;

    intervalo.current = setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);
  };

  const pausar = () => {
    clearInterval(intervalo.current);
    intervalo.current = null;
  };

  const reiniciar = () => {
    clearInterval(intervalo.current);
    intervalo.current = null;
    setSegundos(0);
  };

  const formatearTiempo = () => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const seg = segundos % 60;

    return (
      String(horas).padStart(2, "0") +
      ":" +
      String(minutos).padStart(2, "0") +
      ":" +
      String(seg).padStart(2, "0")
    );
  };

  return (
    <div>
      <h1>6. Temporizador</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br />

      <p>{formatearTiempo()}</p>

      <button onClick={iniciar}>Iniciar</button>
      <button onClick={pausar}>Pausar</button>
      <button onClick={reiniciar}>Reiniciar</button>
    </div>
  );
}

export default Ejercicio6;