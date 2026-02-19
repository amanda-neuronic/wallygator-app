/**
 * Opening Hours Schedule Data
 * ────────────────────────────
 * Schedule data for both Walygator (Parc d'Attractions)
 * and Aqualand (Parc Aquatique).
 *
 * Seasons and schedules are mock data representative
 * of a typical French amusement park season.
 */

export interface DaySchedule {
    /** ISO date string (YYYY-MM-DD) */
    date: string;
    /** null means park is closed that day */
    mechanical: { open: string; close: string } | null;
    aquatic: { open: string; close: string } | null;
}

export interface SeasonPeriod {
    name: string;
    startDate: string;
    endDate: string;
    /** Schedule template for quick reference */
    mechanical: { open: string; close: string; days: string } | null;
    aquatic: { open: string; close: string; days: string } | null;
}

/** Season overview for the info section */
export const seasonPeriods: SeasonPeriod[] = [
    {
        name: "Pré-saison",
        startDate: "2026-04-04",
        endDate: "2026-05-31",
        mechanical: { open: "10h30", close: "17h30", days: "Mer–Dim" },
        aquatic: null,
    },
    {
        name: "Haute saison",
        startDate: "2026-06-01",
        endDate: "2026-08-31",
        mechanical: { open: "10h00", close: "19h00", days: "Tous les jours" },
        aquatic: { open: "10h30", close: "19h00", days: "Tous les jours" },
    },
    {
        name: "Arrière-saison",
        startDate: "2026-09-01",
        endDate: "2026-09-30",
        mechanical: { open: "10h30", close: "18h00", days: "Sam–Dim" },
        aquatic: { open: "11h00", close: "18h00", days: "Sam–Dim" },
    },
    {
        name: "Walloween 🎃",
        startDate: "2026-10-17",
        endDate: "2026-11-02",
        mechanical: { open: "10h30", close: "18h00", days: "Tous les jours" },
        aquatic: null,
    },
];

/**
 * Generate daily schedule for a given month/year.
 * In production this would come from a CMS; here we derive from seasons.
 */
export function getMonthSchedule(year: number, month: number): DaySchedule[] {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const schedules: DaySchedule[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const iso = date.toISOString().slice(0, 10);
        const dow = date.getDay(); // 0=Sun, 6=Sat

        let mechanical: DaySchedule["mechanical"] = null;
        let aquatic: DaySchedule["aquatic"] = null;

        // Match against season periods
        for (const season of seasonPeriods) {
            const start = new Date(season.startDate);
            const end = new Date(season.endDate);

            if (date >= start && date <= end) {
                // Mechanical
                if (season.mechanical) {
                    const mechOpen = isOpenOnDay(season.mechanical.days, dow);
                    if (mechOpen) {
                        mechanical = {
                            open: season.mechanical.open,
                            close: season.mechanical.close,
                        };
                    }
                }
                // Aquatic
                if (season.aquatic) {
                    const aquaOpen = isOpenOnDay(season.aquatic.days, dow);
                    if (aquaOpen) {
                        aquatic = {
                            open: season.aquatic.open,
                            close: season.aquatic.close,
                        };
                    }
                }
                break; // first matching season wins
            }
        }

        schedules.push({ date: iso, mechanical, aquatic });
    }

    return schedules;
}

/** Check if a day-of-week matches a days string */
function isOpenOnDay(days: string, dow: number): boolean {
    if (days === "Tous les jours") return true;
    if (days === "Sam–Dim") return dow === 0 || dow === 6;
    if (days === "Mer–Dim") return dow >= 3 || dow === 0;
    return false;
}

/** Month names in French */
export const MONTH_NAMES = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

/** Day abbreviations in French */
export const DAY_ABBR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
