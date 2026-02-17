"use client";

import Button from "./ui/Button";

export default function Pricing() {
    return (
        <section className="py-24 bg-white" id="pricing">
            <div className="container-padded text-center">
                <div className="max-w-3xl mx-auto mb-16">
                    <h2 className="text-[var(--color-primary)] font-bold uppercase tracking-widest mb-4">
                        Billetterie 2026
                    </h2>
                    <h3 className="font-display font-black text-4xl md:text-5xl text-[var(--color-text)] mb-6">
                        CHOISISSEZ VOTRE AVENTURE
                    </h3>
                    <p className="text-gray-500 text-lg">
                        Réservez en ligne et économisez jusqu&apos;à 15€ par billet.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                    {/* Liberté (Basique) */}
                    <div className="card-base p-8 md:p-10 border-2 border-transparent hover:border-gray-200 text-left flex flex-col h-full bg-white">
                        <div className="mb-6">
                            <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                Classique
                            </span>
                        </div>
                        <h4 className="text-2xl font-display font-black text-gray-800 mb-2">Billet Liberté</h4>
                        <p className="text-gray-400 text-sm mb-8">Accès 1 Jour à Walygator Grand Est</p>

                        <div className="mb-8 space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-gray-600 font-bold">Adulte</span>
                                <span className="text-3xl font-black text-[var(--color-primary)]">30€</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="text-gray-600 font-bold">Enfant</span>
                                <span className="text-3xl font-black text-[var(--color-primary)]">25€</span>
                            </div>
                        </div>

                        <ul className="space-y-4 mb-8 text-gray-600 text-sm mt-auto">
                            <li className="flex items-center gap-3">
                                <span className="text-green-500 text-lg">✓</span> Accès illimité aux attractions
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-green-500 text-lg">✓</span> Spectacles inclus
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <span className="text-gray-300 text-lg">✕</span> Accès Aqualand
                            </li>
                        </ul>

                        <Button variant="cta" className="w-full">
                            🎟️ Réserver
                        </Button>
                    </div>

                    {/* 2 Parcs (Best Value) - Highlighted */}
                    <div className="card-base p-8 md:p-10 border-4 border-[var(--color-primary)] relative bg-white transform md:-translate-y-4 z-10 shadow-[0_20px_60px_-15px_rgba(0,174,239,0.3)]">
                        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-[var(--color-primary)] text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg flex items-center gap-2 whitespace-nowrap">
                            <span>★</span> Meilleure Offre <span>★</span>
                        </div>

                        <div className="text-left">
                            <div className="mb-6 mt-2">
                                <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                    Recommandé
                                </span>
                            </div>
                            <h4 className="text-3xl font-display font-black text-[var(--color-text)] mb-2">Pack 2 Parcs</h4>
                            <p className="text-[var(--color-primary)] font-medium text-sm mb-8">Walygator + Aqualand (Même jour)</p>

                            <div className="bg-[var(--color-neutral)] rounded-2xl p-6 mb-8 border border-[var(--color-primary)]/10">
                                <div className="flex justify-between items-center border-b border-gray-200 pb-3 mb-3">
                                    <span className="font-bold text-gray-700">Adulte</span>
                                    <div className="text-right">
                                        <span className="text-xs text-gray-400 line-through block">60€</span>
                                        <span className="font-black text-3xl text-[var(--color-primary)]">45€</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-gray-700">Enfant</span>
                                    <div className="text-right">
                                        <span className="text-xs text-gray-400 line-through block">50€</span>
                                        <span className="font-black text-3xl text-[var(--color-primary)]">38€</span>
                                    </div>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 text-gray-700 text-sm font-medium">
                                <li className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600 text-xs font-bold">✓</span>
                                    Accès aux 2 parcs
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600 text-xs font-bold">✓</span>
                                    Zones aquatiques incluses
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600 text-xs font-bold">✓</span>
                                    Parking gratuit
                                </li>
                            </ul>

                            <Button variant="cta" size="lg" className="w-full shadow-2xl">
                                🎟️ J&apos;en profite
                            </Button>
                        </div>
                    </div>

                    {/* Tribu (Group) */}
                    <div className="card-base p-8 md:p-10 border-2 border-transparent hover:border-gray-200 text-left flex flex-col h-full bg-white">
                        <div className="mb-6">
                            <span className="bg-[var(--mechanical-dark)]/10 text-[var(--mechanical-dark)] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                                Famille & Amis
                            </span>
                        </div>
                        <h4 className="text-2xl font-display font-black text-gray-800 mb-2">Pack Tribu</h4>
                        <p className="text-gray-400 text-sm mb-8">Dès 4 personnes (Même jour)</p>

                        <div className="mb-8 space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-gray-600 font-bold">Billet Unique</span>
                                <span className="text-3xl font-black text-[var(--color-text)]">27€</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Prix par personne. Valable pour adultes et enfants.</p>
                        </div>

                        <ul className="space-y-4 mb-8 text-gray-600 text-sm mt-auto">
                            <li className="flex items-center gap-3">
                                <span className="text-green-500 text-lg">✓</span> Tarif unique avantageux
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-green-500 text-lg">✓</span> 4 boissons offertes
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <span className="text-gray-300 text-lg">✕</span> Parking gratuit
                            </li>
                        </ul>

                        <Button variant="cta" className="w-full">
                            🎟️ Réserver
                        </Button>
                    </div>
                </div>

                <div className="text-center mt-16">
                    <a href="#faq" className="inline-flex items-center gap-2 text-gray-500 hover:text-[var(--color-primary)] font-bold transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        Une question sur les tarifs ? Consultez la FAQ
                    </a>
                </div>
            </div>
        </section>
    );
}
