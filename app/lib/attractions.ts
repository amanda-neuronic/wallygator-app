export interface Attraction {
    id: string;
    name: string;
    category: string;
    intensity: "Extrême" | "Modéré" | "Familial";
    heightInv: string;
    image: string;
    description: string;
    /** Extended content for the single page */
    details?: {
        /** Long-form sections */
        sections: {
            title: string;
            content: string;
        }[];
        /** Quick facts (icon-label pairs) */
        quickFacts?: {
            label: string;
            value: string;
        }[];
        /** Related attraction IDs */
        relatedIds?: string[];
    };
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
            description: "L'inversé le plus long d'Europe. 1200m de pure adrénaline.",
            details: {
                sections: [
                    {
                        title: "Informations générales",
                        content: "Préparez-vous à vivre une expérience de montagnes russes hors du commun. Hypernova Blast est le parcours inversé le plus long d'Europe, avec 1200 mètres de rails qui vous feront traverser des loopings, des vrilles et des chutes vertigineuses à grande vitesse."
                    },
                    {
                        title: "Un maximum de sensations...",
                        content: "Avec des pointes de vitesse dépassant les 100 km/h et des forces G allant jusqu'à 4.5, Hypernova Blast est conçu pour les amateurs de sensations fortes. Chaque virage, chaque inversion est calculée pour maximiser l'adrénaline tout en garantissant une sécurité absolue."
                    }
                ],
                quickFacts: [
                    { label: "Vitesse max", value: "100 km/h" },
                    { label: "Durée", value: "2 min 30" },
                    { label: "Inversions", value: "5" }
                ],
                relatedIds: ["mech-2", "mech-3"]
            }
        },
        {
            id: "mech-2",
            name: "Sky Soarer",
            category: "Chaises Volantes",
            intensity: "Familial",
            heightInv: "+110cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0191.jpg",
            description: "Volez au-dessus du parc et profitez d'une vue imprenable.",
            details: {
                sections: [
                    {
                        title: "Informations générales",
                        content: "Prenez place dans nos chaises volantes et laissez-vous emporter dans un ballet aérien au-dessus du parc. Sky Soarer offre une expérience de vol unique, accessible à toute la famille."
                    }
                ],
                relatedIds: ["mech-1", "mech-3"]
            }
        },
        {
            id: "mech-3",
            name: "Chaises Volantes",
            category: "Chaises Volantes",
            intensity: "Familial",
            heightInv: "+110cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0538.jpg",
            description: "Envolez-vous dans les airs et profitez d'une vue panoramique sur l'ensemble du parc.",
            details: {
                sections: [
                    {
                        title: "Informations générales",
                        content: "Prenez place dans nos célèbres Chaises Volantes et laissez-vous emporter par le vent ! Cette attraction familiale vous invite à vous envoler doucement au-dessus du parc. Les Chaises Volantes sont une attraction emblématique et incontournable pour tous les visiteurs en quête de sensations légères et de moments magiques en famille. Très appréciée des plus jeunes comme des plus grands, elle fait partie de ces manèges qui créent des souvenirs inoubliables."
                    },
                    {
                        title: "Un maximum de sensations...",
                        content: "Les Chaises Volantes ne se contentent pas seulement de vous soulever. Elles vous offrent une sensation de liberté incomparable. Imaginez-vous suspendu dans les airs, les pieds dans le vide, avec une vue panoramique sur l'ensemble du parc. Les sensations de vol sont accentuées par la rotation progressive des chaises, offrant un moment de pure évasion et de contemplation. C'est une attraction où le sourire est garanti, aussi bien pour les enfants que pour les adultes."
                    },
                    {
                        title: "Pour oublier la gravité !",
                        content: "En s'élevant jusqu'à 15 mètres au-dessus du sol, les Chaises Volantes vous permettent de découvrir le parc sous un angle unique. Profitez d'une rotation paisible tout en admirant les attractions environnantes. Un moment magique où la gravité semble disparaître, vous laissant profiter d'une tranquillité aérienne inoubliable."
                    }
                ],
                quickFacts: [
                    { label: "Hauteur", value: "15 mètres" },
                    { label: "Durée", value: "3 min" },
                    { label: "Capacité", value: "32 places" }
                ],
                relatedIds: ["mech-1", "mech-2"]
            }
        },
    ],
    aquatic: [
        {
            id: "aqua-1",
            name: "Surf Speed",
            category: "Surf Simulé",
            intensity: "Familial",
            heightInv: "+120cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0107.jpg",
            description: "Préparez-vous à défier les vagues avec l'attraction Speed Surf. Montez sur votre planche et ressentez les sensations incroyables de la glisse sur les vagues.",
            details: {
                sections: [
                    {
                        title: "Informations générales",
                        content: "Préparez-vous à défier les vagues avec l'attraction Speed Surf à Aqualand Agen. Le Speed Surf est une attraction de surf simulé qui vous permet de ressentir les sensations incroyables de la glisse sur les vagues. Montez sur votre planche de surf et préparez-vous à affronter les puissantes vagues artificielles. Que vous soyez débutant ou expert en surf, l'attraction Speed Surf vous offre une expérience aquatique unique et divertissante, propice aux rires et à l'amusement."
                    },
                    {
                        title: "Une expérience aquatique inoubliable",
                        content: "Ressentez l'excitation de surfer sur des vagues déchaînées avec l'attraction Speed Surf à Aqualand Agen. Que vous soyez un surfeur chevronné ou que vous souhaitiez simplement vous initier à cette discipline, Speed Surf vous offre une expérience de glisse inoubliable. Montez sur votre planche, sentez la montée d'adrénaline alors que les vagues artificielles se forment devant vous, et laissez-vous porter par la sensation de liberté et de maîtrise sur votre planche de surf. Speed Surf est une attraction qui vous garantit des moments de plaisir et de défi aquatique."
                    },
                    {
                        title: "La sécurité jamais délaissée",
                        content: "Votre sécurité est notre priorité absolue à Aqualand Agen. L'attraction Speed Surf est conçue avec les normes de sécurité les plus strictes pour vous assurer une expérience de surf simulé sans danger. Notre équipe de surveillants expérimentés est présente en permanence pour veiller à votre sécurité et à celle des autres surfeurs. Des règles et consignes de sécurité claires sont fournies avant de participer à l'attraction. Nous vous encourageons à les suivre attentivement et à respecter les consignes données par notre personnel qualifié pour profiter pleinement de votre expérience de surf simulé en toute tranquillité d'esprit."
                    }
                ],
                quickFacts: [
                    { label: "Type", value: "Bouée 2 Places" },
                    { label: "Public", value: "Familial" },
                    { label: "Taille min.", value: "+1,20m" }
                ],
                relatedIds: ["aqua-2", "aqua-3"]
            }
        },
        {
            id: "aqua-2",
            name: "River Rafters",
            category: "Rivière Rapide",
            intensity: "Familial",
            heightInv: "Aucune",
            image: "/images/Walygator-SO-ete-2024_1920px_0034.jpg",
            description: "Laissez-vous porter par le courant de notre rivière sauvage.",
            details: {
                sections: [
                    {
                        title: "Informations générales",
                        content: "Montez à bord de nos bouées rondes et laissez-vous porter par le courant de notre rivière sauvage. River Rafters est une aventure aquatique douce et rafraîchissante, parfaite pour toute la famille."
                    }
                ],
                relatedIds: ["aqua-1", "aqua-3"]
            }
        },
        {
            id: "aqua-3",
            name: "Aqua Loop",
            category: "Toboggan",
            intensity: "Extrême",
            heightInv: "+130cm",
            image: "/images/Walygator-SO-ete-2024_1920px_0191.jpg",
            description: "Des glissades à toute vitesse pour les plus téméraires.",
            details: {
                sections: [
                    {
                        title: "Informations générales",
                        content: "Plongez dans l'Aqua Loop, le toboggan le plus vertigineux du parc aquatique ! Avec ses loopings aquatiques et ses virages serrés, cette attraction n'est pas pour les timides. Sensations fortes garanties !"
                    }
                ],
                relatedIds: ["aqua-1", "aqua-2"]
            }
        },
    ],
};
