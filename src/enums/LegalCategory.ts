/**
 * Enum für Rechtsinformations-Kategorien
 * Kategorien für den Rechts-Radar Info-Hub
 */
export enum LegalCategory {
    ALL = "all",
    CUSTOMS = "customs",         // Zoll & Einfuhr
    PROPERTY = "property",       // Immobilien & Grundstück
    TRAFFIC = "traffic",         // Verkehr, Maut & Fahrzeuge
    TAX = "tax",                 // Steuern & Finanzen
    RESIDENCE = "residence",     // Aufenthalt & Visa
    HEALTH = "health",           // Gesundheit & Versicherung
    CONSUMER = "consumer",       // Verbraucherschutz
    GENERAL = "general",         // Allgemeines Recht
}

/**
 * Mapping für Anzeigenamen (kann später durch i18n ersetzt werden)
 */
export const LegalCategoryLabels: Record<LegalCategory, { de: string; tr: string; emoji: string }> = {
    [LegalCategory.ALL]: {
        de: "Alle",
        tr: "Hepsi",
        emoji: "📋"
    },
    [LegalCategory.CUSTOMS]: {
        de: "Zoll & Einfuhr",
        tr: "Gümrük",
        emoji: "🛃"
    },
    [LegalCategory.PROPERTY]: {
        de: "Immobilien",
        tr: "Gayrimenkul",
        emoji: "🏠"
    },
    [LegalCategory.TRAFFIC]: {
        de: "Verkehr & Maut",
        tr: "Trafik",
        emoji: "🚗"
    },
    [LegalCategory.TAX]: {
        de: "Steuern",
        tr: "Vergiler",
        emoji: "💰"
    },
    [LegalCategory.RESIDENCE]: {
        de: "Aufenthalt",
        tr: "İkamet",
        emoji: "📋"
    },
    [LegalCategory.HEALTH]: {
        de: "Gesundheit",
        tr: "Sağlık",
        emoji: "🏥"
    },
    [LegalCategory.CONSUMER]: {
        de: "Verbraucherschutz",
        tr: "Tüketici Hakları",
        emoji: "🛒"
    },
    [LegalCategory.GENERAL]: {
        de: "Allgemeines",
        tr: "Genel",
        emoji: "⚖️"
    },
};

/**
 * Mapping für Kategorie-Farben (für Badges und Chips)
 */
export const LegalCategoryColors: Record<LegalCategory, { bg: string; text: string }> = {
    [LegalCategory.ALL]: { bg: "#6B7280", text: "#FFFFFF" },
    [LegalCategory.CUSTOMS]: { bg: "#3B82F6", text: "#FFFFFF" },
    [LegalCategory.PROPERTY]: { bg: "#10B981", text: "#FFFFFF" },
    [LegalCategory.TRAFFIC]: { bg: "#F59E0B", text: "#FFFFFF" },
    [LegalCategory.TAX]: { bg: "#8B5CF6", text: "#FFFFFF" },
    [LegalCategory.RESIDENCE]: { bg: "#06B6D4", text: "#FFFFFF" },
    [LegalCategory.HEALTH]: { bg: "#EF4444", text: "#FFFFFF" },
    [LegalCategory.CONSUMER]: { bg: "#F97316", text: "#FFFFFF" },
    [LegalCategory.GENERAL]: { bg: "#6366F1", text: "#FFFFFF" },
};
