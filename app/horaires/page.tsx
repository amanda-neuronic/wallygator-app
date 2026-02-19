import Header from "../components/Header";
import Footer from "../components/Footer";
import ScheduleCalendar from "../components/ScheduleCalendar";
import Image from "next/image";
import Link from "next/link";
import { seasonPeriods } from "../lib/schedule";
import { Clock, AlertCircle, FerrisWheel, Ticket, TriangleAlert } from "lucide-react";

export default function HorairesPage() {
    return (
        <main className="min-h-screen bg-[var(--color-surface-base)]">
            <Header />

            {/* ── Hero ── compact, visual, mobile-optimized */}
            <section className="relative pt-28 pb-20 md:pt-32 md:pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/Walygator-SO-ete-2024_1920px_0538.jpg"
                        alt="Horaires Walygator"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-[#02664b]/55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02664b]/90 via-[#02664b]/30 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                </div>

                <div className="container-padded relative z-10 text-center">
                    <h1 className="font-display font-black text-4xl md:text-7xl text-white mb-4 tracking-tight drop-shadow-2xl">
                        HORAIRES
                    </h1>
                    <p className="text-white/80 text-base md:text-lg max-w-md mx-auto leading-relaxed">
                        Consultez les horaires des deux parcs et planifiez votre journée.
                    </p>
                </div>

                {/* Wave */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
                    <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" className="fill-[var(--color-surface-base)]" />
                    </svg>
                </div>
            </section>

            {/* ── Content ── mobile-first vertical stack */}
            <div className="container-padded py-8 pb-20 space-y-8 max-w-xl mx-auto lg:max-w-5xl">

                {/* Calendar — full width on mobile, 2/3 on desktop */}
                <div className="lg:grid lg:grid-cols-5 lg:gap-10">
                    <div className="lg:col-span-3">
                        <ScheduleCalendar />
                    </div>

                    {/* Sidebar — stacks below on mobile */}
                    <div className="lg:col-span-2 mt-8 lg:mt-0 space-y-5">

                        {/* Season overview */}
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                            <h3 className="px-5 py-3.5 text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                                Saisons 2026
                            </h3>
                            <div className="divide-y divide-gray-50">
                                {seasonPeriods.map((p) => (
                                    <div key={p.name} className="px-5 py-3.5">
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="font-bold text-sm text-[var(--color-text-title)]">{p.name}</span>
                                            <span className="text-[11px] text-gray-400 font-medium">
                                                {new Date(p.startDate).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                                                {" – "}
                                                {new Date(p.endDate).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {p.mechanical ? (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[var(--waly-green-mid)]/10 text-[var(--waly-green-dark)] px-2.5 py-1 rounded-full">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--waly-green-mid)]" />
                                                    {p.mechanical.open}–{p.mechanical.close} · {p.mechanical.days}
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-300 px-2.5 py-1 rounded-full bg-gray-50">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />Attractions fermé
                                                </span>
                                            )}
                                            {p.aquatic ? (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[var(--aqua-blue-light)]/10 text-[var(--aqua-blue-dark)] px-2.5 py-1 rounded-full">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--aqua-blue-light)]" />
                                                    {p.aquatic.open}–{p.aquatic.close} · {p.aquatic.days}
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-300 px-2.5 py-1 rounded-full bg-gray-50">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-200" />Aquatique fermé
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bon à savoir */}
                        <div className="bg-gradient-to-br from-[var(--waly-green-dark)] to-[var(--waly-green-mid)] rounded-2xl p-5 text-white shadow-lg">
                            <div className="flex items-center gap-2 mb-3">
                                <Clock className="w-5 h-5 opacity-80" />
                                <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">Bon à savoir</span>
                            </div>
                            <ul className="space-y-2 text-sm leading-relaxed text-white/90">
                                <li className="flex items-center gap-2"><FerrisWheel className="w-4 h-4 text-white/70 shrink-0" /> Attractions ferment <strong className="ml-1">30 min</strong>&nbsp;avant le parc</li>
                                <li className="flex items-center gap-2"><Ticket className="w-4 h-4 text-white/70 shrink-0" /> Caisses ouvrent <strong className="ml-1">30 min</strong>&nbsp;avant</li>
                                <li className="flex items-center gap-2"><TriangleAlert className="w-4 h-4 text-white/70 shrink-0" /> Horaires susceptibles de modification</li>
                            </ul>
                        </div>

                        {/* Weather notice */}
                        <div className="bg-orange-50 rounded-2xl p-4 flex gap-3 border border-orange-100">
                            <AlertCircle className="w-5 h-5 text-[var(--waly-orange)] shrink-0 mt-0.5" />
                            <p className="text-xs text-orange-800 leading-relaxed">
                                En cas de météo exceptionnelle, certaines attractions peuvent être temporairement fermées.
                            </p>
                        </div>

                        {/* CTA */}
                        <Link
                            href="/tarifs"
                            className="block bg-gradient-to-r from-[var(--waly-orange)] to-[var(--waly-yellow)] rounded-2xl py-4 text-center shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
                        >
                            <span className="font-bold text-white text-sm uppercase tracking-wider drop-shadow-md flex items-center justify-center gap-2">
                                <Ticket className="w-4 h-4" /> Réserver mes billets
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
