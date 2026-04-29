
import { useState } from "react";

function Ejercicio3({ volver }) {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);

  const agregar = () => {
    if (texto.trim() === "") return;

    setLista([...lista, texto]);
    setTexto("");
  };

  const eliminar = (index) => {
    const nuevaLista = lista.filter((_, i) => i !== index); // _ = elemento del array en cada iteracion, al no usarse se pone "_" por convencion
    setLista(nuevaLista);
  };

  return (
    <div>
      <h1>3. Lista Dinamica</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br />

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={agregar}>
        Agregar
      </button>

      <ul>
        {lista.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button onClick={() => eliminar(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Ejercicio3;