
import { useState } from "react";

function Ejercicio4({ volver }) {
  const [busqueda, setBusqueda] = useState("");

  const lista = [
    "Perro",
    "Gato",
    "Pez",
    "Caballo",
    "Vaca",
    "Oveja",
    "Gallina",
    "Raton",
    "Elefante"
  ];

  const listaFiltrada = lista.filter((item) =>
    item.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h1>4. Filtro de Busqueda en Tiempo Real</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br />

      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <ul>
        {listaFiltrada.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Ejercicio4;