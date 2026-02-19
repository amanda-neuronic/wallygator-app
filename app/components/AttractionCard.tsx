import Image from "next/image";
import Link from "next/link";
import { Attraction } from "../lib/attractions";
import { type UniverseKey, getUniverseTheme } from "../lib/universe-theme";

interface AttractionCardProps {
    attraction: Attraction;
    variant?: UniverseKey;
}

export default function AttractionCard({ attraction, variant }: AttractionCardProps) {
    // Determine category from attraction id prefix
    const category = attraction.id.startsWith('aqua') ? 'aquatiques' : 'mecaniques';
    const universeKey: UniverseKey = variant || (attraction.id.startsWith('aqua') ? 'aquatic' : 'mechanical');
    const theme = getUniverseTheme(universeKey);

    return (
        <Link
            href={`/attractions/${category}/${attraction.id}`}
            className="card-base group overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 bg-white rounded-3xl flex flex-col sm:flex-row h-full border-0"
        >
            {/* Image — full-width on mobile, fixed width on sm+ */}
            <div className="relative h-48 sm:h-auto sm:w-56 md:w-64 w-full overflow-hidden bg-gray-100 shrink-0 rounded-t-3xl sm:rounded-l-3xl sm:rounded-tr-none">
                <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 sm:absolute sm:inset-0"
                    loading="lazy"
                />
            </div>

            {/* Content Body */}
            <div className="p-4 md:p-6 flex flex-col justify-between grow">
                <div className="mb-3">
                    <span className={`text-xs font-bold uppercase tracking-widest ${theme.cardAccentText} mb-2 block`}>
                        {attraction.category}
                    </span>
                    <h3 className={`text-xl md:text-2xl font-display font-black text-[var(--color-text-title)] leading-tight mb-2 ${theme.cardAccentHover} transition-colors`}>
                        {attraction.name}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                        {attraction.description}
                    </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100 mt-auto">
                    <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
                        <svg className={`w-5 h-5 ${theme.cardIconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        <span>Taille: <strong className="text-gray-700">{attraction.heightInv}</strong></span>
                    </div>
                    <span className={`${theme.cardAccentText} font-bold flex items-center gap-1 group-hover:gap-2 transition-all`}>
                        Voir plus
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </span>
                </div>
            </div>
        </Link>
    );
}
