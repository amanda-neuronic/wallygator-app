"use client";

import Image from "next/image";

const reviews = [
    {
        name: "Sophie M.",
        role: "Maman de 2 enfants",
        content: "Une journée incroyable ! Les enfants ont adoré la zone pirate et nous avons pu faire toutes les attractions sans trop d'attente. Le billet famille vaut vraiment le coup.",
        rating: 5,
        date: "Il y a 2 semaines"
    },
    {
        name: "Thomas D.",
        role: "Visiteur régulier",
        content: "Le parc s'est métamorphosé cette année. Plus propre, plus vert, et le nouveau show de plongeon est époustouflant. Je recommande le Pass Saison !",
        rating: 5,
        date: "Il y a 1 mois"
    },
    {
        name: "Julie & Marc",
        role: "En couple",
        content: "Nous avons pris le billet 2 Parcs avec Aqualand. C'était intense mais génial de pouvoir se rafraîchir l'après-midi. Organisation au top.",
        rating: 4,
        date: "Il y a 3 semaines"
    }
];

export default function Testimonials() {
    return (
        <section className="py-20 bg-gray-50 overflow-hidden">
            <div className="container-padded">
                <div className="text-center mb-16">
                    <h2 className="text-[var(--color-primary)] font-bold uppercase tracking-widest mb-2">
                        Avis Vérifiés
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-display font-black text-[var(--color-text)] mb-6">
                        DES MILLIERS DE SOURIRES
                    </h3>
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="flex text-yellow-400 text-2xl">
                            ★★★★★
                        </div>
                        <span className="font-bold text-gray-800">4.5/5</span>
                        <span className="text-gray-500">(2,450+ avis)</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative">
                            <div className="absolute -top-4 left-8 text-6xl text-[var(--color-primary)] opacity-20 font-serif">
                                &quot;
                            </div>

                            <div className="flex text-yellow-400 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={i < review.rating ? "" : "text-gray-200"}>★</span>
                                ))}
                            </div>

                            <p className="text-gray-600 mb-6 relative z-10 leading-relaxed italic">
                                {review.content}
                            </p>

                            <div className="flex items-center gap-4 mt-auto border-t border-gray-50 pt-4">
                                <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] flex items-center justify-center font-bold">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">{review.name}</div>
                                    <div className="text-xs text-gray-400">{review.role} • {review.date}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
