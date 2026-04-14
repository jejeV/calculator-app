import { useState } from "react";

// constants
const OPS = ["÷", "×", "−", "+"];

const buttons = [
  ["C", "+/-", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

// format number
function fmt(val) {
  if (val === null || val === "" || isNaN(val)) return "0";

  const [int, dec] = parseFloat(parseFloat(val).toFixed(10))
    .toString()
    .split(".");

  const intFormatted = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return dec ? `${intFormatted}.${dec}` : intFormatted;
}

export default function App() {

// state
const [current, setCurrent] = useState("0");
const [prev, setPrev] = useState("");
const [op, setOp] = useState("");
const [expr, setExpr] = useState("");
const [justCalc, setJustCalc] = useState(false);

// function tambah
function add(a, b) {
  return parseFloat(a) + parseFloat(b);
}

// function kurang
function subtract(a, b) {
  return parseFloat(a) - parseFloat(b);
}

// function kali
function multiply(a, b) {
  return parseFloat(a) * parseFloat(b);
}

// function bagi
function divide(a, b) {
  if (parseFloat(b) === 0) return NaN;
  return parseFloat(a) / parseFloat(b);
}

// evaluate operator
function evaluate(a, b, operator) {

  switch (operator) {

    case "+":
      return add(a, b);

    case "−":
      return subtract(a, b);

    case "×":
      return multiply(a, b);

    case "÷":
      return divide(a, b);

    default:
      return b;

  }
}

// handle button input
function handleInput(v) {

  if (v === "C") {
    setCurrent("0");
    setPrev("");
    setOp("");
    setExpr("");
    setJustCalc(false);
    return;
  }

  if (v === "+/-") {
    setCurrent((parseFloat(current) * -1).toString());
    return;
  }

  if (v === "%") {
    setCurrent((parseFloat(current) / 100).toString());
    return;
  }

  if (OPS.includes(v)) {

    if (op && prev && !justCalc) {

      const r = evaluate(prev, current, op);

      setCurrent(r.toString());
      setPrev(r.toString());
      setExpr(`${fmt(r)} ${v}`);

    } else {

      setPrev(current);
      setExpr(`${fmt(parseFloat(current))} ${v}`);

    }

    setOp(v);
    setCurrent("0");
    setJustCalc(false);
    return;
  }

  if (v === "=") {

    if (!op || prev === "") return;

    const r = evaluate(prev, current, op);

    setExpr(`${fmt(parseFloat(prev))} ${op} ${fmt(parseFloat(current))}`);

    setCurrent(r.toString());
    setPrev("");
    setOp("");
    setJustCalc(true);

    return;
  }

  if (v === ".") {

    const base = justCalc ? "0" : current;

    if (!base.includes(".")) {
      setCurrent(base + ".");
    }

    setJustCalc(false);
    return;
  }

  const base = justCalc ? "0" : current;

  setCurrent(base === "0" ? v : base + v);
  setJustCalc(false);

}

// button style
function btnStyle(v) {

  if (OPS.includes(v) || v === "=")
    return "bg-orange-500 active:bg-orange-400 text-white";

  if (["C", "+/-", "%"].includes(v))
    return "bg-neutral-700 active:bg-neutral-600 text-neutral-300";

  return "bg-neutral-800 active:bg-neutral-700 text-white";

}

// render ui
return (

<div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">

  <div className="w-80 bg-neutral-900 rounded-[2.5rem] p-6 shadow-2xl">

    <div className="text-right px-2 mb-5">

      <p className="text-sm text-neutral-500 h-5 mb-1 font-light tracking-wide truncate">
        {expr}
      </p>

      <p className="text-5xl font-medium text-white tracking-tight leading-none">
        {isNaN(parseFloat(current))
          ? "Error"
          : fmt(parseFloat(current)) || current}
      </p>

    </div>

    <div className="grid grid-cols-4 gap-2.5">

      {buttons.flat().map((btn, i) => (

        <button
          key={i}
          onClick={() => handleInput(btn)}
          className={`
            h-16 rounded-2xl text-lg font-medium
            transition-transform active:scale-95 cursor-pointer
            ${btn === "0" ? "col-span-2 text-left pl-6" : ""}
            ${btnStyle(btn)}
          `}
        >
          {btn}
        </button>

      ))}

    </div>

  </div>

</div>

);
}