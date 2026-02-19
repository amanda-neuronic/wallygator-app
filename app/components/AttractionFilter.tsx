"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { type UniverseKey, getUniverseTheme } from "../lib/universe-theme";

interface AttractionFilterProps {
    variant: UniverseKey;
}

const FILTERS: Record<UniverseKey, { label: string; value: string }[]> = {
    mechanical: [
        { label: "Toutes", value: "all" },
        { label: "Frissons", value: "frissons" },
        { label: "Famille", value: "famille" },
        { label: "Spectacles", value: "spectacles" },
    ],
    aquatic: [
        { label: "Toutes", value: "all" },
        { label: "Famille", value: "famille" },
        { label: "Sensations", value: "sensations" },
        { label: "Détente", value: "detente" },
    ],
};

export default function AttractionFilter({ variant }: AttractionFilterProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentFilter = searchParams.get("filter") || "all";

    const theme = getUniverseTheme(variant);
    const filters = FILTERS[variant];

    const handleFilterClick = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value === "all") {
            params.delete("filter");
        } else {
            params.set("filter", value);
        }
        router.push(`?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="flex flex-wrap justify-center gap-3 mb-10">
            {filters.map((filter) => {
                const isActive = currentFilter === filter.value || (filter.value === 'all' && !currentFilter);

                return (
                    <button
                        key={filter.value}
                        onClick={() => handleFilterClick(filter.value)}
                        className={`
              px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform
              ${isActive
                                ? `${theme.filterActiveClass} scale-105`
                                : `bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:-translate-y-0.5`
                            }
            `}
                    >
                        {filter.label}
                    </button>
                );
            })}
        </div>
    );
}
