import { useState } from "react";

function Ejercicio7({ volver }) {
  const [longitud, setLongitud] = useState("");
  const [resultado, setResultado] = useState("");

  const generar = () => {
    if (longitud === "" || Number(longitud) < 4) {
      setResultado("Error: la longitud debe ser mayor o igual a 4");
      return;
    }

    const caracteres =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";

    let password = "";

    for (let i = 0; i < longitud; i++) {
      const randomIndex = Math.floor(Math.random() * caracteres.length);
      password += caracteres[randomIndex];
    }

    setResultado(password);
  };

  return (
    <div>
      <h1>7. Generador de Contraseñas</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br/>

      <p>
        Introduce un numero para especificar la longitud de la contraseña:
      </p>

      <input
        type="number"
        value={longitud}
        onChange={(e) => setLongitud(e.target.value)}
      />

      <button onClick={generar}>
        Generar contraseña
      </button>

      <p>{resultado}</p>
    </div>
  );
}

export default Ejercicio7;