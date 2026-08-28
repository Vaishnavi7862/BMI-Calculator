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
/* =========================================
   GLOBAL
========================================= */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
}

body {
  font-family: "Poppins", "Segoe UI", Arial, sans-serif;
  background: #6c5ce7;
}


/* =========================================
   COMMON ANIMATIONS
========================================= */

@keyframes gradientMove {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

@keyframes cardAppear {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.95);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes float {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-25px);
  }

  100% {
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.08);
  }

  100% {
    transform: scale(1);
  }
}


/* =========================================
   HOME PAGE
========================================= */

.home-page {
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 30px;

  position: relative;
  overflow: hidden;

  background: linear-gradient(
    135deg,
    #6c5ce7,
    #a55eea,
    #fd79a8,
    #0984e3
  );

  background-size: 400% 400%;

  animation: gradientMove 10s ease infinite;
}


/* Decorative circles */

.home-page::before {
  content: "";

  position: absolute;

  width: 350px;
  height: 350px;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.15);

  top: -120px;
  left: -100px;

  animation: float 5s ease-in-out infinite;
}

.home-page::after {
  content: "";

  position: absolute;

  width: 300px;
  height: 300px;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.12);

  bottom: -100px;
  right: -80px;

  animation: float 6s ease-in-out infinite reverse;
}


/* Home Card */

.home-card {
  width: 700px;

  padding: 55px;

  background: rgba(255, 255, 255, 0.95);

  backdrop-filter: blur(20px);

  border-radius: 40px;

  text-align: center;

  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.3);

  position: relative;

  z-index: 2;

  animation: cardAppear 0.8s ease;
}


/* Home Icon */

.home-icon {
  width: 100px;
  height: 100px;

  margin: auto;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 30px;

  background: linear-gradient(
    135deg,
    #6c5ce7,
    #e84393
  );

  font-size: 50px;

  box-shadow:
    0 15px 35px rgba(108, 92, 231, 0.35);

  animation: pulse 2s infinite;
}


/* Welcome */

.welcome {
  margin-top: 25px;

  font-size: 13px;

  letter-spacing: 4px;

  font-weight: 800;

  color: #999;
}


/* Home Heading */

.home-card h1 {
  font-size: 55px;

  margin: 5px 0 15px;

  font-weight: 900;

  color: #333;
}

.home-card h1 span {
  background: linear-gradient(
    90deg,
    #6c5ce7,
    #e84393,
    #0984e3
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}


/* Home Description */

.home-description {
  max-width: 500px;

  margin: auto;

  color: #777;

  font-size: 15px;

  line-height: 1.7;
}


/* Start Button */

.start-btn {
  margin-top: 30px;

  padding: 18px 40px;

  border: none;

  border-radius: 50px;

  background: linear-gradient(
    90deg,
    #6c5ce7,
    #e84393
  );

  color: white;

  font-size: 16px;

  font-weight: 800;

  cursor: pointer;

  box-shadow:
    0 12px 30px rgba(108, 92, 231, 0.35);

  transition: all 0.3s ease;
}

.start-btn:hover {
  transform: translateY(-5px);

  box-shadow:
    0 18px 35px rgba(108, 92, 231, 0.45);
}


/* Home Features */

.features {
  display: flex;

  justify-content: space-between;

  gap: 20px;

  margin-top: 45px;
}

.feature {
  flex: 1;

  padding: 20px 10px;

  border-radius: 20px;

  background: #f8f7ff;

  transition: 0.3s;
}

.feature:hover {
  transform: translateY(-8px);

  box-shadow:
    0 12px 25px rgba(0, 0, 0, 0.08);
}


/* Feature Icons */

.feature-icon {
  width: 55px;
  height: 55px;

  margin: auto;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 17px;

  font-size: 25px;
}

.purple {
  background: #e8e4ff;
}

.pink {
  background: #ffe3ef;
}

.blue {
  background: #dff3ff;
}


/* Feature Text */

.feature h3 {
  margin-top: 10px;

  font-size: 15px;

  color: #333;
}

.feature p {
  margin-top: 5px;

  font-size: 11px;

  color: #999;
}


/* Home Footer */

.footer-text {
  margin-top: 30px;

  color: #888;

  font-size: 12px;
}


/* =========================================
   BMI CALCULATOR PAGE
========================================= */

.page {
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 30px;

  position: relative;
  overflow: hidden;

  background: linear-gradient(
    135deg,
    #6c5ce7,
    #a55eea,
    #fd79a8,
    #0984e3
  );

  background-size: 400% 400%;

  animation: gradientMove 10s ease infinite;
}


/* Decorative Circles */

.page::before {
  content: "";

  position: absolute;

  width: 350px;
  height: 350px;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.14);

  top: -120px;
  left: -100px;

  animation: float 5s ease-in-out infinite;
}

