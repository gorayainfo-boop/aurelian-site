"use client";

import { useCart } from "./CartContext";
import { CheckIcon } from "./Icons";

export default function ToastWrapper() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div
      className="toast-enter"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        backgroundColor: "#10201C",
        color: "white",
        padding: "14px 24px",
        borderRadius: "4px",
        fontSize: "14px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        zIndex: 9999,
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      <CheckIcon size={18} />
      {toast}
    </div>
  );
}