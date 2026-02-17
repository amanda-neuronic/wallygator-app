"use client";
import { useState, useRef, useEffect } from "react";

interface AccordionProps {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
    className?: string;
}

export default function Accordion({
    title,
    children,
    defaultOpen = false,
    className = ""
}: AccordionProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const contentRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<string | number>(defaultOpen ? "auto" : 0);

    useEffect(() => {
        if (!contentRef.current) return;

        if (isOpen) {
            const scrollHeight = contentRef.current.scrollHeight;
            setHeight(scrollHeight);
        } else {
            setHeight(0);
        }
    }, [isOpen, children]);

    return (
        <div className={`mb-4 group ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    w-full transition-all duration-300 rounded-2xl px-8 py-6 flex items-center justify-between shadow-sm hover:shadow-md border border-gray-100
                    ${isOpen ? 'bg-white rounded-b-none' : 'bg-white'}
                `}
            >
                <div className="flex items-center gap-4">
                    <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${isOpen ? 'bg-[var(--color-primary)]' : 'bg-gray-300 group-hover:bg-[var(--color-accent)]'}`}></span>
                    <span className={`font-display font-bold text-lg md:text-xl uppercase tracking-wider text-left transition-colors duration-300 ${isOpen ? 'text-[var(--color-primary)]' : 'text-gray-700'}`}>
                        {title}
                    </span>
                </div>
                <span className={`transform transition-transform duration-300 text-gray-400 ${isOpen ? "rotate-180 text-[var(--color-primary)]" : ""}`}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>

            <div
                style={{ height }}
                className="overflow-hidden transition-[height] duration-300 ease-in-out"
            >
                <div ref={contentRef} className="bg-white rounded-b-2xl border-x border-b border-gray-100 p-8 shadow-sm relative">
                    {/* Decorative line inside */}
                    <div className="absolute top-0 left-8 right-8 h-px bg-gray-50"></div>

                    <div className="prose prose-orange max-w-none text-gray-600 font-medium">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
