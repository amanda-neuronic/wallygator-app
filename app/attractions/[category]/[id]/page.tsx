import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { attractions } from "../../../lib/attractions";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Button from "../../../components/ui/Button";

// Map URL params to keys
const categoryMap: Record<string, "mechanical" | "aquatic"> = {
    "mecaniques": "mechanical",
    "mecaniques-v2": "mechanical",
    "acuaticas": "aquatic",
    "aquatiques": "aquatic"
};

const categoryTitles: Record<"mechanical" | "aquatic", string> = {
    mechanical: "Attractions Mécaniques",
    aquatic: "Attractions Aquatiques"
};

export function generateStaticParams() {
    const params = [];

    // Generate params for all attractions
    for (const [categoryKey, attractionList] of Object.entries(attractions)) {
        // Base categories
        const urlCategory = categoryKey === 'mechanical' ? 'mecaniques' : 'aquatiques';
        for (const attraction of attractionList) {
            params.push({
                category: urlCategory,
                id: attraction.id
            });

            // Add variant param for mechanical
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

    // Find the attraction
    const attraction = attractions[categoryKey].find(attr => attr.id === id);

    if (!attraction) {
        notFound();
    }

    const categoryTitle = categoryTitles[categoryKey];

    // Determine gradient based on category variant
    const getGradient = () => {
        if (categoryKey === 'aquatic') {
            // Blue Aquatic Theme
            return 'bg-gradient-to-br from-[var(--aquatic-dark)]/90 via-[var(--aquatic-dark)]/85 to-[var(--aquatic-light)]/90';
        }

        // Walygator Green Theme (Default for Mechanical)
        return 'bg-gradient-to-br from-[var(--mechanical-dark)]/90 via-[var(--mechanical-mid)]/85 to-[var(--mechanical-light)]/90';
    };

    // Universe-specific colors for CTA section and icons
    const getUniverseColors = () => {
        if (categoryKey === 'aquatic') {
            return {
                gradientFrom: 'var(--aquatic-dark)',
                gradientTo: 'var(--aquatic-light)',
                iconColor: 'text-blue-600'
            };
        }
        return {
            gradientFrom: 'var(--mechanical-dark)',
            gradientTo: 'var(--mechanical-mid)',
            iconColor: 'text-[var(--mechanical-dark)]'
        };
    };

    const universeColors = getUniverseColors();

    // Intensity badge - USA DEGRADADO CTA (funciona en ambos universos)
    const intensityBadgeColor = "from-[var(--cta-orange)] to-[var(--cta-yellow)]";

    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Compact Hero with Background Image */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={attraction.image}
                        alt={attraction.name}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 ${getGradient()}`} />

                    {/* Decorative Blur */}
                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
                        <div className={`absolute -top-20 -right-20 w-96 h-96 rounded-full blur-[120px] ${categoryKey === 'aquatic' ? 'bg-cyan-400' : 'bg-orange-400'}`} />
                    </div>
                </div>

                {/* Content */}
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
                            Retour à {categoryTitle}
                        </Link>
                    </div>

                    <div className="backdrop-blur-sm bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl max-w-4xl">
                        {/* Category Badge */}
                        <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white font-bold text-sm uppercase tracking-wide mb-4">
                            {attraction.category}
                        </span>

                        <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-4 drop-shadow-lg">
                            {attraction.name}
                        </h1>

                        {/* Quick Info Badges */}
                        <div className="flex flex-wrap gap-3 mt-6">
                            {/* Intensity Badge */}
                            <div className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${intensityBadgeColor} rounded-full shadow-lg`}>
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                                <span className="text-white font-bold text-sm">{attraction.intensity}</span>
                            </div>

                            {/* Height Badge */}
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                </svg>
                                <span className="text-white font-bold text-sm">Taille: {attraction.heightInv}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Description Section */}
            <section className="py-16 md:py-20">
                <div className="container-padded">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-8 mb-12">
                            {/* Description Card */}
                            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 shadow-lg">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(to right, ${universeColors.gradientFrom}, ${universeColors.gradientTo})` }}>
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                    </div>
                                    <h2 className="font-display font-black text-2xl text-[var(--color-text)]">À propos</h2>
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    {attraction.description}
                                </p>
                            </div>

                            {/* Experience Card */}
                            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 shadow-lg">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-12 h-12 bg-gradient-to-r ${intensityBadgeColor} rounded-2xl flex items-center justify-center`}>
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                    </div>
                                    <h2 className="font-display font-black text-2xl text-[var(--color-text)]">L'expérience</h2>
                                </div>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <svg className={`w-5 h-5 ${universeColors.iconColor} mt-0.5 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span className="text-gray-600">Sensations {attraction.intensity.toLowerCase()}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className={`w-5 h-5 ${universeColors.iconColor} mt-0.5 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span className="text-gray-600">Accessible {attraction.heightInv === "Aucune" ? "à tous" : `à partir de ${attraction.heightInv}`}</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className={`w-5 h-5 ${universeColors.iconColor} mt-0.5 shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span className="text-gray-600">Sécurité maximale garantie</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* CTA Section - Universe Aware */}
                        <div className="rounded-3xl p-8 md:p-12 text-center shadow-2xl" style={{ background: `linear-gradient(to bottom right, ${universeColors.gradientFrom}, ${universeColors.gradientTo})` }}>
                            <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-4">
                                Prêt pour l'aventure ?
                            </h2>
                            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                                Réservez vos billets dès maintenant et vivez une expérience inoubliable au Walygator Parc !
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    variant="cta"
                                    size="lg"
                                    className="shadow-2xl font-black tracking-wide"
                                >
                                    🎟️ Acheter des Billets
                                </Button>
                                <Link href={`/attractions/${category}`}>
                                    <Button
                                        variant="secondary"
                                        size="lg"
                                        className="w-full bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30"
                                    >
                                        Voir toutes les attractions
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer variant={categoryKey === 'aquatic' ? 'aquatic' : 'mechanical'} />
        </main>
    );
}
