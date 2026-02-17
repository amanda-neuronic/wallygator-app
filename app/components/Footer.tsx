"use client";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import Button from "./ui/Button";

interface FooterProps {
    variant?: 'mechanical' | 'aquatic' | 'default';
}

export default function Footer({ variant = 'default' }: FooterProps) {
    const getGradient = () => {
        if (variant === 'aquatic') {
            return 'bg-gradient-to-br from-[var(--aquatic-dark)] via-[var(--aquatic-dark)] to-[var(--aquatic-light)]';
        }
        if (variant === 'mechanical') {
            return 'bg-gradient-to-br from-[var(--mechanical-dark)] via-[var(--mechanical-mid)] to-[var(--mechanical-light)]';
        }
        // Default / Symbiosis / Global Brand (Green -> Blue)
        return 'bg-gradient-to-br from-[var(--mechanical-dark)] via-[#008c7a] to-[var(--aquatic-dark)]';
    };

    return (
        <footer className={`${getGradient()} text-white overflow-hidden relative`}>
            {/* Newsletter Section - CRO Push */}
            <div className="border-b border-white/10">
                <div className="container-padded py-16">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left max-w-xl">
                            <h3 className="font-display font-bold text-2xl mb-2 text-white">
                                Ne manquez aucune offre !
                            </h3>
                            <p className="text-white/80">
                                Inscrivez-vous à notre newsletter pour recevoir nos promotions exclusives et les actualités du parc.
                            </p>
                        </div>
                        <div className="w-full max-w-md flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
                            />
                            <Button variant="cta" className="whitespace-nowrap shadow-lg">
                                Je m&apos;inscris
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-padded py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-block mb-6 group">
                            <span className="font-display font-black text-3xl tracking-tighter text-white drop-shadow-md">
                                Walygator<span className="text-[var(--cta-orange)]">.</span>
                            </span>
                        </Link>
                        <p className="text-white/80 text-sm leading-relaxed mb-6">
                            La destination n°1 pour les familles en quête d&apos;aventures inoubliables.
                            Vivez des émotions garanties au cœur de la nature.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons */}
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white hover:text-white group/icon border border-white/10">
                                <Facebook className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white hover:text-white group/icon border border-white/10">
                                <Instagram className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white hover:text-white group/icon border border-white/10">
                                <Twitter className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white hover:text-white group/icon border border-white/10">
                                <Youtube className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white drop-shadow-sm">Le Parc</h4>
                        <ul className="space-y-4 text-white/80 text-sm">
                            <li><a href="#attractions" className="hover:text-white font-medium transition-colors">Attractions</a></li>
                            <li><a href="#services" className="hover:text-white font-medium transition-colors">Restaurants & Boutiques</a></li>
                            <li><a href="#" className="hover:text-white font-medium transition-colors">Plan du parc</a></li>
                            <li><a href="#" className="hover:text-white font-medium transition-colors">Calendrier & Horaires</a></li>
                        </ul>
                    </div>

                    {/* Infos */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white drop-shadow-sm">Infos Pratiques</h4>
                        <ul className="space-y-4 text-white/80 text-sm">
                            <li><a href="#pricing" className="hover:text-white font-medium transition-colors">Billetterie</a></li>
                            <li><a href="#access" className="hover:text-white font-medium transition-colors">Comment venir ?</a></li>
                            <li><a href="#faq" className="hover:text-white font-medium transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-white font-medium transition-colors">Accessibilité PMR</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white drop-shadow-sm">Contact</h4>
                        <ul className="space-y-4 text-white/80 text-sm">
                            <li className="flex items-start gap-3">
                                <span className="text-white mt-1">
                                    <MapPin className="w-5 h-5" />
                                </span>
                                <span>1 Voie de la Liberté, <br />57280 Maizières-lès-Metz</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-white">
                                    <Mail className="w-5 h-5" />
                                </span>
                                contact@walygator.fr
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-white">
                                    <Phone className="w-5 h-5" />
                                </span>
                                +33 3 87 30 70 07
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/70">
                    <p>© 2026 Walygator France. Tous droits réservés.</p>
                    <div className="flex gap-6 font-medium">
                        <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
                        <a href="#" className="hover:text-white transition-colors">CGV</a>
                        <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
                        <a href="#" className="hover:text-white transition-colors">Recrutement</a>
                    </div>
                    {/* Payment Icons */}
                    <div className="flex items-center gap-3">
                        <span className="h-6 w-10 bg-white/20 rounded shadow-sm" /> {/* Visa Placeholder */}
                        <span className="h-6 w-10 bg-white/20 rounded shadow-sm" /> {/* MC Placeholder */}
                        <span className="h-6 w-10 bg-white/20 rounded shadow-sm" /> {/* CB Placeholder */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
