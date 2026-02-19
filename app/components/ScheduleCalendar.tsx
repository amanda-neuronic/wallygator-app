"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, FerrisWheel, Droplets } from "lucide-react";
import { getMonthSchedule, MONTH_NAMES, DAY_ABBR, type DaySchedule } from "../lib/schedule";

export default function ScheduleCalendar() {
    const now = new Date();
    const [month, setMonth] = useState(now.getMonth());
    const [year, setYear] = useState(now.getFullYear());
    const [selected, setSelected] = useState<DaySchedule | null>(null);

    const schedule = useMemo(() => getMonthSchedule(year, month), [year, month]);

    const firstDow = new Date(year, month, 1).getDay();
    const offset = firstDow === 0 ? 6 : firstDow - 1;
    const todayISO = now.toISOString().slice(0, 10);

    const prev = () => {
        setMonth(m => m === 0 ? (setYear(y => y - 1), 11) : m - 1);
        setSelected(null);
    };
    const next = () => {
        setMonth(m => m === 11 ? (setYear(y => y + 1), 0) : m + 1);
        setSelected(null);
    };

    return (
        <div className="space-y-4">
            {/* ── Month nav ── */}
            <div className="flex items-center justify-between">
                <button onClick={prev} className="w-11 h-11 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center active:scale-95 transition-transform">
                    <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h3 className="font-display font-black text-lg text-[var(--color-text-title)] uppercase tracking-wide">
                    {MONTH_NAMES[month]} {year}
                </h3>
                <button onClick={next} className="w-11 h-11 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center active:scale-95 transition-transform">
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            {/* ── Grid ── */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                {/* Day headers */}
                <div className="grid grid-cols-7 border-b border-gray-100">
                    {DAY_ABBR.map((d) => (
                        <div key={d} className="py-2.5 text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                            {d}
                        </div>
                    ))}
                </div>

                {/* Cells */}
                <div className="grid grid-cols-7 gap-[2px] bg-gray-100/40 p-[2px]">
                    {Array.from({ length: offset }).map((_, i) => (
                        <div key={`e-${i}`} className="aspect-square bg-white rounded-md" />
                    ))}

                    {schedule.map((day) => {
                        const num = parseInt(day.date.slice(8));
                        const isToday = day.date === todayISO;
                        const hasMech = !!day.mechanical;
                        const hasAqua = !!day.aquatic;
                        const bothOpen = hasMech && hasAqua;
                        const closed = !hasMech && !hasAqua;
                        const isSel = selected?.date === day.date;

                        // Cell background — solid colors, no gradients
                        let cellBg = "bg-white";
                        if (bothOpen) cellBg = "bg-emerald-600 text-white";
                        else if (hasMech) cellBg = "bg-emerald-50 text-emerald-800";
                        else if (hasAqua) cellBg = "bg-sky-50 text-sky-800";
                        else cellBg = "bg-gray-50 text-gray-200";

                        return (
                            <button
                                key={day.date}
                                onClick={() => !closed && setSelected(isSel ? null : day)}
                                disabled={closed}
                                className={`
                                    aspect-square flex flex-col items-center justify-center relative transition-all duration-150 rounded-md
                                    ${cellBg}
                                    ${!closed ? "active:scale-90 cursor-pointer hover:brightness-95" : "cursor-default"}
                                    ${isSel ? "ring-[3px] ring-[var(--waly-orange)] scale-110 shadow-lg z-10 rounded-xl" : ""}
                                `}
                            >
                                {/* Today indicator */}
                                {isToday && (
                                    <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[var(--waly-orange)] border border-white z-10" />
                                )}

                                {/* Day number */}
                                <span className={`text-sm font-black leading-none ${isToday && closed ? "text-[var(--waly-orange)]" : ""}`}>
                                    {num}
                                </span>

                                {/* Park icons — large and clear */}
                                {!closed && (
                                    <div className="flex items-center gap-[2px] mt-0.5">
                                        {hasMech && (
                                            <FerrisWheel className={`w-3.5 h-3.5 ${bothOpen ? "text-white/90" : "text-emerald-500"}`} strokeWidth={2.5} />
                                        )}
                                        {hasAqua && (
                                            <Droplets className={`w-3.5 h-3.5 ${bothOpen ? "text-white/90" : "text-sky-500"}`} strokeWidth={2.5} />
                                        )}
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-3 border-t border-gray-100">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        <span className="w-5 h-5 rounded-md bg-emerald-50 flex items-center justify-center border border-emerald-100">
                            <FerrisWheel className="w-3 h-3 text-emerald-500" strokeWidth={2.5} />
                        </span>
                        Attractions
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        <span className="w-5 h-5 rounded-md bg-sky-50 flex items-center justify-center border border-sky-100">
                            <Droplets className="w-3 h-3 text-sky-500" strokeWidth={2.5} />
                        </span>
                        Aquatique
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        <span className="w-5 h-5 rounded-md bg-emerald-600 flex items-center justify-center">
                            <FerrisWheel className="w-3 h-3 text-white" strokeWidth={2.5} />
                        </span>
                        Les deux
                    </span>
                </div>
            </div>

            {/* ── Selected day detail ── */}
            {selected && (
                <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-wider">
                        {new Date(selected.date + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
                    </p>

                    {/* Mech card */}
                    <div className={`rounded-2xl p-5 flex items-center gap-4 ${selected.mechanical
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                        : "bg-gray-50 text-gray-300 border border-gray-100"
                        }`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${selected.mechanical ? "bg-white/20" : "bg-gray-100"}`}>
                            <FerrisWheel className={`w-7 h-7 ${selected.mechanical ? "text-white" : "text-gray-200"}`} strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <span className={`block text-[11px] font-bold uppercase tracking-wider ${selected.mechanical ? "text-white/70" : "text-gray-300"}`}>Parc Attractions</span>
                            {selected.mechanical ? (
                                <span className="font-display font-black text-2xl">{selected.mechanical.open} – {selected.mechanical.close}</span>
                            ) : (
                                <span className="text-sm font-semibold">Fermé</span>
                            )}
                        </div>
                    </div>

                    {/* Aqua card */}
                    <div className={`rounded-2xl p-5 flex items-center gap-4 ${selected.aquatic
                        ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                        : "bg-gray-50 text-gray-300 border border-gray-100"
                        }`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${selected.aquatic ? "bg-white/20" : "bg-gray-100"}`}>
                            <Droplets className={`w-7 h-7 ${selected.aquatic ? "text-white" : "text-gray-200"}`} strokeWidth={2} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <span className={`block text-[11px] font-bold uppercase tracking-wider ${selected.aquatic ? "text-white/70" : "text-gray-300"}`}>Parc Aquatique</span>
                            {selected.aquatic ? (
                                <span className="font-display font-black text-2xl">{selected.aquatic.open} – {selected.aquatic.close}</span>
                            ) : (
                                <span className="text-sm font-semibold">Fermé</span>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
