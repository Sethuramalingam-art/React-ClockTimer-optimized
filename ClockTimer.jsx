import React, { useRef, useState, useEffect } from "react";

const ClockTimer = () => {
  const [secs, setSecs] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSecs((prevSecs) => prevSecs + 1);
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
    };
  }, []);

  const handlePause = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleStart = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      setSecs((prevSecs) => prevSecs + 1);
    }, 1000);
  };

  const handleReset = () => {
    setSecs(0);
    handlePause();
  };

  const hours = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60); // we cant show more than 60 mins so using modulo
  const seconds = secs % 60; // we cant show more than 60 seconds so using modulo
  return (
    <div>
      ClockTimer
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div>{String(hours).padStart(2, "0")}</div>:
        <div>{String(mins).padStart(2, "0")}</div>:
        <div>{String(seconds).padStart(2, "0")}</div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "10px",
          justifyContent: "center",
        }}
      >
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default ClockTimer;
