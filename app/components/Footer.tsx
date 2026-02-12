"use client";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Mail, Phone } from "lucide-react";
import Button from "./ui/Button";

export default function Footer() {
    return (
        <footer className="bg-[#0e1c26] text-white overflow-hidden relative">
            {/* Newsletter Section - CRO Push */}
            <div className="border-b border-white/10">
                <div className="container-padded py-16">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-center md:text-left max-w-xl">
                            <h3 className="font-display font-bold text-2xl mb-2 text-[var(--color-accent)]">
                                Ne manquez aucune offre !
                            </h3>
                            <p className="text-gray-400">
                                Inscrivez-vous à notre newsletter pour recevoir nos promotions exclusives et les actualités du parc.
                            </p>
                        </div>
                        <div className="w-full max-w-md flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                            <Button variant="primary" className="whitespace-nowrap">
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
                                Walygator<span className="text-[var(--color-accent)]">.</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            La destination n°1 pour les familles en quête d&apos;aventures inoubliables.
                            Vivez des émotions garanties au cœur de la nature.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons */}
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] transition-colors text-white/60 hover:text-white group/icon">
                                <Facebook className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] transition-colors text-white/60 hover:text-white group/icon">
                                <Instagram className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] transition-colors text-white/60 hover:text-white group/icon">
                                <Twitter className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] transition-colors text-white/60 hover:text-white group/icon">
                                <Youtube className="w-5 h-5 group-hover/icon:scale-110 transition-transform" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Le Parc</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><a href="#attractions" className="hover:text-[var(--color-accent)] transition-colors">Attractions</a></li>
                            <li><a href="#services" className="hover:text-[var(--color-accent)] transition-colors">Restaurants & Boutiques</a></li>
                            <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors">Plan du parc</a></li>
                            <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors">Calendrier & Horaires</a></li>
                        </ul>
                    </div>

                    {/* Infos */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Infos Pratiques</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><a href="#pricing" className="hover:text-[var(--color-accent)] transition-colors">Billetterie</a></li>
                            <li><a href="#access" className="hover:text-[var(--color-accent)] transition-colors">Comment venir ?</a></li>
                            <li><a href="#faq" className="hover:text-[var(--color-accent)] transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors">Accessibilité PMR</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-lg mb-6 text-white">Contact</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-start gap-3">
                                <span className="text-[var(--color-primary)] mt-1">
                                    <MapPin className="w-5 h-5" />
                                </span>
                                <span>1 Voie de la Liberté, <br />57280 Maizières-lès-Metz</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-[var(--color-primary)]">
                                    <Mail className="w-5 h-5" />
                                </span>
                                contact@walygator.fr
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-[var(--color-primary)]">
                                    <Phone className="w-5 h-5" />
                                </span>
                                +33 3 87 30 70 07
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500">
                    <p>© 2026 NeoPark France. Tous droits réservés.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
                        <a href="#" className="hover:text-white transition-colors">CGV</a>
                        <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
                        <a href="#" className="hover:text-white transition-colors">Recrutement</a>
                    </div>
                    {/* Payment Icons */}
                    <div className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 transition-all">
                        <span className="h-6 w-10 bg-white/10 rounded" /> {/* Visa Placeholder */}
                        <span className="h-6 w-10 bg-white/10 rounded" /> {/* MC Placeholder */}
                        <span className="h-6 w-10 bg-white/10 rounded" /> {/* CB Placeholder */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
