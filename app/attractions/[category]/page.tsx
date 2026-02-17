import { notFound } from "next/navigation";
import Image from "next/image";
import { attractions } from "../../lib/attractions";
import AttractionCard from "../../components/AttractionCard";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

// Map URL params to keys
const categoryMap: Record<string, "mechanical" | "aquatic"> = {
    "mecaniques": "mechanical",
    "mecaniques-v2": "mechanical", // Variant with Green Gradient
    "acuaticas": "aquatic", // Handle potential spanish input 
    "aquatiques": "aquatic"
};

const categoryTitles: Record<"mechanical" | "aquatic", string> = {
    mechanical: "Attractions Mécaniques",
    aquatic: "Attractions Aquatiques"
};

const categoryDescriptions: Record<"mechanical" | "aquatic", string> = {
    mechanical: "Des montagnes russes aux chaises volantes, découvrez nos attractions pour tous les goûts et tous les âges.",
    aquatic: "Plongez dans l'aventure avec nos toboggans, piscines à vagues et rivières sauvages."
};

export function generateStaticParams() {
    return [
        { category: 'mecaniques' },
        { category: 'mecaniques-v2' },
        { category: 'aquatiques' },
    ];
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryKey = categoryMap[category];

    if (!categoryKey) {
        notFound();
    }

    const title = categoryTitles[categoryKey];
    const description = categoryDescriptions[categoryKey];
    const items = attractions[categoryKey];

    // Determine gradient based on category variant
    const getGradient = () => {
        if (category === 'aquatiques') {
            // Blue Aquatic Theme
            return 'bg-gradient-to-br from-[var(--aquatic-dark)]/90 via-[var(--aquatic-dark)]/85 to-[var(--aquatic-light)]/90';
        }

        // Walygator Green Theme (Default for Mechanical)
        return 'bg-gradient-to-br from-[var(--mechanical-dark)]/90 via-[var(--mechanical-mid)]/85 to-[var(--mechanical-light)]/90';
    };

    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Enhanced Hero with Background Image */}
            <section className="relative pt-32 pb-16 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={categoryKey === 'aquatic'
                            ? '/images/Walygator-SO-ete-2024_1920px_0107.jpg'
                            : '/images/Walygator-SO-ete-2024_1920px_0034.jpg'
                        }
                        alt={title}
                        fill
                        className="object-cover"
                        priority
                    />
                    {/* Gradient Overlay for Readability */}
                    <div className={`absolute inset-0 ${getGradient()}`} />

                    {/* Decorative Blur Elements */}
                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none">
                        <div className={`absolute -top-20 -right-20 w-96 h-96 rounded-full blur-[120px] ${categoryKey === 'aquatic' ? 'bg-cyan-400' : 'bg-orange-400'
                            }`} />
                    </div>
                </div>

                {/* Content with Glassmorphism */}
                <div className="container-padded relative z-10">
                    <div className="backdrop-blur-sm bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl max-w-4xl">
                        <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-4 drop-shadow-lg">
                            {title}
                        </h1>
                        <p className="text-lg md:text-xl text-white/95 max-w-2xl leading-relaxed drop-shadow-md">
                            {description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Content Grid */}
            <section className="py-20">
                <div className="container-padded">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {items.map((attr) => (
                            <AttractionCard key={attr.id} attraction={attr} />
                        ))}
                    </div>
                </div>
            </section>

            <Footer variant={categoryKey === 'aquatic' ? 'aquatic' : 'mechanical'} />
        </main>
    );
}
