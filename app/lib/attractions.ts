export interface Attraction {
    id: string;
    name: string;
    category: string;
    intensity: "Extrême" | "Modéré" | "Familial";
    heightInv: string;
    image: string;
    description: string;
}

export const attractions: Record<"mechanical" | "aquatic", Attraction[]> = {
    mechanical: [
        {
            id: "mech-1",
            name: "Hypernova Blast",
            category: "Montagnes Russes",
            intensity: "Extrême",
            heightInv: "+140cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0034.jpg",
            description: "L'inversé le plus long d'Europe. 1200m de pure adrénaline."
        },
        {
            id: "mech-2",
            name: "Sky Soarer",
            category: "Chaises Volantes",
            intensity: "Familial",
            heightInv: "+110cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0191.jpg",
            description: "Volez au-dessus du parc et profitez d'une vue imprenable."
        },
        {
            id: "mech-3",
            name: "Turbo Drop",
            category: "Chute Libre",
            intensity: "Extrême",
            heightInv: "+130cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0538.jpg",
            description: "Une chute libre vertigineuse pour les amateurs de sensations."
        },
    ],
    aquatic: [
        {
            id: "aqua-1",
            name: "Tsunami Splash",
            category: "Grand Plouf",
            intensity: "Modéré",
            heightInv: "+120cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0107.jpg",
            description: "Une vague géante pour se rafraîchir en famille."
        },
        {
            id: "aqua-2",
            name: "River Rafters",
            category: "Rivière Rapide",
            intensity: "Familial",
            heightInv: "Aucune",
            image: "/images/Walygator-SO-ete-2024_1920px_0034.jpg",
            description: "Laissez-vous porter par le courant de notre rivière sauvage."
        },
        {
            id: "aqua-3",
            name: "Aqua Loop",
            category: "Toboggan",
            intensity: "Extrême",
            heightInv: "+130cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0191.jpg",
            description: "Des glissades à toute vitesse pour les plus téméraires."
        },
    ],
};