.page::after {
  content: "";

  position: absolute;

  width: 280px;
  height: 280px;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.12);

  bottom: -100px;
  right: -70px;

  animation: float 6s ease-in-out infinite reverse;
}


/* BMI Card */

.bmi-card {
  width: 460px;

  padding: 45px;

  background: rgba(255, 255, 255, 0.95);

  backdrop-filter: blur(20px);

  border-radius: 35px;

  text-align: center;

  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.3);

  position: relative;

  z-index: 2;

  animation: cardAppear 0.8s ease;
}


/* BMI Icon */

.icon {
  width: 85px;
  height: 85px;

  margin: 0 auto 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 25px;

  background: linear-gradient(
    135deg,
    #6c5ce7,
    #fd79a8
  );

  color: white;

  font-size: 40px;

  box-shadow:
    0 10px 25px rgba(108, 92, 231, 0.4);

  animation: pulse 2s infinite;
}


/* BMI Heading */

.bmi-card h1 {
  font-size: 34px;

  font-weight: 900;

  background: linear-gradient(
    90deg,
    #6c5ce7,
    #e84393,
    #0984e3
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  margin-bottom: 10px;
}


/* Subtitle */

.subtitle {
  color: #777;

  font-size: 14px;

  line-height: 1.6;

  margin-bottom: 30px;
}


/* Input Group */

.input-group {
  text-align: left;

  margin-bottom: 22px;
}

.input-group label {
  display: block;

  margin-bottom: 9px;

  font-size: 14px;

  font-weight: 700;

  color: #444;
}


/* Input Box */

.input-box {
  display: flex;

  align-items: center;

  background: #f8f7ff;

  border: 2px solid transparent;

  border-radius: 18px;

  transition: all 0.3s ease;
}

.input-box:hover {
  transform: translateY(-2px);
}

.input-box:focus-within {
  border-color: #6c5ce7;

  background: white;

  box-shadow:
    0 0 0 5px rgba(108, 92, 231, 0.12);
}


/* Input */

.input-box input {
  width: 100%;

  padding: 17px;

  border: none;

  outline: none;

  background: transparent;

  font-size: 16px;

  color: #333;
}

.input-box input::placeholder {
  color: #aaa;
}


/* Units */

.input-box span {
  padding-right: 18px;

  font-size: 14px;

  font-weight: 800;

  color: #6c5ce7;
}


/* Remove Number Arrows */

input::-webkit-inner-spin-button,
input::-webkit-outer-spin-button {
  -webkit-appearance: none;
}


/* Error */

.error {
  color: #e74c3c;

  background: #ffecec;

  padding: 10px;

  border-radius: 10px;

  font-size: 13px;

  margin-bottom: 15px;
}


/* Calculate Button */

.calculate-btn {
  width: 100%;

  padding: 18px;

  border: none;

  border-radius: 18px;

  background: linear-gradient(
    90deg,
    #6c5ce7,
    #e84393,
    #0984e3
  );

  background-size: 200%;

  color: white;

  font-size: 16px;

  font-weight: 800;

  cursor: pointer;

  transition: all 0.4s ease;

  box-shadow:
    0 10px 25px rgba(108, 92, 231, 0.35);
}

.calculate-btn:hover {
  transform: translateY(-4px);

  background-position: right;

  box-shadow:
    0 15px 35px rgba(108, 92, 231, 0.45);
}

.calculate-btn:active {
  transform: scale(0.97);
}


/* Information Box */

.info {
  display: flex;

  align-items: center;

  gap: 12px;

  margin-top: 25px;

  padding: 15px;

  border-radius: 18px;

  background: linear-gradient(
    135deg,
    #f0edff,
    #fff0f7
  );

  border: 1px solid #eee;

  text-align: left;
}

.info span {
  font-size: 24px;
}

.info p {
  font-size: 12px;

  color: #777;

  line-height: 1.5;
}


/* =========================================
   RESULT PAGE
========================================= */

.result-page {
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 30px;

  position: relative;
  overflow: hidden;

  background: linear-gradient(
    135deg,
    #0984e3,
    #6c5ce7,
    #e84393,
    #fd79a8
  );

  background-size: 400% 400%;

  animation: gradientMove 10s ease infinite;
}


/* Result Decorative Circles */

.result-page::before {
  content: "";

  position: absolute;

  width: 350px;
  height: 350px;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.14);

  top: -120px;
  right: -80px;
}

.result-page::after {
  content: "";

  position: absolute;

  width: 280px;
  height: 280px;

  border-radius: 50%;

  background: rgba(255, 255, 255, 0.12);

  bottom: -100px;
  left: -70px;
}


/* Result Card */

