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