
import { useState } from "react";

import Ejercicio1 from "./components/Ejercicio1";
import Ejercicio2 from "./components/Ejercicio2";
import Ejercicio3 from "./components/Ejercicio3";
import Ejercicio4 from "./components/Ejercicio4";
import Ejercicio5 from "./components/Ejercicio5";
import Ejercicio6 from "./components/Ejercicio6";
import Ejercicio7 from "./components/Ejercicio7";
import Ejercicio8 from "./components/Ejercicio8";
import Ejercicio9 from "./components/Ejercicio9";

function App() {
  const [pagina, setPagina] = useState("home");

  return (
    <div>
      {pagina === "home" && (
        <div>
          <h1>Ejercicios React</h1>

          <ul>
            <li><button onClick={() => setPagina("ej1")}>Ejercicio 1</button></li>
            <li><button onClick={() => setPagina("ej2")}>Ejercicio 2</button></li>
            <li><button onClick={() => setPagina("ej3")}>Ejercicio 3</button></li>
            <li><button onClick={() => setPagina("ej4")}>Ejercicio 4</button></li>
            <li><button onClick={() => setPagina("ej5")}>Ejercicio 5</button></li>
            <li><button onClick={() => setPagina("ej6")}>Ejercicio 6</button></li>
            <li><button onClick={() => setPagina("ej7")}>Ejercicio 7</button></li>
            <li><button onClick={() => setPagina("ej8")}>Ejercicio 8</button></li>
            <li><button onClick={() => setPagina("ej9")}>Ejercicio 9</button></li>
          </ul>
        </div>
      )}

      {pagina === "ej1" && (
        <Ejercicio1 volver={() => setPagina("home")} />
      )}

      {pagina === "ej2" && (
        <Ejercicio2 volver={() => setPagina("home")} />
      )}

      {pagina === "ej3" && (
        <Ejercicio3 volver={() => setPagina("home")} />
      )}

      {pagina === "ej4" && (
        <Ejercicio4 volver={() => setPagina("home")} />
      )}

      {pagina === "ej5" && (
        <Ejercicio5 volver={() => setPagina("home")} />
      )}

      {pagina === "ej6" && (
        <Ejercicio6 volver={() => setPagina("home")} />
      )}

      {pagina === "ej7" && (
        <Ejercicio7 volver={() => setPagina("home")} />
      )}

      {pagina === "ej8" && (
        <Ejercicio8 volver={() => setPagina("home")} />
      )}

      {pagina === "ej9" && (
        <Ejercicio9 volver={() => setPagina("home")} />
      )}
    </div>
  );
}

export default App;