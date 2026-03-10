import Button from "./ui/Button";

type HeroProps = {
    variant?: 'sunny' | 'immersive';
};

export default function Hero({ variant = 'immersive' }: HeroProps) {
    return (
        <section className="relative min-h-[90dvh] w-full overflow-hidden flex items-center justify-center bg-[var(--color-primary)]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0 select-none">
                <div className="absolute inset-0">
                    <img
                        src="/images/Walygator-SO-ete-2024_1920px_0107.jpg"
                        alt="Walygator Park View"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 1. Base dark overlay — brand-green tinted for cohesion */}
                <div className="absolute inset-0 bg-[#02664b]/55 z-10" />

                {/* 2. Bottom-up gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#02664b]/90 via-[#02664b]/30 to-transparent z-10" />

                {/* 3. Top strip for header readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent z-10" />

                {/* 4. Subtle warm accent top-right */}
                <div className="absolute inset-0 bg-gradient-to-bl from-[#FFD700]/10 via-transparent to-transparent z-10" />
            </div>

            {/* Content */}
            <div className="relative z-20 container-padded w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full pt-24 pb-48 lg:py-0">
                {/* Left Column: Brand & Messaging */}
                <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
                    <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold mb-8 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse box-shadow-glow"></span>
                        <span className="tracking-widest uppercase text-xs font-black shadow-black/10 drop-shadow-sm">
                            Saison 2026
                        </span>
                    </div>

                    <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black mb-6 leading-[0.9] text-white drop-shadow-xl">
                        FUN &
                        <br />
                        <span className="text-white drop-shadow-2xl">
                            SPLASH
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl mb-10 max-w-lg font-medium text-white/90 leading-relaxed drop-shadow-lg">
                        Le mix parfait entre sensations fortes et fraîcheur aquatique.
                        <strong className="block mt-2 text-white drop-shadow-md">Walygator + Aqualand = 1 Billet</strong>
                    </p>

                    {/* Mobile-only CTA */}
                    {/* <div className="lg:hidden">
                        <Button variant="cta" className="h-14 text-lg shadow-2xl px-8">
                            🎟️ Réserver Maintenant
                        </Button>
                    </div> */}
                </div>

                {/* Right Column: Ticket Module */}
                <div className="w-full max-w-md mx-auto lg:mr-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl relative animate-float">
                    {/* Badge */}
                    <div className="absolute -top-4 right-6 bg-gradient-to-r from-[var(--cta-orange)] to-[var(--cta-yellow)] text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-wide shadow-xl transform rotate-2">
                        Meilleure Offre
                    </div>

                    <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                        <div>
                            <h3 className="text-white font-display font-bold text-2xl">Pack 2 Parcs</h3>
                            <p className="text-white/80 text-xs font-medium">Walygator + Aqualand</p>
                        </div>
                        <div className="text-right">
                            <span className="block text-white/60 text-xs line-through mb-0.5">Sur place 60€</span>
                            <span className="block text-white font-black text-2xl">45€</span>
                        </div>
                    </div>

                    <div className="space-y-3 mb-6">
                        <div className="bg-black/20 rounded-2xl p-4 flex justify-between items-center border border-white/5 hover:bg-black/30 transition-colors cursor-pointer">
                            <span className="text-white font-bold">Adulte (+12 ans)</span>
                            <span className="text-white font-black text-xl">45€</span>
                        </div>
                        <div className="bg-black/20 rounded-2xl p-4 flex justify-between items-center border border-white/5 hover:bg-black/30 transition-colors cursor-pointer">
                            <span className="text-white font-bold">Enfant (3-11 ans)</span>
                            <span className="text-white font-black text-xl">38€</span>
                        </div>
                    </div>

                    <Button variant="cta" className="w-full h-14 text-lg shadow-2xl">
                        🎟️ Réserver Maintenant
                    </Button>

                    <p className="text-center text-white/60 text-[10px] mt-4 font-medium">
                        Billets numériques instantanés • Annulation flexible
                    </p>
                </div>
            </div>

            {/* Mascot — Desktop: grounded on wave divider, large & impactful */}
            <div className="absolute bottom-0 right-8 lg:right-20 xl:right-32 z-25 pointer-events-none select-none hidden sm:block">
                <img
                    src="/images/Mascota1.png"
                    alt="Waly — la mascotte de Walygator"
                    className="w-40 sm:w-44 md:w-52 lg:w-60 xl:w-72 drop-shadow-2xl"
                    style={{ animation: 'mascot-float 3s ease-in-out infinite' }}
                />
            </div>

            {/* Wave Divider */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
                <svg
                    className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]"
                    data-name="Layer 1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                        className="fill-[var(--color-surface-base)]"
                    ></path>
                </svg>
            </div>
        </section>
    );
}
