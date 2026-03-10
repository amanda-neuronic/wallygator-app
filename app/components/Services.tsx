"use client";

import Button from "./ui/Button";

const services = [
    {
        title: "Restauration",
        description: "Des snacks rapides aux restaurants thématiques, il y en a pour tous les goûts.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
            </svg>
        ),
    },
    {
        title: "Boutiques",
        description: "Souvenirs, peluches et produits exclusifs Walygator pour prolonger la magie.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
        ),
    },
    {
        title: "Services & Confort",
        description: "Location de poussettes, consignes, espace bébés et Wi-Fi gratuit sur le parc.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
        ),
    },
];

export default function Services() {
    return (
        <section className="py-24 bg-white" id="services">
            <div className="container-padded">

                {/* Section Header — flex row with mascot as sibling column */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-16">

                    {/* Desktop mascot — left column, Mascota4 (finger up) facing right toward title */}
                    <div className="hidden lg:flex flex-shrink-0 items-end justify-center">
                        <img
                            src="/images/Mascota4.png"
                            alt="Waly vous conseille"
                            className="w-44 xl:w-52 drop-shadow-2xl"
                        />
                    </div>

                    {/* Heading — centered, takes remaining space */}
                    <div className="flex-1 text-center">
                        {/* Mobile mascot — above heading, centered */}
                        <div className="flex lg:hidden justify-center mb-4">
                            <img
                                src="/images/Mascota4.png"
                                alt="Waly vous conseille"
                                className="w-28 drop-shadow-xl"
                            />
                        </div>

                        <h2 className="text-[var(--color-primary)] font-bold uppercase tracking-widest mb-2">
                            Vos Services
                        </h2>
                        <h3 className="font-display font-black text-3xl md:text-5xl text-[var(--color-text)] mb-2">
                            TOUT POUR VOTRE CONFORT
                        </h3>
                        <p className="text-gray-500 max-w-lg mx-auto">
                            Tout ce qu&apos;il faut pour profiter pleinement de votre journée au parc.
                        </p>
                    </div>

                    {/* Spacer to balance layout (mirrors left mascot width) */}
                    <div className="hidden lg:block flex-shrink-0 w-44 xl:w-52" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="card-base p-8 text-center border-2 border-transparent hover:border-[var(--color-neutral)] group"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-neutral)] text-[var(--color-primary)] mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h4 className="font-display font-bold text-xl text-[var(--color-text)] mb-4">
                                {service.title}
                            </h4>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                {service.description}
                            </p>
                            <a href="#" className="font-bold text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors inline-flex items-center gap-1">
                                En savoir plus <span className="text-lg">›</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
