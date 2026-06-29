import React from "react";

export default function  Button({
    children,
    type = "button",
    bgColor = "bg-blue-600",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`rounded-md px-4 py-2 font-medium text-white transition duration-200 hover:opacity-90 ${bgColor} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
