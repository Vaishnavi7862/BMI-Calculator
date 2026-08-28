## Ex06 BMI Calculator
## Date:28.08.2026
## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS
# STEP 1: Initialize React Project
Create a new React app using create-react-app.
Install React Router using:
npm install react-router-dom
# STEP 2: Set Up Routing
Create routing structure with react-router-dom:

Home route (/) – Intro or Navigation
BMI Calculator route (/bmi)
Result route (/result)
# STEP 3: Design the BMI Form Page
Create a form to accept Height (in cm or m) and Weight (in kg).
On form submit, navigate to the result page with entered values via URL query params or context/state.
# STEP 4: Handle Input Validation
Check if height and weight are valid numbers.
Optionally, show error messages for invalid inputs.
# STEP 5: Perform BMI Calculation
In the result component:
Extract height and weight from the route (URL or passed state).
Apply the BMI formula:
image​

Convert height from cm to m if needed.
# STEP 6: Display Result
Show calculated BMI.
Show category based on BMI range:
Underweight, Normal, Overweight, Obese, etc.
# STEP 7: Navigation Options
Provide a button to go back to the BMI form to calculate again.
# STEP 8: Enhancements
Add styling using CSS or Tailwind.
## PROGRAM
app.js
```
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./Home";
import BMI from "./BMI";
import Result from "./Result";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```
app.css
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  min-height: 100vh;
}

/* HOME */

.home-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
}

