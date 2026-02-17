"use client";
import React from 'react';
import Button from "./Button";

interface PricingItem {
    label: string;
    price: string;
    sublabel?: string;
}

interface PricingCardProps {
    title: string;
    subtitle?: string;
    items: PricingItem[];
    ctaText?: string;
    ctaLink?: string;
    highlight?: boolean;
    className?: string; // Additional classes
}

export default function PricingCard({
    title,
    subtitle,
    items,
    ctaText = "Je réserve",
    ctaLink = "#",
    highlight = false,
    className = "",
}: PricingCardProps) {
    return (
        <div
            className={`
                relative flex flex-col h-full 
                rounded-[2.5rem] overflow-hidden 
                transition-transform duration-300 hover:-translate-y-2
                ${highlight
                    ? 'bg-white shadow-[0_20px_50px_-12px_rgba(255,136,0,0.3)] border-2 border-[var(--color-primary)] z-10 scale-105 md:scale-105'
                    : 'bg-white shadow-xl border border-gray-100 hover:shadow-2xl'
                }
                ${className}
            `}
        >
            {/* Highlight Badge */}
            {highlight && (
                <div className="absolute top-0 inset-x-0 flex justify-center -mt-3.5 z-20">
                    <span className="bg-[var(--color-primary)] text-white px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                        Meilleure Offre
                    </span>
                </div>
            )}

            <div className="p-8 md:p-10 flex flex-col h-full relative z-10">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h3 className={`font-display font-black text-2xl md:text-3xl uppercase tracking-wider mb-2 ${highlight ? 'text-[var(--color-primary)]' : 'text-gray-800'}`}>
                        {title}
                    </h3>
                    {subtitle && (
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wide">{subtitle}</p>
                    )}
                    {/* Divider */}
                    <div className={`h-1 w-12 mx-auto rounded-full mt-4 ${highlight ? 'bg-[var(--color-accent)]' : 'bg-gray-100'}`}></div>
                </div>

                {/* Pricing Items */}
                <div className="space-y-6 mb-10 flex-grow">
                    {items.map((item, idx) => (
                        <div key={idx} className="flex items-end justify-between border-b border-gray-50 pb-2 last:border-0">
                            <div className="flex flex-col text-left">
                                <span className="font-bold text-gray-600 text-lg">{item.label}</span>
                                {item.sublabel && <span className="text-xs text-gray-400 font-medium">{item.sublabel}</span>}
                            </div>
                            <span className="font-display font-black text-4xl text-gray-800">{item.price}</span>
                        </div>
                    ))}
                </div>

                {/* Footer / CTA */}
                <div className="mt-auto pt-6 border-t border-gray-50">
                    <Button
                        variant="cta"
                        className="w-full justify-center text-lg py-4 shadow-lg hover:shadow-xl"
                    >
                        🎟️ {ctaText}
                    </Button>
                    <p className="text-center text-[10px] text-gray-300 mt-3 font-medium uppercase tracking-wider">
                        Billet Numérique Instantané
                    </p>
                </div>
            </div>
        </div>
    );
}
