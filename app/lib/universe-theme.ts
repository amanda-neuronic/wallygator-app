/**
 * Centralized Universe Theme Configuration
 * ─────────────────────────────────────────
 * Single source of truth for all visual differentiation
 * between Parc Mécanique and Parc Aquatique.
 */

export type UniverseKey = "mechanical" | "aquatic";

export interface UniverseTheme {
    /** Display name for the universe */
    title: string;
    description: string;

    /** Filter pill active-state gradient class */
    filterActiveClass: string;

    /** Card accent color for category label, "Voir plus", and icons */
    cardAccentText: string;
    cardAccentHover: string;
    cardIconColor: string;

    /** Sidebar CTA gradient (inline style values) */
    sidebarGradientFrom: string;
    sidebarGradientTo: string;

    /** Icon color class for experience list checkmarks */
    iconColor: string;

    /** Theme scope class applied to <main> */
    themeClass: string;
}

export const universeThemes: Record<UniverseKey, UniverseTheme> = {
    mechanical: {
        title: "Attractions Mécaniques",
        description:
            "Des montagnes russes aux chaises volantes, découvrez nos attractions pour tous les goûts et tous les âges.",

        // Filters
        filterActiveClass:
            "bg-gradient-to-r from-[var(--waly-green-mid)] to-[var(--waly-green-dark)] text-white shadow-md border-transparent",

        // Cards
        cardAccentText: "text-[var(--waly-green-mid)]",
        cardAccentHover: "group-hover:text-[var(--waly-green-dark)]",
        cardIconColor: "text-[var(--waly-green-dark)]",

        // Sidebar CTA
        sidebarGradientFrom: "var(--waly-green-dark)",
        sidebarGradientTo: "var(--waly-green-mid)",

        // Icons
        iconColor: "text-[var(--waly-green-mid)]",

        themeClass: "theme-mechanical",
    },
    aquatic: {
        title: "Attractions Aquatiques",
        description:
            "Des montagnes russes aux chaises volantes, découvrez nos attractions pour tous les goûts et tous les âges.",

        // Filters
        filterActiveClass:
            "bg-gradient-to-r from-[var(--aqua-blue-light)] to-[var(--aqua-blue-dark)] text-white shadow-md border-transparent",

        // Cards
        cardAccentText: "text-[var(--aqua-blue-dark)]",
        cardAccentHover: "group-hover:text-[var(--aqua-blue-dark)]",
        cardIconColor: "text-[var(--aqua-blue-dark)]",

        // Sidebar CTA
        sidebarGradientFrom: "var(--aqua-blue-dark)",
        sidebarGradientTo: "var(--aqua-blue-light)",

        // Icons
        iconColor: "text-[var(--aqua-blue-dark)]",

        themeClass: "theme-aquatic",
    },
};

/** Helper to resolve a category URL param to a universe key */
export const categoryMap: Record<string, UniverseKey> = {
    mecaniques: "mechanical",
    "mecaniques-v2": "mechanical",
    acuaticas: "aquatic",
    aquatiques: "aquatic",
};

/** Helper to resolve a universe key back to a URL category */
export function getUrlCategory(key: UniverseKey): string {
    return key === "mechanical" ? "mecaniques" : "aquatiques";
}

/** Get theme for a given universe key */
export function getUniverseTheme(key: UniverseKey): UniverseTheme {
    return universeThemes[key];
}
