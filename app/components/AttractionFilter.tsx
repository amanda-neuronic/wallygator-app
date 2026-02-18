"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface AttractionFilterProps {
    variant: "mechanical" | "aquatic";
}

const FILTERS = {
    mechanical: [
        { label: "Toutes", value: "all" },
        { label: "Frissons", value: "frissons" },
        { label: "Famille", value: "famille" },
        { label: "Enfants", value: "enfants" },
        { label: "Spectacles", value: "spectacles" },
    ],
    aquatic: [
        { label: "Toutes", value: "all" },
        { label: "Famille", value: "famille" },
        { label: "Sensations", value: "sensations" },
        { label: "Enfants", value: "enfants" },
        { label: "Détente", value: "detente" },
    ],
};

export default function AttractionFilter({ variant }: AttractionFilterProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentFilter = searchParams.get("filter") || "all";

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

    // Determine active styles based on variant
    const getActiveStyle = () => {
        if (variant === "aquatic") {
            return "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md border-transparent";
        }
        // Mechanical (Green)
        return "bg-gradient-to-r from-lime-500 to-green-600 text-white shadow-md border-transparent";
    };

    const getInactiveStyle = () => {
        return "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300";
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
                                ? `${getActiveStyle()} scale-105`
                                : `${getInactiveStyle()} hover:-translate-y-0.5`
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
