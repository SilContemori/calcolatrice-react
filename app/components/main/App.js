"use client";
import React, { useState } from "react";
import "./style.css";

function calcolaOperazione(operazione, primoOperando, secondoOperando) {
  let risultato = 0;
  if (operazione == "+") {
    risultato = primoOperando + secondoOperando;
  }
  if (operazione == "-") {
    risultato = primoOperando - secondoOperando;
  }
  if (operazione == "*") {
    risultato = primoOperando * secondoOperando;
  }
  if (operazione == "%") {
    risultato = primoOperando / secondoOperando;
  }

  return risultato;
}

function solveBaseCase(espressione) {
  let newList = [...espressione];
  let dim = espressione.length;
  while (dim != 1) {
    let primoOperando = Number(newList[0]);
    let operazione = newList[1];
    let secondoOperando = Number(newList[2]);

    let risultato = calcolaOperazione(
      operazione,
      primoOperando,
      secondoOperando
    );

    newList.splice(0, 2);
    dim = dim - 2;
    newList[0] = risultato.toString();
  }

  return newList[0];
}

const App = () => {
  const [currentOperand, setCurrentOperan] = useState("0");
  const [previousOperand, setPreviousOperand] = useState("");

  function insertNumber(numero) {
    if (currentOperand != 0 || currentOperand == "0.") {
      setCurrentOperan(currentOperand + numero);
    } else {
      setCurrentOperan(numero);
    }
  }

  function insertPoint(point) {
    if (currentOperand == "0") {
      setCurrentOperan("0.");
    } else {
      if (currentOperand.includes(".")) {
        setCurrentOperan(currentOperand);
      }
    }
  }

  function insertOperation(operation) {
    if (currentOperand == "0") {
      setCurrentOperan("0" + operation);
    } else {
      setCurrentOperan(currentOperand + operation);
    }
  }

  function insertAC() {
    setCurrentOperan("0");
    setPreviousOperand("");
  }

  function insertDelete() {
    if (currentOperand != 0 && previousOperand != 0) {
      return;
    }
    let current = currentOperand.split("");
    current.pop();
    let newElem = current.join("");
    if (newElem == "") {
      setCurrentOperan("0");
    } else {
      setCurrentOperan(newElem);
    }
  }

  //1+1%1*1-3%2 -> 1+((1%1)*1)-(3%2) dim=11
  //p=4 s=2 o=%. i=2
  //["1","+","4","%","2","*","4","-","3","%","2"] 11
  //p=2 s=4 o=* i=2
  //["1","+","2","*","4","-","3","%","2"]
  //p=0,5 s=3 o=- i=2
  //["1","+","0,5","-","3","%","2"]
  //p=3 s=2 o=% i=4
  //["1","+","0,5","-","3","%","2"]
  //i=4
  //["1","+","0,5","-","1,5"]

  //6 % 3 * 4 * 2 i=0 dim=7
  //2 * 4 * 2 i=0 dim=5
  //8 * 2 i=0 dim=3
  //16 i=0 dim=1

  //"1","%","1" -> ["1","+","1","*","1","-","3","%","2"]
  //                ["1","+","1","-","3","%","2"]
  //                ["1","+","1","-","6"] -> moltdiv=True
  //1-2+3-> (1-2)+3
  //1*1%1-> (1*1)%1
  //list-> ["1","-","2", "+","3"]. ["3","+","3"]
  //["3" "+" "3"] ["6"]
  function insertEqual() {
    setPreviousOperand(currentOperand);
    const espressione = currentOperand.match(/\d+|[+\-*%]/g);
    let output = 0;
    if (!(espressione.includes("%") || espressione.includes("*"))) {
      console.log("dentro caso base");
      output = solveBaseCase(espressione);
      setCurrentOperan(Number(output));
      return;
    }
    let newList = [...espressione];
    let dim = espressione.length;
    let i = 0;
    console.log("new List inizializzata: ", newList);
    while (i < dim - 1) {
      let primoOperando = newList[i];
      let operazione = newList[i + 1];
      let secondoOperando = newList[i + 2];

      console.log("Primo Operando: ", primoOperando);
      console.log("Operazione: ", operazione);
      console.log("Secondo Operando: ", secondoOperando);

      if (operazione == "*" || operazione == "%") {
        let risultato = calcolaOperazione(
          operazione,
          primoOperando,
          secondoOperando
        );
        console.log("risultato: ", risultato);
        newList.splice(i, 2);
        console.log("eliminazione elementi: ", newList);
        dim = dim - 2;
        console.log("dimensione: ", dim);
        console.log("indice: ", i);
        newList[i] = risultato.toString();
        console.log("new list aggiornata: ", newList);
      } else {
        i = i + 2;
      }
    }

    console.log("new list fuori while: ", newList);

    if (dim == 1) {
      setCurrentOperan(Number(newList[0]));
    } else {
      output = solveBaseCase(newList);
      setCurrentOperan(Number(output));
    }
  }

  return (
    <div>
      <div className="calculator-grid">
        <div className="output">
          <div className="previous-operand">{previousOperand}</div>
          <div className="current-operand">{currentOperand}</div>
        </div>
        <button className="span-two" onClick={() => insertAC()}>
          AC
        </button>
        <button onClick={() => insertDelete()}>DEL</button>
        <button onClick={() => insertOperation("%")}>%</button>
        <button onClick={() => insertNumber("1")}>1</button>
        <button onClick={() => insertNumber("2")}>2</button>
        <button onClick={() => insertNumber("3")}>3</button>
        <button onClick={() => insertOperation("*")}>*</button>
        <button onClick={() => insertNumber("4")}>4</button>
        <button onClick={() => insertNumber("5")}>5</button>
        <button onClick={() => insertNumber("6")}>6</button>
        <button onClick={() => insertOperation("+")}>+</button>
        <button onClick={() => insertNumber("7")}>7</button>
        <button onClick={() => insertNumber("8")}>8</button>
        <button onClick={() => insertNumber("9")}>9</button>
        <button onClick={() => insertOperation("-")}>-</button>
        <button onClick={() => insertPoint(".")}>.</button>
        <button onClick={() => insertNumber("0")}>0</button>
        <button className="span-two" onClick={() => insertEqual()}>
          =
        </button>
      </div>
    </div>
  );
};

export default App;