.result-card {
  width: 540px;

  padding: 45px;

  background: rgba(255, 255, 255, 0.95);

  backdrop-filter: blur(20px);

  border-radius: 35px;

  text-align: center;

  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.3);

  position: relative;

  z-index: 2;

  animation: cardAppear 0.8s ease;
}


/* Result Icon */

.result-icon {
  width: 90px;
  height: 90px;

  margin: auto;

  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 50%;

  background: linear-gradient(
    135deg,
    #ffeaa7,
    #fab1a0,
    #fd79a8
  );

  font-size: 45px;

  box-shadow:
    0 10px 30px rgba(253, 121, 168, 0.35);

  animation: pulse 2s infinite;
}


/* Result Small Title */

.result-small-title {
  margin-top: 20px;

  font-size: 13px;

  letter-spacing: 3px;

  font-weight: 800;

  color: #999;
}


/* BMI Number */

.bmi-number {
  font-size: 85px;

  font-weight: 900;

  margin: 5px 0;

  background: linear-gradient(
    90deg,
    #6c5ce7,
    #e84393,
    #0984e3
  );

  -webkit-background-clip: text;

  -webkit-text-fill-color: transparent;
}


/* Category */

.category {
  display: inline-block;

  padding: 12px 30px;

  border-radius: 50px;

  background: linear-gradient(
    135deg,
    #6c5ce7,
    #e84393
  );

  color: white;

  font-size: 18px;

  font-weight: 800;

  box-shadow:
    0 8px 20px rgba(108, 92, 231, 0.25);
}


/* Message */

.message {
  max-width: 390px;

  margin: 20px auto;

  color: #777;

  font-size: 14px;

  line-height: 1.7;
}


/* =========================================
   RESULT DETAILS
========================================= */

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

  border-radius: 20px;

  background: linear-gradient(
    135deg,
    #f3f1ff,
    #fff1f7
  );

  border: 1px solid #eee;

  text-align: left;

  transition: 0.3s;
}

.detail-box:hover {
  transform: translateY(-5px);

  box-shadow:
    0 10px 25px rgba(0, 0, 0, 0.08);
}

.detail-box span {
  font-size: 28px;
}

.detail-box small {
  display: block;

  color: #999;

  margin-bottom: 5px;
}

.detail-box strong {
  color: #333;

  font-size: 16px;
}


/* =========================================
   BMI SCALE
========================================= */

.bmi-scale {
  margin: 30px 0;
}

.scale-labels {
  display: flex;

  justify-content: space-between;

  font-size: 10px;

  font-weight: 700;

  color: #777;

  margin-bottom: 10px;
}

.scale {
  display: flex;

  height: 15px;

  border-radius: 50px;

  overflow: hidden;

  box-shadow:
    0 3px 10px rgba(0, 0, 0, 0.15);
}

.scale-under {
  flex: 1;

  background: #74b9ff;
}

.scale-normal {
  flex: 1.5;

  background: #00b894;
}

.scale-over {
  flex: 1;

  background: #fdcb6e;
}

.scale-obese {
  flex: 1;

  background: #ff7675;
}


/* =========================================
   RESULT BUTTONS
========================================= */

.again-btn,
.home-btn {
  width: 100%;

  padding: 17px;

  border-radius: 18px;

  font-size: 15px;

  font-weight: 800;

  cursor: pointer;

  transition: 0.3s;
}


/* Calculate Again */

.again-btn {
  border: none;

  color: white;

  background: linear-gradient(
    90deg,
    #6c5ce7,
    #e84393
  );

  box-shadow:
    0 10px 25px rgba(108, 92, 231, 0.3);

  margin-bottom: 12px;
}

.again-btn:hover {
  transform: translateY(-4px);

  box-shadow:
    0 15px 30px rgba(108, 92, 231, 0.4);
}


/* Home Button */

.home-btn {
  border: 2px solid #eee;

  background: white;

  color: #666;
}

.home-btn:hover {
  background: #f7f5ff;

  border-color: #a29bfe;

  color: #6c5ce7;
}


/* =========================================
   MOBILE RESPONSIVE
========================================= */

@media (max-width: 700px) {

  .home-card {
    width: 100%;

    padding: 35px 20px;
  }

  .home-card h1 {
    font-size: 40px;
  }

  .features {
    flex-direction: column;
  }

  .feature {
    padding: 15px;
  }
}


@media (max-width: 600px) {

  .page,
  .result-page {
    padding: 15px;
  }

  .bmi-card,
  .result-card {
    width: 100%;

    padding: 30px 20px;

    border-radius: 25px;
  }

  .bmi-card h1 {
    font-size: 28px;
  }

  .bmi-number {
    font-size: 65px;
  }

  .details {
    flex-direction: column;
  }

  .scale-labels {
    font-size: 8px;
  }
}
```
BMI.js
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

