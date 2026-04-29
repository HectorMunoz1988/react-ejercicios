import { useState } from "react";

function Ejercicio5({ volver }) {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState("");

  const validar = () => {
    if (num1 === "" || num2 === "") {
      setResultado("Error: campos vacíos");
      return false;
    }
    return true;
  };

  const sumar = () => {
    if (!validar()) return;
    setResultado(Number(num1) + Number(num2));
  };

  const restar = () => {
    if (!validar()) return;
    setResultado(Number(num1) - Number(num2));
  };

  const multiplicar = () => {
    if (!validar()) return;
    setResultado(Number(num1) * Number(num2));
  };

  const dividir = () => {
    if (!validar()) return;

    if (Number(num2) === 0) {
      setResultado("Error: división por cero");
      return;
    }

    setResultado(Number(num1) / Number(num2));
  };

  return (
    <div>
      <h1>5. Calculadora Sencilla</h1>

      <button onClick={volver}>
        Index
      </button>

      <br /><br />

      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={sumar}>Sumar</button>
      <button onClick={restar}>Restar</button>
      <button onClick={multiplicar}>Multiplicar</button>
      <button onClick={dividir}>Dividir</button>

      <p>Resultado: {resultado}</p>
    </div>
  );
}

export default Ejercicio5;