/**
 * Enum für Betrugs- und Gefahrenkategorien
 * Erweitert basierend auf realen Betrugsmustern in der Türkei
 *
 * Diese Werte werden als Convex-Schema-Literale gespiegelt.
 * Bei Änderungen hier MUSS auch convex/schema.ts angepasst werden!
 */
export enum FraudCategory {
    ALL = "all",
    RESTAURANT = "restaurant",
    BARBER = "barber",
    SHOP = "shop",
    STREET_SCAM = "street_scam",
    NIGHTLIFE = "nightlife",
    EXCHANGE = "exchange",
    PICKPOCKET = "pickpocket",
    HOTEL = "hotel",
    TOUR = "tour",
    HEALTH = "health",
    TAXI = "taxi",          // Weiterleitung zum Taxi-Bereich
    OTHER = "other",
}

/**
 * Kategorien die im Meldeformular wählbar sind (ohne ALL und TAXI)
 * TAXI wird separat behandelt (Weiterleitung)
 */
export const REPORTABLE_CATEGORIES = [
    FraudCategory.RESTAURANT,
    FraudCategory.BARBER,
    FraudCategory.SHOP,
    FraudCategory.STREET_SCAM,
    FraudCategory.NIGHTLIFE,
    FraudCategory.EXCHANGE,
    FraudCategory.PICKPOCKET,
    FraudCategory.HOTEL,
    FraudCategory.TOUR,
    FraudCategory.HEALTH,
    FraudCategory.OTHER,
] as const;

/**
 * Alle Kategorien die auf der Karte filterbar sind (inkl. ALL, ohne TAXI)
 */
export const FILTERABLE_CATEGORIES = [
    FraudCategory.ALL,
    FraudCategory.RESTAURANT,
    FraudCategory.BARBER,
    FraudCategory.SHOP,
    FraudCategory.STREET_SCAM,
    FraudCategory.NIGHTLIFE,
    FraudCategory.EXCHANGE,
    FraudCategory.PICKPOCKET,
    FraudCategory.HOTEL,
    FraudCategory.TOUR,
    FraudCategory.HEALTH,
    FraudCategory.OTHER,
] as const;

/**
 * Mapping für Anzeigenamen (DE / TR / EN)
 */
export const FraudCategoryLabels: Record<FraudCategory, { de: string; tr: string; en: string }> = {
    [FraudCategory.ALL]: {
        de: "Alle",
        tr: "Hepsi",
        en: "All",
    },
    [FraudCategory.RESTAURANT]: {
        de: "Restaurant",
        tr: "Restoran",
        en: "Restaurant",
    },
    [FraudCategory.BARBER]: {
        de: "Friseur",
        tr: "Berber",
        en: "Barber",
    },
    [FraudCategory.SHOP]: {
        de: "Geschäft",
        tr: "Mağaza",
        en: "Shop",
    },
    [FraudCategory.STREET_SCAM]: {
        de: "Straßenmasche",
        tr: "Sokak Dolandırıcılığı",
        en: "Street Scam",
    },
    [FraudCategory.NIGHTLIFE]: {
        de: "Bar / Club",
        tr: "Bar / Gece Kulübü",
        en: "Bar / Club",
    },
    [FraudCategory.EXCHANGE]: {
        de: "Geldwechsel",
        tr: "Döviz Bürosu",
        en: "Currency Exchange",
    },
    [FraudCategory.PICKPOCKET]: {
        de: "Taschendiebstahl",
        tr: "Yankesicilik",
        en: "Pickpocketing",
    },
    [FraudCategory.HOTEL]: {
        de: "Unterkunft",
        tr: "Konaklama",
        en: "Accommodation",
    },
    [FraudCategory.TOUR]: {
        de: "Tour / Aktivität",
        tr: "Tur / Aktivite",
        en: "Tour / Activity",
    },
    [FraudCategory.HEALTH]: {
        de: "Apotheke / Gesundheit",
        tr: "Eczane / Sağlık",
        en: "Pharmacy / Health",
    },
    [FraudCategory.TAXI]: {
        de: "Taxi",
        tr: "Taksi",
        en: "Taxi",
    },
    [FraudCategory.OTHER]: {
        de: "Sonstiges",
        tr: "Diğer",
        en: "Other",
    },
};

/**
 * Mapping für Emoji-Icons (Karten-Marker & Filter-Chips)
 */
export const FraudCategoryIcons: Record<FraudCategory, string> = {
    [FraudCategory.ALL]: "✓",
    [FraudCategory.RESTAURANT]: "🍽️",
    [FraudCategory.BARBER]: "💈",
    [FraudCategory.SHOP]: "🛍️",
    [FraudCategory.STREET_SCAM]: "🚶",
    [FraudCategory.NIGHTLIFE]: "🍸",
    [FraudCategory.EXCHANGE]: "💱",
    [FraudCategory.PICKPOCKET]: "👛",
    [FraudCategory.HOTEL]: "🏨",
    [FraudCategory.TOUR]: "🎭",
    [FraudCategory.HEALTH]: "🏥",
    [FraudCategory.TAXI]: "🚕",
    [FraudCategory.OTHER]: "📝",
};

/**
 * Mapping für Marker-Farben auf der Karte
 */
export const FraudCategoryColors: Record<FraudCategory, string> = {
    [FraudCategory.ALL]: "#f59e0b",
    [FraudCategory.RESTAURANT]: "#ef4444",     // Rot – häufigster Betrug
    [FraudCategory.BARBER]: "#8b5cf6",         // Violett
    [FraudCategory.SHOP]: "#f59e0b",           // Amber
    [FraudCategory.STREET_SCAM]: "#dc2626",    // Dunkelrot
    [FraudCategory.NIGHTLIFE]: "#7c3aed",      // Lila
    [FraudCategory.EXCHANGE]: "#0ea5e9",        // Hellblau
    [FraudCategory.PICKPOCKET]: "#e11d48",     // Rose
    [FraudCategory.HOTEL]: "#6366f1",          // Indigo
    [FraudCategory.TOUR]: "#14b8a6",           // Teal
    [FraudCategory.HEALTH]: "#22c55e",         // Grün
    [FraudCategory.TAXI]: "#eab308",           // Gelb
    [FraudCategory.OTHER]: "#6b7280",          // Grau
};
