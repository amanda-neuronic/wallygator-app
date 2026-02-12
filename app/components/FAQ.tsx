"use client";

import { useState } from "react";

const faqs = [
    {
        question: "Le parking est-il inclus dans le billet ?",
        answer: "Le parking est gratuit pour tous les détenteurs d'un Pass Saison ou d'un Billet 2 Parcs. Pour les billets journée classique, un forfait journalier de 5€ est appliqué sur place."
    },
    {
        question: "Puis-je apporter mon propre repas ?",
        answer: "Oui, les pique-niques sont autorisés dans les zones dédiées situées à l'entrée du parc et près du lac. L'introduction de glacières rigides à l'intérieur des attractions est cependant interdite pour des raisons de sécurité."
    },
    {
        question: "Que se passe-t-il en cas de pluie ?",
        answer: "Walygator reste ouvert même en cas de pluie ! La majorité de nos attractions continuent de fonctionner. En cas d'orages violents, certaines attractions hautes peuvent être momentanément suspendues pour votre sécurité."
    },
    {
        question: "Les billets sont-ils datés ?",
        answer: "Non, nos billets web 'Liberté' et '2 Parcs' sont non datés. Vous pouvez les utiliser n'importe quel jour d'ouverture de la saison 2026. C'est la flexibilité totale !"
    },
    {
        question: "Y a-t-il des tarifs réduits pour les seniors ou PMR ?",
        answer: "Oui, des tarifs réduits sont disponibles directement aux caisses du parc sur présentation d'un justificatif. L'entrée est gratuite pour les enfants de moins de 3 ans."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-white" id="faq">
            <div className="container-padded max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-[var(--color-secondary)] font-bold uppercase tracking-widest mb-2">
                        Questions Fréquentes
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-display font-black text-[var(--color-text)] mb-6">
                        BESOIN D&apos;AIDE ?
                    </h3>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`border-b border-gray-100 transition-all duration-300 ${openIndex === index ? "pb-6" : "pb-4"}`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between text-left focus:outline-none group py-4"
                            >
                                <span className={`text-lg md:text-xl font-bold transition-colors ${openIndex === index ? "text-[var(--color-primary)]" : "text-gray-800 group-hover:text-[var(--color-primary)]"}`}>
                                    {faq.question}
                                </span>
                                <span className={`ml-4 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${openIndex === index ? "bg-[var(--color-primary)] text-white rotate-180" : "bg-gray-100 text-gray-500 group-hover:bg-[var(--color-primary)]/10"}`}>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}`}
                            >
                                <p className="text-gray-600 leading-relaxed pr-12">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center p-8 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-gray-600 mb-4">Vous n&apos;avez pas trouvé votre réponse ?</p>
                    <a href="mailto:contact@walygator.fr" className="text-[var(--color-primary)] font-bold text-lg hover:underline inline-flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        Contacter le support client
                    </a>
                </div>
            </div>
        </section>
    );
}
