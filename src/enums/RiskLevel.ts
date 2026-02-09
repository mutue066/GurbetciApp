/**
 * Enum für Risiko-Stufen
 * Diese Werte können später einfach mit i18n Schlüsseln gemappt werden
 */
export enum RiskLevel {
    LOW = "low",
    MODERATE = "moderate",
    HIGH = "high"
}

/**
 * Mapping für Anzeigenamen (kann später durch i18n ersetzt werden)
 */
export const RiskLevelLabels: Record<RiskLevel, { de: string; tr: string }> = {
    [RiskLevel.LOW]: {
        de: "Niedrig",
        tr: "Düşük"
    },
    [RiskLevel.MODERATE]: {
        de: "Mittel",
        tr: "Orta"
    },
    [RiskLevel.HIGH]: {
        de: "Hoch",
        tr: "Yüksek"
    }
};

/**
 * Mapping für Risiko-Farben
 */
export const RiskLevelColors: Record<RiskLevel, string> = {
    [RiskLevel.LOW]: "#34C759",
    [RiskLevel.MODERATE]: "#FF9500",
    [RiskLevel.HIGH]: "#FF3B30"
};
