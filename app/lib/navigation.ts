import type { LucideIcon } from "lucide-react";
import {
    FerrisWheel,
    PartyPopper,
    UtensilsCrossed,
    HelpCircle,
    Droplets,
    Waves,
    ClipboardList,
    GlassWater,
    CalendarDays,
    Map,
    MapPin,
    Ticket,
    Hotel,
} from "lucide-react";

export interface NavSubItem {
    name: string;
    href: string;
    icon: LucideIcon;
    description?: string;
}

export interface NavSection {
    /** Top-level label shown in the header bar */
    name: string;
    /** Optional anchor if the top-level label itself is clickable */
    href?: string;
    /** Visual universe: determines accent color for the dropdown panel */
    universe: "attractions" | "aquatique" | "neutral";
    /** Submenu items rendered inside the dropdown */
    items: NavSubItem[];
}

// ─── Accent colors per universe ────────────────────────────
export const universeAccent: Record<NavSection["universe"], {
    border: string;
    bg: string;
    text: string;
    icon: string;
    mobileDivider: string;
}> = {
    attractions: {
        border: "border-l-[var(--waly-green-mid)]",
        bg: "bg-[var(--waly-green-dark)]/5",
        text: "text-[var(--waly-green-dark)]",
        icon: "text-[var(--waly-green-mid)]",
        mobileDivider: "bg-[var(--waly-green-mid)]",
    },
    aquatique: {
        border: "border-l-[var(--aqua-blue-dark)]",
        bg: "bg-[var(--aqua-blue-dark)]/5",
        text: "text-[var(--aqua-blue-dark)]",
        icon: "text-[var(--aqua-blue-light)]",
        mobileDivider: "bg-[var(--aqua-blue-dark)]",
    },
    neutral: {
        border: "border-l-gray-300",
        bg: "bg-gray-50",
        text: "text-gray-700",
        icon: "text-gray-500",
        mobileDivider: "bg-gray-300",
    },
};

// ─── Full navigation hierarchy ─────────────────────────────
export const mainNavigation: NavSection[] = [
    {
        name: "Parc Attractions",
        universe: "attractions",
        items: [
            {
                name: "Attractions",
                href: "/attractions/mecaniques",
                icon: FerrisWheel,
                description: "Toutes nos attractions mécaniques",
            },
            {
                name: "Temps Forts Saison",
                href: "#",
                icon: PartyPopper,
                description: "Événements et temps forts",
            },
            {
                name: "Services & Restauration",
                href: "#",
                icon: UtensilsCrossed,
                description: "Restaurants, boutiques et services",
            },
            {
                name: "Questions Fréquentes",
                href: "#faq",
                icon: HelpCircle,
                description: "FAQ du parc d'attractions",
            },
        ],
    },
    {
        name: "Parc Aquatique",
        universe: "aquatique",
        items: [
            {
                name: "Attractions",
                href: "/attractions/aquatiques",
                icon: Droplets,
                description: "Toboggans, piscines et rivières",
            },
            {
                name: "Temps Forts Saison",
                href: "#",
                icon: Waves,
                description: "Événements aquatiques",
            },
            {
                name: "Conditions d'accès",
                href: "#",
                icon: ClipboardList,
                description: "Règles et conditions",
            },
            {
                name: "Services & Restauration",
                href: "#",
                icon: GlassWater,
                description: "Restauration au bord de l'eau",
            },
            {
                name: "Questions Fréquentes",
                href: "#faq",
                icon: HelpCircle,
                description: "FAQ du parc aquatique",
            },
        ],
    },
    {
        name: "Préparer Ma Visite",
        universe: "neutral",
        items: [
            {
                name: "Calendrier d'ouverture",
                href: "/horaires",
                icon: CalendarDays,
                description: "Jours et horaires d'ouverture",
            },
            {
                name: "Plan du Parc",
                href: "#",
                icon: Map,
                description: "Carte interactive du parc",
            },
            {
                name: "Accès au Parc",
                href: "#footer",
                icon: MapPin,
                description: "Itinéraire, parking, transports",
            },
            {
                name: "Tarifs Caisse",
                href: "/tarifs",
                icon: Ticket,
                description: "Tous nos tarifs et offres",
            },
            {
                name: "Hébergement",
                href: "#",
                icon: Hotel,
                description: "Hôtels et hébergements partenaires",
            },
        ],
    },
    {
        name: "FAQ",
        universe: "neutral",
        items: [
            {
                name: "Parc Attractions",
                href: "#faq",
                icon: FerrisWheel,
                description: "Questions sur les attractions mécaniques",
            },
            {
                name: "Parc Aquatique",
                href: "#faq",
                icon: Droplets,
                description: "Questions sur le parc aquatique",
            },
        ],
    },
];
