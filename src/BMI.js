import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!height || !weight) {
      setError("Please enter your height and weight.");
      return;
    }

    if (height <= 0 || weight <= 0) {
      setError("Please enter valid values.");
      return;
    }

    setError("");

    navigate(`/result?height=${height}&weight=${weight}`);
  };

  return (
    <div className="page">
      <div className="bmi-card">

        <div className="icon">⚡</div>

        <h1>Body Mass Index</h1>

        <p className="subtitle">
          Check your BMI and understand your health status
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Height</label>

            <div className="input-box">
              <input
                type="number"
                placeholder="Enter height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
              <span>cm</span>
            </div>
          </div>

          <div className="input-group">
            <label>Weight</label>

            <div className="input-box">
              <input
                type="number"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
              <span>kg</span>
            </div>
          </div>

          {error && <p className="error">{error}</p>}

          <button className="calculate-btn" type="submit">
            Calculate My BMI →
          </button>

        </form>

        <div className="info">
          <span>💡</span>
          <p>BMI is a simple indicator of your body weight status.</p>
        </div>

      </div>
    </div>
  );
}

export default BMI;