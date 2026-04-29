import { useState, useEffect } from "react";

function Ejercicio9({ volver }) {
  const [texto, setTexto] = useState("");
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    const guardadas = localStorage.getItem("tareas");
    if (guardadas) {
      setTareas(JSON.parse(guardadas));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const agregar = () => {
    if (texto.trim() === "") return;

    const nuevaTarea = {
      texto: texto,
      completada: false
    };

    setTareas([...tareas, nuevaTarea]);
    setTexto("");
  };

  const toggleCompletada = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    setTareas(nuevasTareas);
  };

  const limpiarCompletadas = () => {
    const filtradas = tareas.filter((t) => !t.completada);
    setTareas(filtradas);
  };

  return (
    <div>
      <h1>9. Lista de Tareas</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br/>

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            agregar();
          }
        }}
      />

      <button onClick={agregar}>
        Agregar
      </button>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => toggleCompletada(index)}
            />
            {tarea.texto}
          </li>
        ))}
      </ul>

      <button onClick={limpiarCompletadas}>
        Limpiar completadas
      </button>
    </div>
  );
}

export default Ejercicio9;