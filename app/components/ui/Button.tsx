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
        // 🎟️ CTA/CONVERSION - Charte Web 2026 Orange→Yellow Gradient (28.83% transition)
        cta: "bg-gradient-waly-cta-horizontal text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110 border-none font-extrabold",

        // 💚 PRIMARY - Charte Web 2026 Verde Principal Gradient (9% anchor)
        primary: "bg-gradient-waly-green-horizontal text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",

        // 🔲 SECONDARY - Verde Principal (mismo que primary)
        secondary: "bg-gradient-waly-green-horizontal text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",

        // 📋 OUTLINE - Universe-aware outline (informacional)
        outline: "bg-transparent border-2 border-current hover:bg-white/10 shadow-sm",

        // 👻 GHOST - Minimal (acciones terciarias)
        ghost: "bg-transparent text-[var(--color-text-body)] hover:bg-[var(--color-surface-elevated)]",

        // 🟢 MECHANICAL - Charte Web 2026 Verde Principal
        mechanical: "bg-gradient-waly-green-horizontal text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",

        // 🔵 AQUATIC - Charte Web 2026 Azul Aquatique
        aquatic: "bg-gradient-aqua-blue-horizontal text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",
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
