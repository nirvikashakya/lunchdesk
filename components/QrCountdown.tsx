"use client";

import { useEffect, useState } from "react";

export function QrCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const formatted = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;

  return (
    <>
      <div className="qr-box">QR code</div>
      <p className="countdown">
        Expires in <strong>{formatted}</strong>
      </p>
      <button className="btn btn-block" type="button" onClick={() => setSecondsLeft(60)}>
        Refresh code
      </button>
    </>
  );
}
