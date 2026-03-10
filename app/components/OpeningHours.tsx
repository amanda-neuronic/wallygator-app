"use client";

import { Clock, Calendar } from "lucide-react";
import Button from "./ui/Button";

export default function OpeningHours() {
    const today = new Date();
    const isOpen = true; // Hardcoded for demo
    const openingTime = "10h00";
    const closingTime = "18h00";

    return (
        <section className="relative z-40 bg-[var(--color-surface-base)] pt-0 pb-0" id="opening-hours">
            <div className="container-padded relative -top-16 md:-top-32 mb-[-4rem] md:mb-[-6rem]">
                {/* Card — no overflow-hidden so mascot can peek over the edge */}
                <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/50">

                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none rounded-3xl md:rounded-[2.5rem] overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-primary)] rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-accent)] rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/3" />
                    </div>

                    {/* Mascot — Mascota5 peeking over the bottom-right card edge */}
                    <div className="hidden lg:block absolute -right-4 -bottom-6 pointer-events-none select-none z-20">
                        <img
                            src="/images/Mascota5.png"
                            alt="Waly"
                            className="w-36 xl:w-44 drop-shadow-2xl"
                        />
                    </div>

                    {/* Left: Status & Title */}
                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-inner">
                            <Clock className="w-10 h-10 text-[var(--cta-orange)]" />
                        </div>

                        <div>
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                <span className="relative flex h-3 w-3">
                                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? 'bg-[var(--mechanical-light)]' : 'bg-red-500'}`}></span>
                                    <span className={`relative inline-flex rounded-full h-3 w-3 ${isOpen ? 'bg-[var(--mechanical-dark)]' : 'bg-red-600'}`}></span>
                                </span>
                                <span className={`text-sm font-bold uppercase tracking-wider ${isOpen ? 'text-[var(--mechanical-dark)]' : 'text-red-600'}`}>
                                    {isOpen ? 'Ouvert Aujourd\'hui' : 'Fermé Aujourd\'hui'}
                                </span>
                            </div>
                            <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--color-text)] mb-2">
                                Horaires du Parc
                            </h2>
                            <p className="text-gray-500 max-w-md">
                                Profitez d&apos;une journée inoubliable ! Les attractions ferment 30min avant la fermeture du parc.
                            </p>
                        </div>
                    </div>

                    {/* Right: Time & Action — padded right to give room to mascot */}
                    <div className="relative z-10 flex flex-col items-center md:items-end gap-4 lg:pr-36 xl:pr-44">
                        <div className="text-center md:text-right">
                            <span className="block text-gray-400 text-sm uppercase tracking-widest mb-1">Aujourd&apos;hui</span>
                            <div className="font-display font-black text-4xl md:text-5xl text-[var(--color-primary)] flex items-center justify-center md:justify-end gap-2">
                                <span>{openingTime}</span>
                                <span className="text-gray-300">-</span>
                                <span>{closingTime}</span>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-2">
                            <Button variant="secondary" className="shadow-lg">
                                <Calendar className="w-4 h-4" />
                                Calendrier &amp; Horaires
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
