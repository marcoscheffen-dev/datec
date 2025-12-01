import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform active:scale-95 shadow-md";
  
  const variants = {
    primary: "bg-datec-orange text-white hover:bg-orange-600 hover:shadow-lg",
    secondary: "bg-datec-blue text-white hover:bg-blue-900 hover:shadow-lg",
    outline: "border-2 border-datec-blue text-datec-blue hover:bg-datec-blue hover:text-white",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};