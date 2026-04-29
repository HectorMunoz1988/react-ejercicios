
import { useState } from "react";

function Ejercicio2({ volver }) {
  const [clics, setClics] = useState(0);

  return (
    <div>
      <h1>2. Contador de clics</h1>

      <button onClick={volver}>
        Index
      </button>

      <p>Clics: {clics}</p>

      <button onClick={() => setClics(clics + 1)}>
        Contar clics
      </button>
    </div>
  );
}

export default Ejercicio2;