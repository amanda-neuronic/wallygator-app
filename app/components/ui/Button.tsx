import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "ghost" | "accent";
    size?: "sm" | "md" | "lg";
    className?: string;
}

export default function Button({
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...props
}: ButtonProps) {
    const baseStyles =
        "relative rounded-full font-bold transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden group";

    const sizeStyles = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    const variants = {
        // Green - Main Actions
        primary: "bg-[var(--color-primary)] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:brightness-105",

        // Glass/Border - Secondary Actions
        secondary: "bg-white border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white shadow-sm hover:shadow-md",

        // Yellow - High Priority / Conversion
        accent: "bg-[var(--color-accent)] text-[var(--color-text)] shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:brightness-105 border-none",

        // Minimal
        ghost: "bg-transparent text-[var(--color-text)] hover:bg-[var(--color-neutral)]",
    };

    return (
        <button
            className={`${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${className}`}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </button>
    );
}
