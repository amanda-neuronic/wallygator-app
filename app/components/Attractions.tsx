"use client";
import { useState } from "react";
import Button from "./ui/Button";
import AttractionCard from "./AttractionCard";
import { attractions } from "../lib/attractions";

export default function Attractions() {
    const [activeTab, setActiveTab] = useState<"mechanical" | "aquatic">("mechanical");

    return (
        <section className="py-20 bg-[var(--color-neutral)]" id="attractions">
            <div className="container-padded">

                {/* Section Header — flex row with mascot as sibling */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12">

                    {/* Mobile mascot — top, centered, smaller */}
                    <div className="flex lg:hidden justify-center">
                        <img
                            src="/images/Mascota3.png"
                            alt="Waly vous présente les attractions"
                            className="w-28 drop-shadow-xl"
                        />
                    </div>

                    {/* Heading & Tabs — centered on mobile, left on desktop */}
                    <div className="flex-1 text-center lg:text-left">
                        <h2 className="text-[var(--color-secondary)] font-bold uppercase tracking-widest mb-2">
                            L&apos;Aventure Vous Attend
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-display font-black text-[var(--color-text)] mb-8">
                            NOS ATTRACTIONS
                        </h3>

                        {/* Filter Tabs */}
                        <div className="inline-flex bg-white p-1 rounded-full shadow-md">
                            <button
                                onClick={() => setActiveTab("mechanical")}
                                className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === "mechanical"
                                    ? "bg-[var(--color-primary)] text-white shadow-lg"
                                    : "text-gray-500 hover:text-[var(--color-primary)]"
                                    }`}
                            >
                                Attractions Mécaniques
                            </button>
                            <button
                                onClick={() => setActiveTab("aquatic")}
                                className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === "aquatic"
                                    ? "bg-[var(--color-primary)] text-white shadow-lg"
                                    : "text-gray-500 hover:text-[var(--color-primary)]"
                                    }`}
                            >
                                Parc Aquatique
                            </button>
                        </div>
                    </div>

                    {/* Desktop mascot — right column, facing content (Mascota3 extends left arm toward title) */}
                    <div className="hidden lg:flex flex-shrink-0 items-end justify-center">
                        <img
                            src="/images/Mascota3.png"
                            alt="Waly vous présente les attractions"
                            className="w-44 xl:w-52 drop-shadow-2xl"
                            style={{ transform: 'scaleX(-1)' }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {attractions[activeTab].map((attr) => (
                        <AttractionCard key={attr.id} attraction={attr} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Button variant="primary">
                        Voir Toutes les Attractions
                    </Button>
                </div>
            </div>
        </section>
    );
}
