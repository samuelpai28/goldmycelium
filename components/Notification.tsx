"use client";

import { useEffect, useState } from "react";

/**
 * Componente de notificación toast
 */
export default function Notification() {
  const [message, setMessage] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleShowNotification = (event: CustomEvent) => {
      setMessage(event.detail.message);
      setIsVisible(true);

      // Ocultar después de 3 segundos
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => setMessage(null), 300);
      }, 3000);
    };

    window.addEventListener("showNotification", handleShowNotification as EventListener);
    return () => {
      window.removeEventListener("showNotification", handleShowNotification as EventListener);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <div className="bg-earth-700 text-white px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
}
