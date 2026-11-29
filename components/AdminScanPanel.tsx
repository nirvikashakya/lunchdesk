"use client";

import { useState } from "react";
import { adminEmployees, adminOrders } from "@/lib/mock-data";

export function AdminScanPanel() {
  const [isValid, setIsValid] = useState(true);
  const employee = adminEmployees[0];
  const order = adminOrders[0];

  return (
    <div className="admin-scan-layout">
      <section className="card">
        <div className="scan-card-heading">
          <h2>Scan employee QR</h2>
          <span className="scan-camera-state">Camera off</span>
        </div>
        <div className="scanner-placeholder" role="img" aria-label="QR scanner placeholder">
          <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">
            <path d="M18 36V18h18M60 18h18v18M78 60v18H60M36 78H18V60" />
            <rect x="28" y="32" width="40" height="32" rx="5" />
            <circle cx="48" cy="48" r="10" />
          </svg>
          <p>Position the personal QR code inside the frame.</p>
        </div>
        <button className="btn btn-block" type="button" onClick={() => setIsValid((value) => !value)}>
          Scan again
        </button>
      </section>

      <section className="card scan-result-card" aria-live="polite">
        <div className={`scan-result ${isValid ? "valid" : "expired"}`}>
          <strong>{isValid ? "✓ Valid: meal collected" : "Expired"}</strong>
          <span>{isValid ? "Valid subscription for today." : "This QR code has expired."}</span>
        </div>
        <h2>{employee.name}</h2>
        <p className="sub-title">{employee.id} · {employee.department}</p>
        <div className="scan-meal-card">
          <strong>{order.meal}</strong>
          <span>Order #{order.id} · {order.date}</span>
          <b>Rs. {order.price}</b>
        </div>
      </section>
    </div>
  );
}
