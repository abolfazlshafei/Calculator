import React, { useState } from "react";
import AC from "./assets/eraser-add.png";

function App() {
  const [expression, setExpression] = useState([]);
  const [display, setDisplay] = useState("0");
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleClick = (value) => {
    const newExp = [...expression, value];
    setExpression(newExp);
    setDisplay(newExp.join(""));
  };

  const handleClear = () => {
    setExpression([]);
    setDisplay("0");
  };

  const handleToggleSign = () => {
    if (expression.length === 0) return;
    const last = expression[expression.length - 1];
    if (!isNaN(last)) {
      const toggled = (-parseFloat(last)).toString();
      const newExp = [...expression.slice(0, -1), toggled];
      setExpression(newExp);
      setDisplay(newExp.join(""));
    }
  };

  const handleResult = () => {
    try {
      const result = expression
        .join("")
        .replace(/x/g, "*")
        .replace(/÷/g, "/");
      const evalResult = eval(result);
      setDisplay(evalResult.toString());
      setExpression([evalResult.toString()]);
    } catch {
      setDisplay("Error");
      setExpression([]);
    }
  };

  const themeClass = darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900";

  return (
    <div className={`min-h-screen flex items-center justify-center ${themeClass} transition-all duration-300`}>
      <div className="w-[22rem] rounded-xl shadow-xl p-6 bg-white/30 dark:bg-white/10 backdrop-blur-md border border-white/40 dark:border-white/20 transition-all duration-300">
        {/* Toggle Theme */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">ماشین حساب</h2>
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-full bg-gray-300 dark:bg-gray-600 text-sm"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Display */}
        <div className="text-right mb-4">
          <div className="text-3xl font-bold">{display}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{expression.join(" ")}</div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          <button className="btn" onClick={handleToggleSign}>+/-</button>
          <button className="btn" onClick={() => handleClick("÷")}>÷</button>
          <button className="btn" onClick={() => handleClick("%")}>%</button>
          <button className="btn" onClick={handleClear}>
            <img src={AC} alt="AC" className="h-5 mx-auto" />
          </button>

          {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
            <button key={num} className="btn" onClick={() => handleClick(num.toString())}>
              {num}
            </button>
          ))}

          <button className="btn col-span-2" onClick={() => handleClick("0")}>0</button>
          <button className="btn" onClick={() => handleClick(".")}>.</button>
          <button className="btn" onClick={() => handleClick("x")}>x</button>
          <button className="btn" onClick={() => handleClick("-")}>-</button>
          <button className="btn" onClick={() => handleClick("+")}>+</button>
          <button className="btn col-span-4 bg-blue-500 text-white hover:bg-blue-600" onClick={handleResult}>=</button>
        </div>
      </div>
    </div>
  );
}

export default App;