.home-card {
  width: 100%;
  max-width: 850px;
  padding: 50px;
  text-align: center;
  background: white;
  border-radius: 30px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.home-icon {
  width: 80px;
  height: 80px;
  margin: auto;
  margin-bottom: 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 50%;
  font-size: 40px;

  background: linear-gradient(135deg, #667eea, #f093fb);
}

.welcome {
  color: #764ba2;
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 10px;
}

.home-card h1 {
  font-size: 50px;
  margin-bottom: 20px;
  color: #222;
}

.home-card h1 span {
  color: #764ba2;
}

.home-description {
  color: #666;
  font-size: 17px;
  line-height: 1.6;
  margin-bottom: 30px;
}

/* BUTTON */

.start-btn {
  padding: 15px 30px;
  border: none;
  border-radius: 30px;

  background: linear-gradient(90deg, #667eea, #764ba2);
  color: white;

  font-size: 16px;
  font-weight: bold;

  cursor: pointer;
  transition: 0.3s;
}

.start-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(118, 75, 162, 0.4);
}

/* FEATURES */

.features {
  display: flex;
  gap: 20px;
  margin-top: 40px;
}

.feature {
  flex: 1;
  padding: 25px 15px;
  background: #f7f5ff;
  border-radius: 20px;
  transition: 0.3s;
}

.feature:hover {
  transform: translateY(-5px);
}

.feature-icon {
  width: 55px;
  height: 55px;

  margin: auto;
  margin-bottom: 12px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 15px;
  font-size: 25px;
}

.purple {
  background: #e8e3ff;
}

.pink {
  background: #ffe3f0;
}

.blue {
  background: #dff3ff;
}

.feature h3 {
  margin-bottom: 5px;
}

.feature p {
  color: #777;
  font-size: 13px;
}

.footer-text {
  margin-top: 30px;
  color: #777;
}


/* BMI PAGE */

.page {
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 30px;

  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
}

.bmi-card {
  width: 100%;
  max-width: 520px;

  padding: 45px;

  background: white;
  border-radius: 30px;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.icon {
  width: 65px;
  height: 65px;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-bottom: 20px;

  border-radius: 18px;

  background: linear-gradient(135deg, #667eea, #f093fb);

  font-size: 30px;
}

.bmi-card h1 {
  font-size: 34px;
  margin-bottom: 8px;
  color: #764ba2;
}

.subtitle {
  color: #777;
  margin-bottom: 30px;
}


/* INPUT */

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 8px;

  font-weight: bold;
  color: #333;
}

.input-box {
  display: flex;
  align-items: center;

  border: 2px solid #eee;
  border-radius: 15px;

  padding: 0 15px;

  background: #fafaff;
}

.input-box:focus-within {
  border-color: #764ba2;
}

.input-box input {
  width: 100%;
  padding: 15px 5px;

  border: none;
  outline: none;

  background: transparent;

  font-size: 16px;
}

.input-box span {
  color: #764ba2;
  font-weight: bold;
}


/* ERROR */

.error {
  padding: 12px;
  margin-bottom: 15px;

  border-radius: 10px;

  background: #ffe5e5;
  color: #d63031;

  font-size: 13px;
}


/* CALCULATE BUTTON */

.calculate-btn {
  width: 100%;
  padding: 16px;

  border: none;
  border-radius: 15px;

  background: linear-gradient(90deg, #667eea, #764ba2);

  color: white;

  font-size: 16px;
  font-weight: bold;

  cursor: pointer;

  transition: 0.3s;
}

.calculate-btn:hover {
  transform: translateY(-3px);
}


/* INFO */

.info {
  display: flex;
  align-items: center;
  gap: 12px;

  margin-top: 25px;
  padding: 15px;

  border-radius: 15px;

  background: #f5f1ff;
}

.info span {
  font-size: 24px;
}

.info p {
  color: #777;
  font-size: 12px;
}


/* RESULT PAGE */

.result-page {
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 30px;

  background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
}

.result-card {
  width: 100%;
  max-width: 600px;

  padding: 45px;

  text-align: center;

  background: white;
  border-radius: 30px;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.result-icon {
  width: 80px;
  height: 80px;

  margin: auto;
  margin-bottom: 15px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 50%;

  background: linear-gradient(135deg, #667eea, #f093fb);

  font-size: 40px;
}

.result-small-title {
  color: #764ba2;
  font-weight: bold;
  letter-spacing: 3px;
}

.bmi-number {
  margin: 10px 0;

  font-size: 70px;
  font-weight: bold;

  color: #764ba2;
}

.category {
  display: inline-block;

  padding: 10px 25px;

  border-radius: 30px;

  background: #eee7ff;
  color: #764ba2;

  font-weight: bold;
  font-size: 17px;
}

.message {
  margin: 20px auto;

  max-width: 450px;

  color: #666;
  line-height: 1.6;
}


/* RESULT DETAILS */

.details {
  display: flex;
  gap: 15px;

  margin: 25px 0;
}

.detail-box {
  flex: 1;

  display: flex;
  align-items: center;
  gap: 12px;

  padding: 18px;

  text-align: left;

  border-radius: 18px;

  background: #f8f7ff;
}

.detail-box > span {
  font-size: 27px;
}

.detail-box small {
  display: block;
  color: #888;
  margin-bottom: 3px;
}

.detail-box strong {
  color: #333;
}


/* BMI SCALE */

.bmi-scale {
  margin: 25px 0;
}

.scale-labels {
  display: flex;
  justify-content: space-between;

  margin-bottom: 8px;

  font-size: 10px;
  color: #777;
}

.scale {
  display: flex;

  height: 13px;

  overflow: hidden;

  border-radius: 20px;
}

.scale-under {
  flex: 1;
  background: #5dade2;
}

.scale-normal {
  flex: 1.5;
  background: #58d68d;
}

.scale-over {
  flex: 1;
  background: #f5b041;
}

.scale-obese {
  flex: 1;
  background: #ec7063;
}


/* RESULT BUTTON */

.again-btn {
  width: 100%;

  padding: 15px;

  border: none;
  border-radius: 15px;

  background: linear-gradient(90deg, #667eea, #764ba2);

  color: white;

  font-size: 15px;
  font-weight: bold;

  cursor: pointer;
}

.home-btn {
  width: 100%;

  margin-top: 12px;
  padding: 14px;

  border: 2px solid #764ba2;
  border-radius: 15px;

  background: white;

  color: #764ba2;

  font-size: 15px;
  font-weight: bold;

  cursor: pointer;
}

.home-btn:hover {
  background: #764ba2;
  color: white;
}


/* RESPONSIVE */

@media (max-width: 700px) {

  .home-card {
    padding: 35px 20px;
  }

  .home-card h1 {
    font-size: 38px;
  }

  .features {
    flex-direction: column;
  }

  .bmi-card,
  .result-card {
    padding: 30px 20px;
  }

  .details {
    flex-direction: column;
  }

  .bmi-number {
    font-size: 55px;
  }
}
```
bmi.js
```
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
```
home.js
```
import React from "react";

function Home() {
  return (
    <div>
      <h1>BMI Calculator</h1>
      <p>Calculate your Body Mass Index easily.</p>
    </div>
  );
}

export default Home;
```
result.js
```
import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

function Result() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const height = parseFloat(searchParams.get("height"));
  const weight = parseFloat(searchParams.get("weight"));

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let category;
  let message;
  let emoji;

  if (bmi < 18.5) {
    category = "Underweight";
    message = "You may need to focus on a balanced and nutritious diet.";
    emoji = "🍎";
  } else if (bmi < 25) {
    category = "Normal Weight";
    message = "Great! Your BMI is within the healthy range. Keep it up!";
    emoji = "💪";
  } else if (bmi < 30) {
    category = "Overweight";
    message = "A balanced diet and regular exercise can help you stay healthy.";
    emoji = "🏃";
  } else {
    category = "Obese";
    message = "Consider healthy lifestyle changes and regular physical activity.";
    emoji = "❤️";
  }

  return (
    <div className="result-page">

      <div className="result-card">

        <div className="result-icon">
          {emoji}
        </div>

        <p className="result-small-title">
          YOUR BMI RESULT
        </p>

        <h1 className="bmi-number">
          {bmi.toFixed(1)}
        </h1>

        <div className="category">
          {category}
        </div>

        <p className="message">
          {message}
        </p>

        <div className="details">

          <div className="detail-box">
            <span>📏</span>
            <div>
              <small>Height</small>
              <strong>{height} cm</strong>
            </div>
          </div>

          <div className="detail-box">
            <span>⚖️</span>
            <div>
              <small>Weight</small>
              <strong>{weight} kg</strong>
            </div>
          </div>

        </div>

        <div className="bmi-scale">

          <div className="scale-labels">
            <span>Underweight</span>
            <span>Normal</span>
            <span>Overweight</span>
            <span>Obese</span>
          </div>

          <div className="scale">
            <div className="scale-under"></div>
            <div className="scale-normal"></div>
            <div className="scale-over"></div>
            <div className="scale-obese"></div>
          </div>

        </div>

        <button
          className="again-btn"
          onClick={() => navigate("/bmi")}
        >
          ← Calculate Again
        </button>

        <button
          className="home-btn"
          onClick={() => navigate("/")}
        >
          🏠 Back to Home
        </button>

      </div>

    </div>
  );
}

export default Result;
```

## OUTPUT
![alt text](<Screenshot (176).png>)
![alt text](<Screenshot (177).png>)
## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.

