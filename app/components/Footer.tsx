"use client";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import Button from "./ui/Button";

interface FooterProps {
    variant?: 'mechanical' | 'aquatic' | 'default';
}

export default function Footer({ variant = 'default' }: FooterProps) {
    const footerBg = 'bg-gradient-unified-footer';

    return (
        <footer className={`${footerBg} text-white overflow-hidden relative`}>
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="container-padded py-12 md:py-16">
                    {/* 
                        Layout: [Mascot] [Text] [Form] on lg+
                        Stack on mobile with mascot above text
                    */}
                    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

                        {/* Mascot — Mascota2 pointing right, toward the form */}
                        <div className="flex-shrink-0 flex items-end justify-center order-1 lg:order-1">
                            <img
                                src="/images/Mascota2.png"
                                alt="Waly vous invite à vous inscrire"
                                className="w-32 sm:w-36 lg:w-40 xl:w-48 drop-shadow-xl"
                            />
                        </div>

                        {/* Text */}
                        <div className="text-center lg:text-left order-2 lg:order-2 flex-1">
                            <h3 className="font-display font-bold text-2xl mb-2 text-white">
                                Ne manquez aucune offre !
                            </h3>
                            <p className="text-white/80">
                                Inscrivez-vous à notre newsletter pour recevoir nos promotions exclusives et les actualités du parc.
                            </p>
                        </div>

                        {/* Form */}
                        <div className="w-full max-w-md flex flex-col sm:flex-row gap-4 order-3 lg:order-3 flex-shrink-0">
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
                            <span className="font-display font-black text-3xl tracking-tighter text-white">
                                Walygator<span className="text-[var(--cta-orange)]">.</span>
                            </span>
                        </Link>
                        <p className="text-white/70 text-sm leading-relaxed mb-6">
                            La destination n°1 pour les familles en quête d&apos;aventures inoubliables.
                            Vivez des émotions garanties au cœur de la nature.
                        </p>
                        <div className="flex gap-4">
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
                        <h4 className="font-bold text-lg mb-6 text-white">Le Parc</h4>
                        <ul className="space-y-4 text-white/70 text-sm">
                            <li><a href="#attractions" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Attractions</a></li>
                            <li><a href="#services" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Restaurants &amp; Boutiques</a></li>
                            <li><a href="#" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Plan du parc</a></li>
                            <li><a href="#" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Calendrier &amp; Horaires</a></li>
                        </ul>
                    </div>

                    {/* Infos */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Infos Pratiques</h4>
                        <ul className="space-y-4 text-white/70 text-sm">
                            <li><a href="#pricing" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Billetterie</a></li>
                            <li><a href="#access" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Comment venir ?</a></li>
                            <li><a href="#faq" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-[var(--waly-green-light)] font-medium transition-colors">Accessibilité PMR</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Contact</h4>
                        <ul className="space-y-4 text-white/70 text-sm">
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
                <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/50">
                    <p>© 2026 Walygator France. Tous droits réservés.</p>
                    <div className="flex gap-6 font-medium">
                        <a href="#" className="hover:text-[var(--waly-green-light)] transition-colors">Mentions Légales</a>
                        <a href="#" className="hover:text-[var(--waly-green-light)] transition-colors">CGV</a>
                        <a href="#" className="hover:text-[var(--waly-green-light)] transition-colors">Politique de Confidentialité</a>
                        <a href="#" className="hover:text-[var(--waly-green-light)] transition-colors">Recrutement</a>
                    </div>
                    {/* Payment Icons */}
                    <div className="flex items-center gap-3">
                        <span className="h-6 w-10 bg-white/20 rounded shadow-sm" />
                        <span className="h-6 w-10 bg-white/20 rounded shadow-sm" />
                        <span className="h-6 w-10 bg-white/20 rounded shadow-sm" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
