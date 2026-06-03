import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "submit" | "reset" | "button";
  disabled?: boolean;
  variant?: "outline" | "deletion" | "alternative"; // linear is default
  className?: string;
};

const Button = ({
  children,
  onClick,
  type,
  disabled,
  variant,
  className,
}: ButtonProps) => {
  const baseClasses =
    `${className} font-semibold py-3 px-6 rounded-lg transition active:scale-98 disabled:scale-100 capitalize`;

  let variantClasses = "";

  if (disabled) {
    variantClasses = "bg-gray-100 text-gray-200 cursor-not-allowed";
  } else if (variant === "outline") {
    variantClasses =
      "border border-amber-500 text-amber-500 bg-transparent hover:bg-amber-50 cursor-pointer";
  } else if (variant === "alternative") {
    variantClasses =
      "bg-gray-300 text-gray-800 hover:bg-gray-200 cursor-pointer";
  } else if (variant === "deletion") {
    variantClasses = "bg-red-500 hover:bg-red-400 cursor-pointer text-white";
  } else {
    // Default linear
    variantClasses =
      "bg-gradient-to-r from-amber-500 to-yellow-600 text-black hover:opacity-90 cursor-pointer";
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
