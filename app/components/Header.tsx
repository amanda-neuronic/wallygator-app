"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Button from "./ui/Button";
import { mainNavigation, universeAccent, type NavSection } from "../lib/navigation";
import { Clock, Map, MapPin, Sun, Ticket } from "lucide-react";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

    // Close dropdown with slight delay (prevents flicker between items)
    const handleMouseLeave = () => {
        closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
    };

    const handleMouseEnter = (name: string) => {
        if (closeTimer.current) {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
        setActiveDropdown(name);
    };

    // Universe-specific accent for the dropdown panel top border
    const getPanelAccent = (universe: NavSection["universe"]) => {
        switch (universe) {
            case "attractions":
                return "border-t-[3px] border-t-[var(--waly-green-mid)]";
            case "aquatique":
                return "border-t-[3px] border-t-[var(--aqua-blue-dark)]";
            default:
                return "border-t-[3px] border-t-gray-300";
        }
    };

    // Mobile section accent stripe
    const getMobileSectionAccent = (universe: NavSection["universe"]) => {
        switch (universe) {
            case "attractions":
                return "border-l-4 border-l-[var(--waly-green-mid)]";
            case "aquatique":
                return "border-l-4 border-l-[var(--aqua-blue-dark)]";
            default:
                return "border-l-4 border-l-white/30";
        }
    };

    const getMobileSectionIcon = (universe: NavSection["universe"]) => {
        switch (universe) {
            case "attractions":
                return "text-[var(--waly-green-light)]";
            case "aquatique":
                return "text-[var(--aqua-blue-light)]";
            default:
                return "text-white/70";
        }
    };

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

                {/* ═══════════════════════════════════════════
                    DESKTOP NAVIGATION — Mega Menu
                   ═══════════════════════════════════════════ */}
                <nav className="hidden lg:flex items-center gap-1">
                    {mainNavigation.map((section) => (
                        <div
                            key={section.name}
                            className="relative"
                            onMouseEnter={() => handleMouseEnter(section.name)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {/* Top-level label */}
                            <button
                                className={`text-[13px] font-bold uppercase tracking-wide transition-colors px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer ${scrolled
                                    ? `text-gray-700 hover:text-[var(--waly-green-dark)] ${activeDropdown === section.name ? "bg-gray-50 text-[var(--waly-green-dark)]" : ""}`
                                    : `text-white/90 hover:text-white ${activeDropdown === section.name ? "bg-white/10 text-white" : ""}`
                                    }`}
                            >
                                {section.name}
                                <svg
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === section.name ? "rotate-180" : ""}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Mega-menu dropdown panel */}
                            <div
                                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-200 ${getPanelAccent(section.universe)} ${activeDropdown === section.name
                                    ? "opacity-100 visible translate-y-0"
                                    : "opacity-0 invisible -translate-y-2 pointer-events-none"
                                    }`}
                            >
                                {/* Panel header */}
                                <div className="px-5 pt-4 pb-2">
                                    <span className={`text-[11px] font-black uppercase tracking-widest ${section.universe === "attractions"
                                        ? "text-[var(--waly-green-dark)]"
                                        : section.universe === "aquatique"
                                            ? "text-[var(--aqua-blue-dark)]"
                                            : "text-gray-400"
                                        }`}>
                                        {section.name}
                                    </span>
                                </div>

                                {/* Submenu items */}
                                <div className="pb-2">
                                    {section.items.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50 transition-colors group"
                                            onClick={() => setActiveDropdown(null)}
                                        >
                                            <item.icon className="w-5 h-5 mt-0.5 group-hover:scale-110 transition-transform shrink-0 text-gray-500" />
                                            <div className="flex flex-col">
                                                <span className="font-bold text-sm text-gray-800 group-hover:text-[var(--color-primary)]">
                                                    {item.name}
                                                </span>
                                                {item.description && (
                                                    <span className="text-xs text-gray-400 mt-0.5 leading-tight">
                                                        {item.description}
                                                    </span>
                                                )}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                    <Button
                        variant="cta"
                        className={`ml-3 ${!scrolled ? "shadow-2xl" : ""}`}
                    >
                        <Ticket className="w-4 h-4 mr-1.5 inline-block" /> Billetterie
                    </Button>
                </nav>

                {/* ═══════════════════════════════════════════
                    MOBILE MENU TOGGLE (+ Ticket Button)
                   ═══════════════════════════════════════════ */}
                <div className="lg:hidden flex items-center gap-3 relative z-[120]">
                    {/* <Link
                        href="/tarifs"
                        className={`flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-waly-cta text-white shadow-lg active:scale-95 transition-all text-xs font-black uppercase tracking-wider`}
                    >
                        <Ticket className="w-4 h-4" />
                        <span>Tickets</span>
                    </Link> */}

                    <button
                        className={`relative w-12 h-12 flex flex-col justify-center items-center gap-1.5 focus:outline-none group rounded-full transition-all duration-300 ${scrolled ? "bg-gray-50/50" : ""}`}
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
                </div>

                {/* ═══════════════════════════════════════════
                    MOBILE OVERLAY — Accordion Sections
                   ═══════════════════════════════════════════ */}
                <div
                    className={`fixed inset-0 z-[110] flex flex-col items-center justify-start transition-all duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
                >
                    {/* Background with Gradient & Pattern */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-[var(--mechanical-dark)] via-[var(--mechanical-mid)] to-[var(--aquatic-light)] transform transition-transform duration-500 origin-top-right ${isMobileMenuOpen ? "scale-100 rounded-none" : "scale-0 rounded-bl-[100%]"}`} />

                    <div className="relative z-[120] w-full h-[100dvh] overflow-y-auto flex flex-col pt-24 pb-8 px-6">
                        {/* Navigation Sections — Accordion */}
                        <div className="flex flex-col gap-3 w-full max-w-md mx-auto mb-8">
                            {mainNavigation.map((section, idx) => {
                                const isExpanded = mobileExpanded === section.name;
                                const accentClass = getMobileSectionAccent(section.universe);
                                const iconClass = getMobileSectionIcon(section.universe);

                                return (
                                    <div
                                        key={section.name}
                                        className={`rounded-2xl overflow-hidden transition-all duration-500 ${accentClass} ${isExpanded
                                            ? "bg-white/15 backdrop-blur-md border border-white/20"
                                            : "bg-white/8 backdrop-blur-sm border border-white/10"
                                            } ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                                        style={{ transitionDelay: `${idx * 80}ms` }}
                                    >
                                        {/* Section header — toggle */}
                                        <button
                                            className="w-full flex items-center justify-between px-5 py-4 cursor-pointer"
                                            onClick={() => setMobileExpanded(isExpanded ? null : section.name)}
                                        >
                                            <span className="font-display text-lg font-black text-white uppercase tracking-wider">
                                                {section.name}
                                            </span>
                                            <svg
                                                className={`w-5 h-5 text-white/70 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        {/* Expanded submenu items */}
                                        <div
                                            className={`overflow-hidden transition-all duration-300 ease-out ${isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
                                        >
                                            <div className="px-3 pb-3 space-y-1">
                                                {section.items.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors group"
                                                    >
                                                        <item.icon className={`w-5 h-5 ${iconClass} group-hover:scale-110 transition-transform`} />
                                                        <div className="flex flex-col">
                                                            <span className="text-white font-bold text-sm">
                                                                {item.name}
                                                            </span>
                                                            {item.description && (
                                                                <span className="text-white/50 text-xs mt-0.5">
                                                                    {item.description}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* CTA Button */}
                        <div className={`w-full max-w-md mx-auto transition-all duration-500 delay-300 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                            <Button
                                variant="cta"
                                size="lg"
                                className="w-full shadow-2xl font-black tracking-wide"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <Ticket className="w-5 h-5 mr-2 inline-block" /> RÉSERVER MAINTENANT
                            </Button>
                        </div>

                        {/* Quick Links Grid */}
                        <div className={`grid grid-cols-2 gap-4 w-full max-w-md mx-auto mt-6 transition-all duration-500 delay-500 ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                            {[
                                { name: "Horaires", Icon: Clock },
                                { name: "Plan", Icon: Map },
                                { name: "Accès", Icon: MapPin },
                                { name: "Météo", Icon: Sun }
                            ].map((item) => (
                                <button
                                    key={item.name}
                                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white/20 hover:border-white/40 transition-all duration-300 group cursor-pointer shadow-lg active:scale-95"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <item.Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform drop-shadow-md" />
                                    <span className="text-white font-bold text-sm tracking-widest uppercase opacity-90 group-hover:opacity-100">{item.name}</span>
                                </button>
                            ))}
                        </div>

                        {/* Park Status */}
                        <div className={`mt-6 text-white/80 text-xs font-bold tracking-widest uppercase transition-all duration-500 delay-700 flex justify-center ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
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
