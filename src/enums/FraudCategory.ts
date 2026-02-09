/**
 * Enum für Betrugs- und Gefahrenkategorien
 * Diese Werte können später einfach mit i18n Schlüsseln gemappt werden
 */
export enum FraudCategory {
    ALL = "all",
    SCAMS = "scams",
    THEFT = "theft",
    TRICKS = "tricks"
}

/**
 * Mapping für Anzeigenamen (kann später durch i18n ersetzt werden)
 */
export const FraudCategoryLabels: Record<FraudCategory, { de: string; tr: string }> = {
    [FraudCategory.ALL]: {
        de: "Alle",
        tr: "Hepsi"
    },
    [FraudCategory.SCAMS]: {
        de: "Betrügereien",
        tr: "Dolandırıcılık"
    },
    [FraudCategory.THEFT]: {
        de: "Diebstahl",
        tr: "Hırsızlık"
    },
    [FraudCategory.TRICKS]: {
        de: "Tricks",
        tr: "Hileler"
    }
};

/**
 * Mapping für Icons
 */
export const FraudCategoryIcons: Record<FraudCategory, string> = {
    [FraudCategory.ALL]: "✓",
    [FraudCategory.SCAMS]: "🛍️",
    [FraudCategory.THEFT]: "🔴",
    [FraudCategory.TRICKS]: "⚠️"
};

/**
 * Mapping für Marker-Farben
 */
export const FraudCategoryColors: Record<FraudCategory, string> = {
    [FraudCategory.ALL]: "#FF9500",
    [FraudCategory.SCAMS]: "#FF9500",
    [FraudCategory.THEFT]: "#FF3B30",
    [FraudCategory.TRICKS]: "#FFCC00"
};
