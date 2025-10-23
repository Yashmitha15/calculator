import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const buttonStyle = {
    backgroundColor: "#f0a500", // Digit button color
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    margin: "5px",
    fontSize: "16px",
    borderRadius: "5px",
    cursor: "pointer"
  };

  const operatorStyle = {
    ...buttonStyle,
    backgroundColor: "#ff6f61" // Operator button color
  };

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>Simple Calculator</h2>
      <input
        type="text"
        value={input}
        readOnly
        style={{
          width: "150px",
          textAlign: "right",
          backgroundColor: "#f0bf0eff",
          border: "2px solid #4682b4",
          color: "#333",
          padding: "5px",
          fontSize: "16px",
          borderRadius: "5px"
        }}
      />
      <div>
        <button style={buttonStyle} onClick={() => handleClick("1")}>1</button>
        <button style={buttonStyle} onClick={() => handleClick("2")}>2</button>
        <button style={buttonStyle} onClick={() => handleClick("3")}>3</button>
        <button style={operatorStyle} onClick={() => handleClick("+")}>+</button>
      </div>
      <div>
        <button style={buttonStyle} onClick={() => handleClick("4")}>4</button>
        <button style={buttonStyle} onClick={() => handleClick("5")}>5</button>
        <button style={buttonStyle} onClick={() => handleClick("6")}>6</button>
        <button style={operatorStyle} onClick={() => handleClick("-")}>-</button>
      </div>
      <div>
        <button style={buttonStyle} onClick={() => handleClick("7")}>7</button>
        <button style={buttonStyle} onClick={() => handleClick("8")}>8</button>
        <button style={buttonStyle} onClick={() => handleClick("9")}>9</button>
        <button style={operatorStyle} onClick={() => handleClick("*")}>*</button>
      </div>
      <div>
        <button style={operatorStyle} onClick={handleClear}>C</button>
        <button style={buttonStyle} onClick={() => handleClick("0")}>0</button>
        <button style={operatorStyle} onClick={handleEqual}>=</button>
        <button style={operatorStyle} onClick={() => handleClick("/")}>/</button>
      </div>
    </div>
  );
}

export default App;
