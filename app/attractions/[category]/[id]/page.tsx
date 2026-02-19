import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { attractions } from "../../../lib/attractions";
import { categoryMap, getUniverseTheme, getUrlCategory } from "../../../lib/universe-theme";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Button from "../../../components/ui/Button";

export function generateStaticParams() {
    const params = [];

    for (const [categoryKey, attractionList] of Object.entries(attractions)) {
        const urlCategory = categoryKey === 'mechanical' ? 'mecaniques' : 'aquatiques';
        for (const attraction of attractionList) {
            params.push({
                category: urlCategory,
                id: attraction.id
            });

            if (categoryKey === 'mechanical') {
                params.push({
                    category: 'mecaniques-v2',
                    id: attraction.id
                });
            }
        }
    }

    return params;
}

export default async function AttractionPage({
    params
}: {
    params: Promise<{ category: string; id: string }>
}) {
    const { category, id } = await params;
    const categoryKey = categoryMap[category];

    if (!categoryKey) {
        notFound();
    }

    const theme = getUniverseTheme(categoryKey);

    // Find the attraction
    const attraction = attractions[categoryKey].find(attr => attr.id === id);

    if (!attraction) {
        notFound();
    }

    // Intensity badge gradient
    const intensityBadgeColor = "from-[var(--cta-orange)] to-[var(--cta-yellow)]";

    // Find related attractions
    const allAttractions = [...attractions.mechanical, ...attractions.aquatic];
    const relatedAttractions = attraction.details?.relatedIds
        ? attraction.details.relatedIds
            .map(rid => allAttractions.find(a => a.id === rid))
            .filter(Boolean)
        : [];

    return (
        <main className={`min-h-screen bg-white ${theme.themeClass}`}>
            <Header />

            {/* Hero */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={attraction.image}
                        alt={attraction.name}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Unified green overlay (shared across all universes) */}
                    <div className="absolute inset-0 bg-[#02664b]/55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02664b]/90 via-[#02664b]/30 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-bl from-[#FFD700]/10 via-transparent to-transparent" />
                </div>

                <div className="container-padded relative z-10">
                    {/* Breadcrumb */}
                    <div className="mb-6">
                        <Link
                            href={`/attractions/${category}`}
                            className="text-white/80 hover:text-white text-sm font-bold uppercase tracking-wide transition-colors flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                            Retour à {theme.title}
                        </Link>
                    </div>

                    {/* Title */}
                    <h1 className="font-display font-black text-4xl md:text-6xl lg:text-7xl text-white mb-6 drop-shadow-lg max-w-3xl">
                        {attraction.name}
                    </h1>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-3">
                        <div className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${intensityBadgeColor} rounded-full shadow-lg`}>
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg>
                            <span className="text-white font-bold text-sm">{attraction.intensity}</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                            <span className="text-white font-bold text-sm">Taille: {attraction.heightInv}</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                            <span className="text-white font-bold text-sm">{attraction.category}</span>
                        </div>
                    </div>

                    {/* Hero CTA */}
                    <div className="mt-8">
                        <Button variant="cta" size="lg" className="shadow-2xl font-black">
                            🎟️ Réservez votre expédition
                        </Button>
                    </div>
                </div>
            </section>

            {/* Content Section: Two-column layout */}
            <section className="py-16 md:py-20">
                <div className="container-padded">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Left Column: Content Sections */}
                        <div className="lg:col-span-2 space-y-10">
                            {/* Short description */}
                            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-[var(--waly-orange)] pl-6">
                                {attraction.description}
                            </p>

                            {/* Dynamic Content Sections */}
                            {attraction.details?.sections.map((section, idx) => (
                                <div key={idx}>
                                    <h2 className="font-display font-black text-2xl md:text-3xl text-[var(--color-text-title)] mb-4">
                                        {section.title}
                                    </h2>
                                    <p className="text-gray-600 leading-relaxed text-base">
                                        {section.content}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Right Column: Sticky Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-28 space-y-6">
                                {/* Quick Facts Card */}
                                {attraction.details?.quickFacts && attraction.details.quickFacts.length > 0 && (
                                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 border border-gray-100 shadow-lg">
                                        <h3 className="font-display font-black text-xl mb-5 text-[var(--color-text-title)]">
                                            En bref
                                        </h3>
                                        <div className="space-y-4">
                                            {attraction.details.quickFacts.map((fact, idx) => (
                                                <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                                                    <span className="text-gray-500 text-sm font-medium">{fact.label}</span>
                                                    <span className="text-[var(--color-text-title)] font-bold text-sm">{fact.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Sidebar CTA — Universe-themed gradient */}
                                <div
                                    className="rounded-3xl p-6 text-center shadow-lg"
                                    style={{
                                        background: `linear-gradient(to bottom right, ${theme.sidebarGradientFrom}, ${theme.sidebarGradientTo})`
                                    }}
                                >
                                    <h3 className="font-display font-bold text-xl text-white mb-3">
                                        Prêt pour l&apos;aventure ?
                                    </h3>
                                    <p className="text-white/80 text-sm mb-5">
                                        Réservez maintenant et vivez une expérience inoubliable !
                                    </p>
                                    <Button variant="cta" className="w-full shadow-xl">
                                        🎟️ Acheter des Billets
                                    </Button>
                                </div>

                                {/* Experience highlights — Universe-themed icons */}
                                <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 border border-gray-100 shadow-lg">
                                    <h3 className="font-display font-black text-xl mb-5 text-[var(--color-text-title)]">
                                        L&apos;expérience
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <svg className={`w-5 h-5 ${theme.iconColor} mt-0.5 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span className="text-gray-600 text-sm">Sensations {attraction.intensity.toLowerCase()}</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <svg className={`w-5 h-5 ${theme.iconColor} mt-0.5 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span className="text-gray-600 text-sm">Accessible {attraction.heightInv === "Aucune" ? "à tous" : `dès ${attraction.heightInv}`}</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <svg className={`w-5 h-5 ${theme.iconColor} mt-0.5 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span className="text-gray-600 text-sm">Sécurité maximale garantie</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Attractions */}
            {relatedAttractions.length > 0 && (
                <section className="py-16 bg-gray-50">
                    <div className="container-padded">
                        <h2 className="font-display font-black text-3xl md:text-4xl text-[var(--color-text-title)] mb-10 text-center">
                            Vous allez également adorer...
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {relatedAttractions.map((related) => {
                                if (!related) return null;
                                const relatedCategory = attractions.mechanical.find(a => a.id === related.id)
                                    ? 'mecaniques'
                                    : 'aquatiques';
                                return (
                                    <Link
                                        key={related.id}
                                        href={`/attractions/${relatedCategory}/${related.id}`}
                                        className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <div className="aspect-[4/3] relative">
                                            <Image
                                                src={related.image}
                                                alt={related.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                        </div>
                                        <div className="absolute bottom-0 left-0 right-0 p-5">
                                            <h3 className="font-display font-black text-xl text-white drop-shadow-lg">
                                                {related.name}
                                            </h3>
                                            <span className="text-white/80 text-sm font-medium">{related.category}</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            <Footer variant={categoryKey === 'aquatic' ? 'aquatic' : 'mechanical'} />
        </main>
    );
}
