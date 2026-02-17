import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "cta" | "secondary" | "outline" | "ghost" | "mechanical" | "aquatic";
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
        // 🎟️ CTA/CONVERSION - Orange Gradient (UNIVERSAL - tickets, reservas)
        cta: "bg-gradient-to-r from-[var(--cta-orange)] to-[var(--cta-yellow)] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110 border-none font-extrabold",

        // 💚 PRIMARY - Mechanical Green (acciones principales)
        primary: "bg-gradient-to-r from-[var(--mechanical-dark)] to-[var(--mechanical-mid)] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",

        // 🔲 SECONDARY - Green Gradient (acciones secundarias pero visibles)
        secondary: "bg-gradient-to-r from-[var(--mechanical-dark)] to-[var(--mechanical-mid)] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",

        // 📋 OUTLINE - Universe-aware outline (informacional)
        outline: "bg-transparent border-2 border-current hover:bg-white/10 shadow-sm",

        // 👻 GHOST - Minimal (acciones terciarias)
        ghost: "bg-transparent text-[var(--color-text-body)] hover:bg-[var(--color-surface-elevated)]",

        // 🟢 MECHANICAL - Green universe theme
        mechanical: "bg-gradient-to-r from-[var(--mechanical-dark)] to-[var(--mechanical-mid)] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",

        // 🔵 AQUATIC - Blue universe theme
        aquatic: "bg-gradient-to-r from-[var(--aquatic-dark)] to-blue-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",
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
