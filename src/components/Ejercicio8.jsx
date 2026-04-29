import { useState } from "react";

function Ejercicio8({ volver }) {
  const [texto, setTexto] = useState("");

  const contarPalabras = () => {
    if (texto.trim() === "") return 0;
    return texto.trim().split(/\s+/).length;  // \s = cualquier espacio " ", tab \t, salto de línea \n. + = uno o más espacios seguidos
  };

  const contarCaracteres = () => {
    return texto.replace(/\s/g, "").length;   // g = global = todas las coincidencias, no solo la primera
  };

  return (
    <div>
      <h1>8. Contador de Palabras y Caracteres</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br />

      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <p>Caracteres: {contarCaracteres()}</p>
      <p>Palabras: {contarPalabras()}</p>
    </div>
  );
}

export default Ejercicio8;