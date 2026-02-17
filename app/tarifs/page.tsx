import Header from "../components/Header";
import Footer from "../components/Footer";
import PricingCard from "../components/ui/PricingCard";
import Accordion from "../components/ui/Accordion";
import { CreditCard, Banknote, Ticket, Ban, AlertCircle } from "lucide-react";
import Image from "next/image";

export default function TarifsPage() {
    return (
        <main className="min-h-screen bg-[var(--color-neutral)]">
            <Header />

            {/* Hero Section - Matching Attractions Page Style */}
            <section className="relative pt-32 pb-24 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/Walygator-SO-ete-2024_1920px_0107.jpg"
                        alt="Tarifs Walygator"
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Dark Slate Gradient Overlay - Premium */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-sky-900/80 to-slate-900/90" />

                    {/* Decorative Blur Elements */}
                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
                        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-[120px] bg-orange-400" />
                    </div>
                    <div className="absolute bottom-0 left-0 w-1/2 h-full opacity-20 pointer-events-none">
                        <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full blur-[150px] bg-sky-500" />
                    </div>
                </div>

                <div className="container-padded relative z-10 text-center">
                    <div className="inline-block backdrop-blur-md bg-white/10 rounded-full px-6 py-2 border border-white/20 shadow-xl mb-8">
                        <span className="text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse"></span>
                            Saison 2026
                        </span>
                    </div>

                    <h1 className="font-display font-black text-5xl md:text-7xl text-white mb-6 tracking-tight drop-shadow-2xl">
                        NOS <span className="text-white drop-shadow-2xl">TARIFS</span>
                    </h1>

                    <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-2xl mx-auto shadow-2xl">
                        <p className="text-white/90 text-lg md:text-xl font-medium leading-relaxed">
                            Préparez votre visite dès maintenant et profitez de nos meilleures offres en ligne.
                        </p>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
                    <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" className="fill-[var(--color-neutral)]"></path>
                    </svg>
                </div>
            </section>

            {/* Main Content */}
            <div className="container-padded py-20 pb-32">

                <div className="text-center mb-16">
                    <h2 className="font-display font-black text-3xl md:text-4xl text-[var(--color-dark-blue)] uppercase tracking-wide mb-4">
                        CHOISISSEZ VOTRE AVENTURE
                    </h2>
                    <div className="w-24 h-1.5 bg-[var(--color-primary)] mx-auto rounded-full opacity-20"></div>
                </div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto mb-24 items-start">

                    {/* Billet Liberté */}
                    <PricingCard
                        title="BILLET LIBERTÉ"
                        subtitle="Accès 1 Jour"
                        items={[
                            { label: "Adulte", price: "30€" },
                            { label: "Enfant", price: "25€" }
                        ]}
                        ctaText="Je réserve"
                    />

                    {/* Billet 2 Parcs - Highlighted */}
                    <PricingCard
                        title="BILLET 2 PARCS"
                        subtitle="Walygator + Aqualand"
                        items={[
                            { label: "Adulte", price: "42€", sublabel: "Au lieu de 48€" },
                            { label: "Enfant", price: "33€", sublabel: "Au lieu de 38€" }
                        ]}
                        ctaText="J'en profite"
                        highlight={true}
                    />

                    {/* Pass 2 Parcs */}
                    <PricingCard
                        title="PASS 2 PARCS"
                        subtitle="Saison 2026 Illimitée"
                        items={[
                            { label: "Tarif Unique", sublabel: "(dès 4 ans)", price: "110€" }
                        ]}
                        ctaText="Commander"
                    />

                    {/* Pass Sensations */}
                    <PricingCard
                        title="PASS SENSATIONS"
                        subtitle="Aventuriers"
                        items={[
                            { label: "Tarif Unique", sublabel: "(dès 4 ans)", price: "90€" }
                        ]}
                        ctaText="Commander"
                    />
                </div>

                {/* Accordions Section */}
                <div className="max-w-4xl mx-auto grid gap-8">
                    <div className="text-center mb-4">
                        <h3 className="font-display font-bold text-2xl text-[var(--color-text)] uppercase tracking-wide">
                            Informations Complémentaires
                        </h3>
                    </div>

                    <Accordion title="AUTRES TARIFS">
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <h4 className="font-display font-black text-[var(--color-primary)] text-xl mb-3">Séniors</h4>
                                    <div className="flex justify-between items-baseline mb-2 border-b border-gray-50 pb-2">
                                        <span className="text-gray-500 font-bold text-sm uppercase tracking-wide">Basse saison</span>
                                        <span className="font-black text-2xl text-gray-800">25€</span>
                                    </div>
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-gray-500 font-bold text-sm uppercase tracking-wide">Haute saison</span>
                                        <span className="font-black text-2xl text-gray-800">29€</span>
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-3 font-bold uppercase tracking-wide text-right">
                                        À partir du 13 Juin
                                    </p>
                                </div>

                                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <h4 className="font-display font-black text-[var(--color-primary)] text-xl mb-3">CMI / Parking</h4>
                                    <div className="flex justify-between items-baseline mb-2 border-b border-gray-50 pb-2">
                                        <span className="text-gray-500 font-bold text-sm uppercase tracking-wide">Basse saison</span>
                                        <span className="font-black text-2xl text-gray-800">24€</span>
                                    </div>
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-gray-500 font-bold text-sm uppercase tracking-wide">Haute saison</span>
                                        <span className="font-black text-2xl text-gray-800">28€</span>
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-3 font-bold uppercase tracking-wide text-right">
                                        À partir du 14 Juin
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-4">
                                <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        <strong>Gratuité</strong> pour les personnes titulaires d&apos;une carte d&apos;invalidité (≥ 80%) et les femmes enceintes (sur justificatif).
                                    </p>
                                </div>

                                <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        Les tarifs peuvent varier selon la saison (Haute Saison, Walloween).
                                    </p>
                                </div>
                            </div>

                            <p className="text-center text-xs text-gray-400 mt-4 font-medium uppercase tracking-wide">
                                Plus d&apos;infos sur la billetterie en ligne
                            </p>
                        </div>
                    </Accordion>

                    <Accordion title="MODES DE RÈGLEMENT ACCEPTÉS">
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Methodes Acceptées */}
                            <div className="space-y-4">
                                <h4 className="flex items-center gap-2 font-display font-bold text-green-600 uppercase tracking-wide text-sm border-b border-green-100 pb-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    Moyens de paiement acceptés
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                            <CreditCard className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-bold text-gray-800">Carte Bancaire</span>
                                            <span className="text-xs text-gray-400">Visa, Mastercard, Sans contact</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                            <Banknote className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-bold text-gray-800">Espèces</span>
                                            <span className="text-xs text-gray-400">Euros uniquement</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                            <Ticket className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-bold text-gray-800">Chèques Vacances</span>
                                            <span className="text-xs text-gray-400">ANCV (Format papier)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Refusés & Attention */}
                            <div className="space-y-4">
                                <h4 className="flex items-center gap-2 font-display font-bold text-red-500 uppercase tracking-wide text-sm border-b border-red-50 pb-2">
                                    <Ban className="w-4 h-4" />
                                    Non acceptés sur le parc
                                </h4>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-3 text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 opacity-75">
                                        <span className="text-red-400 text-lg">×</span>
                                        Chèques bancaires
                                    </li>
                                    <li className="flex items-center gap-3 text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 opacity-75">
                                        <span className="text-red-400 text-lg">×</span>
                                        Tickets Restaurant
                                    </li>
                                    <li className="flex items-center gap-3 text-gray-600 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 opacity-75">
                                        <span className="text-red-400 text-lg">×</span>
                                        American Express
                                    </li>
                                </ul>

                                <div className="mt-4 bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-3 text-sm text-orange-800">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0 text-orange-600" />
                                    <p>
                                        Les chèques bancaires sont acceptés <strong>uniquement</strong> pour les sociétés et associations sur présentation d&apos;un Kbis.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Accordion>
                </div>

                {/* FAQ Link / Help */}
                <div className="mt-24 text-center">
                    <div className="inline-flex items-center gap-2 text-gray-400 hover:text-[var(--color-primary)] transition-colors cursor-pointer group">
                        <span className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-xl group-hover:scale-110 transition-transform">?</span>
                        <span className="font-bold text-sm uppercase tracking-wider">Une question ? Consultez la FAQ</span>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
