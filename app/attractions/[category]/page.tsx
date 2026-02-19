import { notFound } from "next/navigation";
import Image from "next/image";
import { attractions } from "../../lib/attractions";
import { categoryMap, getUniverseTheme, type UniverseKey } from "../../lib/universe-theme";
import AttractionCard from "../../components/AttractionCard";
import AttractionFilter from "../../components/AttractionFilter";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export function generateStaticParams() {
    return [
        { category: 'mecaniques' },
        { category: 'mecaniques-v2' },
        { category: 'aquatiques' },
    ];
}

export default async function CategoryPage({
    params,
    searchParams,
}: {
    params: Promise<{ category: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const { category } = await params;
    const resolvedSearchParams = await searchParams;
    const filter = (resolvedSearchParams.filter as string) || "all";

    const categoryKey = categoryMap[category];

    if (!categoryKey) {
        notFound();
    }

    const theme = getUniverseTheme(categoryKey);
    const allItems = attractions[categoryKey];

    // Filter Logic
    const items = allItems.filter((item) => {
        if (filter === "all") return true;

        if (categoryKey === "mechanical") {
            if (filter === "frissons") return item.intensity === "Extrême";
            if (filter === "famille") return item.intensity === "Familial" || item.intensity === "Modéré";
            if (filter === "enfants") return item.intensity === "Familial";
            if (filter === "spectacles") return item.category.toLowerCase().includes("spectacle");
        }

        if (categoryKey === "aquatic") {
            if (filter === "sensations") return item.intensity === "Extrême";
            if (filter === "famille") return item.intensity === "Familial" || item.intensity === "Modéré";
            if (filter === "enfants") return item.intensity === "Familial";
            if (filter === "detente") return item.intensity === "Familial" && item.category !== "Toboggan";
        }

        return true;
    });

    return (
        <main className={`min-h-screen bg-white ${theme.themeClass}`}>
            <Header />

            {/* Enhanced Hero with Universe-Themed Background */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={categoryKey === 'aquatic'
                            ? '/images/Walygator-SO-ete-2024_1920px_0107.jpg'
                            : '/images/Walygator-SO-ete-2024_1920px_0034.jpg'
                        }
                        alt={theme.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Unified green overlay (shared across all universes) */}
                    <div className="absolute inset-0 bg-[#02664b]/55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02664b]/90 via-[#02664b]/30 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-bl from-[#FFD700]/10 via-transparent to-transparent" />

                    {/* Decorative blur */}
                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
                        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-[120px] bg-orange-400" />
                    </div>
                </div>

                {/* Content with Glassmorphism */}
                <div className="container-padded relative z-10">
                    <div className="backdrop-blur-sm bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl max-w-4xl">
                        <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-4 drop-shadow-lg">
                            {theme.title}
                        </h1>
                        <p className="text-lg md:text-xl text-white/95 max-w-2xl leading-relaxed drop-shadow-md">
                            {theme.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Filter Section */}
            <section className="pt-12 pb-4 container-padded">
                <AttractionFilter variant={categoryKey} />
            </section>

            {/* Content Grid */}
            <section className="pb-20 pt-4">
                <div className="container-padded">
                    <div className="space-y-6 max-w-3xl mx-auto">
                        {items.length > 0 ? (
                            items.map((attr) => (
                                <AttractionCard key={attr.id} attraction={attr} variant={categoryKey} />
                            ))
                        ) : (
                            <div className="text-center py-12 text-gray-500">
                                <p className="text-xl">Aucune attraction ne correspond à ce filtre.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer variant={categoryKey === 'aquatic' ? 'aquatic' : 'mechanical'} />
        </main>
    );
}
