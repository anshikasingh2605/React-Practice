import React, { useState } from "react";
import "./App.css";

function Progress() {
  const [progress, setProgress] = useState(50); // Start at 50%

  // Increase progress but not above 100
  const increase = () => {
    setProgress((prev) => Math.min(prev + 10, 100));
  };

  // Decrease progress but not below 0
  const decrease = () => {
    setProgress((prev) => Math.max(prev - 10, 0));
  };

  return (
    <div className="progress">
         <div className="progress-wrapper">
      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}>
          {progress}%
        </div>
      </div>
      <div className="progress-buttons">
        <button onClick={decrease}>- Decrease</button>
        <button onClick={increase}>+ Increase</button>
      </div>
    </div>
    </div>
   
  );
}

export default Progress;
