import React from "react";

interface ButtonProps {
    label: string;
    onClick: () => void;
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, className }) => (
    <button
        className={`px-4 py-2 rounded font-semibold transition-colors duration-200 ${className}`}
        onClick={onClick}
    >
        {label}
    </button>
);

export default Button;
