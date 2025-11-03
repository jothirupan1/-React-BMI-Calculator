import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBmi = (e) => {
    e.preventDefault();

    if (!weight || !height) {
      alert("Please enter the weight and the height in the input ");
      return;
    }

    const hIM = height / 100; 
    const bmiValue = (weight / (hIM * hIM)).toFixed(2);
    setBmi(bmiValue);
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <div
        className="p-4 text-center rounded"
        style={{
          backgroundColor: "lightgrey",
          width: "400px",
        }}
      >
        <h3 style={{fontFamily:"fantasy"}}>BMI Calculator</h3>
        <input
          type="number"
          placeholder="KG"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="form-control mb-2"
        />
        <input
          type="number"
          placeholder="CM "
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="form-control mb-3"
        />
        <button className="btn btn-outline-primary" onClick={calculateBmi}>
          Calculate
        </button>
        {bmi && <p className="mt-3">Your BMI is: {bmi}</p>}
      </div>
    </div>
  );
}

export default App;
