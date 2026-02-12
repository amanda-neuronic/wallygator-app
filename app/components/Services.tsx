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
        ), // Placeholder icon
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
                <div className="text-center mb-16">
                    <h2 className="text-[var(--color-primary)] font-bold uppercase tracking-widest mb-2">
                        Vos Services
                    </h2>
                    <h3 className="font-display font-black text-3xl md:text-5xl text-[var(--color-text)] mb-6">
                        TOUT POUR VOTRE CONFORT
                    </h3>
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

                {/* <div className="mt-16 bg-[var(--color-primary)] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-secondary)] opacity-20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h3 className="font-display font-black text-2xl md:text-4xl text-white mb-6">
                            TELECHARGEZ L&apos;APPLICATION
                        </h3>
                        <p className="text-white/90 text-lg mb-8">
                            Plan interactif, temps d&apos;attente en direct et alertes spectacles. Votre compagnon de visite indispensable.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button variant="secondary" className="border-white text-[var(--color-primary)] hover:bg-white">
                                Apple Store
                            </Button>
                            <Button variant="ghost" className="text-white border border-white/50 hover:bg-white/10">
                                Google Play
                            </Button>
                        </div>
                    </div>
                </div> */}
            </div>
        </section>
    );
}
