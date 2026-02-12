"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Button from "./ui/Button";

const navLinks = [
    {
        name: "Attractions",
        href: "#attractions",
        submenu: [
            { name: "Mécaniques", href: "/attractions/mecaniques", icon: "🎢" },
            { name: "Aquatiques", href: "/attractions/aquatiques", icon: "💦" }
        ]
    },
    { name: "Tarifs", href: "#pricing" },
    { name: "Infos", href: "#faq" },
    { name: "Accès", href: "#footer" },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    // Handle Scroll State
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock Body Scroll when Menu is Open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileMenuOpen]);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled
                ? "bg-white/95 backdrop-blur-md shadow-md py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="container-padded flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative z-[120] group" onClick={() => setIsMobileMenuOpen(false)}>
                    <span className={`font-display font-black text-2xl tracking-tighter transition-colors ${scrolled || isMobileMenuOpen ? "text-[var(--color-dark-blue)]" : "text-white"}`}>
                        WALYGATOR<span className="text-[var(--color-secondary)]">.</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative"
                            onMouseEnter={() => link.submenu && setActiveDropdown(link.name)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                href={link.href}
                                className={`text-sm font-bold uppercase tracking-wide transition-colors hover:text-[var(--color-secondary)] ${scrolled ? "text-gray-700" : "text-white/90 hover:text-white"} ${link.submenu ? 'flex items-center gap-1' : ''}`}
                            >
                                {link.name}
                                {link.submenu && (
                                    <svg className={`w-4 h-4 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                )}
                            </Link>

                            {/* Dropdown Menu */}
                            {link.submenu && (
                                <div className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${activeDropdown === link.name ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'}`}>
                                    {link.submenu.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors group"
                                        >
                                            <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                                            <span className="font-bold text-gray-700 group-hover:text-[var(--color-primary)]">{item.name}</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <Button
                        variant={scrolled ? "primary" : "secondary"}
                        className={!scrolled ? "bg-white text-[#0e1c26] border-transparent hover:bg-gray-100 shadow-xl" : ""}
                    >
                        Billetterie
                    </Button>
                </nav>

                {/* Mobile Menu Toggle - Fun & Modern */}
                <button
                    className={`md:hidden relative z-[120] w-12 h-12 flex flex-col justify-center items-center gap-1.5 focus:outline-none group rounded-full transition-all duration-300 ${scrolled ? "bg-gray-50/50" : ""}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Menu"
                >
                    <span
                        className={`block h-1 rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen
                            ? "w-8 rotate-45 translate-y-2.5 bg-white"
                            : scrolled
                                ? "w-8 bg-[var(--color-dark-blue)]"
                                : "w-8 bg-white shadow-sm"
                            } group-hover:w-10`}
                    />
                    <span
                        className={`block h-1 rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen
                            ? "w-10 opacity-0 translate-x-10"
                            : scrolled
                                ? "w-6 bg-[var(--color-dark-blue)]"
                                : "w-6 bg-white shadow-sm"
                            } group-hover:w-10`}
                    />
                    <span
                        className={`block h-1 rounded-full transition-all duration-300 ease-out ${isMobileMenuOpen
                            ? "w-8 -rotate-45 -translate-y-2.5 bg-white"
                            : scrolled
                                ? "w-8 bg-[var(--color-dark-blue)]"
                                : "w-8 bg-white shadow-sm"
                            } group-hover:w-10`}
                    />
                </button>

                {/* Mobile Overlay - Premium & Fun */}
                <div
                    className={`fixed inset-0 z-[110] flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
                >
                    {/* Background with Gradient & Pattern */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-[#009B4D] via-[#008f7a] to-[#00AEEF] transform transition-transform duration-500 origin-top-right ${isMobileMenuOpen ? "scale-100 rounded-none" : "scale-0 rounded-bl-[100%]"}`} />

                    <div className="relative z-[120] w-full h-[100dvh] overflow-y-auto flex flex-col items-center justify-center py-20 px-6">
                        {/* Main Links */}
                        <div className="flex flex-col items-center gap-6 w-full max-w-sm mb-8">
                            {navLinks.map((link, idx) => (
                                <div key={link.name} className="w-full flex flex-col items-center gap-4">
                                    {link.submenu ? (
                                        // Show submenu items for Attractions with better visual grouping
                                        <div className={`w-full flex flex-col items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                                            style={{ transitionDelay: `${idx * 100}ms` }}>
                                            <span className="font-display text-2xl font-black text-white/80 uppercase tracking-wider mb-2">
                                                {link.name}
                                            </span>
                                            <div className="flex flex-col gap-3 w-full">
                                                {link.submenu.map((subItem, subIdx) => (
                                                    <Link
                                                        key={subItem.name}
                                                        href={subItem.href}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                        className={`font-display text-3xl font-black text-white hover:text-[var(--color-accent)] hover:scale-105 transition-all duration-300 transform drop-shadow-lg flex items-center justify-center gap-3 bg-white/5 hover:bg-white/15 rounded-2xl py-4 px-6 border border-white/10 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                                                        style={{ transitionDelay: `${(idx * 100) + ((subIdx + 1) * 80)}ms` }}
                                                    >
                                                        <span className="text-3xl">{subItem.icon}</span>
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        // Regular link
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className={`font-display text-5xl md:text-6xl font-black text-white hover:text-[var(--color-accent)] hover:scale-105 transition-all duration-300 transform drop-shadow-lg ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                                            style={{ transitionDelay: `${idx * 100}ms` }}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* CTA Button - Enhanced */}
                        <div className={`w-full max-w-xs transition-all duration-500 delay-300 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                            <Button
                                variant="accent"
                                size="lg"
                                className="w-full shadow-2xl font-black tracking-wide"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <span className="mr-2">🎟️</span> RÉSERVER MAINTENANT
                            </Button>
                        </div>

                        {/* Quick Links Grid - Glassmorphism */}
                        <div className={`grid grid-cols-2 gap-4 w-full max-w-xs mt-8 transition-all duration-500 delay-500 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                            {[
                                { name: "Horaires", icon: "🕒" },
                                { name: "Plan", icon: "🗺️" },
                                { name: "Accès", icon: "📍" },
                                { name: "Météo", icon: "☀️" }
                            ].map((item) => (
                                <button
                                    key={item.name}
                                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white/20 hover:border-white/40 transition-all duration-300 group cursor-pointer shadow-lg active:scale-95"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="text-3xl group-hover:scale-110 transition-transform drop-shadow-md">{item.icon}</span>
                                    <span className="text-white font-bold text-sm tracking-widest uppercase opacity-90 group-hover:opacity-100">{item.name}</span>
                                </button>
                            ))}
                        </div>

                        {/* Park Status */}
                        <div className={`mt-8 text-white/80 text-xs font-bold tracking-widest uppercase transition-all duration-500 delay-700 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                            <span className="flex items-center gap-3 bg-black/20 px-6 py-3 rounded-full backdrop-blur-md border border-white/10 shadow-inner">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                                Parc Ouvert • 10h - 18h
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
