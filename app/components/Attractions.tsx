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
                <div className="text-center mb-12">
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
