import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

/**
 * Componente Button reutilizable
 * Variantes: primary, secondary, outline
 * Tamaños: sm, md, lg
 */
export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = "font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-earth-700 text-white hover:bg-earth-800 focus:ring-earth-500",
    secondary: "bg-earth-600 text-white hover:bg-earth-700 focus:ring-earth-500",
    outline: "border-2 border-earth-700 text-earth-700 hover:bg-earth-50 focus:ring-earth-500"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
