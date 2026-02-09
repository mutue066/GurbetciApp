/**
 * Taxi Status Enum
 * Repräsentiert den Sicherheitsstatus eines Taxis basierend auf Meldungen
 */

export enum TaxiStatus {
    CLEAN = 'clean',       // Grün: Keine Meldungen
    CAUTION = 'caution',   // Gelb: Wenige Meldungen (1-3)
    WARNING = 'warning',   // Rot: Viele Meldungen (4+)
}

/**
 * Labels für Taxi-Status in verschiedenen Sprachen
 */
export const TaxiStatusLabels: Record<TaxiStatus, { de: string; tr: string; badge: string; emoji: string }> = {
    [TaxiStatus.CLEAN]: {
        de: 'Sicher',
        tr: 'Güvenli',
        badge: 'SICHER',
        emoji: '🟢',
    },
    [TaxiStatus.CAUTION]: {
        de: 'Vorsicht',
        tr: 'Dikkat',
        badge: 'HINWEIS',
        emoji: '🟡',
    },
    [TaxiStatus.WARNING]: {
        de: 'Vermeiden',
        tr: 'Kaçının',
        badge: 'WARNUNG',
        emoji: '🔴',
    },
};

/**
 * Farben für jeden Status
 */
export const TaxiStatusColors: Record<TaxiStatus, { bg: string; text: string; border: string }> = {
    [TaxiStatus.CLEAN]: {
        bg: '#10b981',      // green-500
        text: '#ffffff',
        border: '#059669',  // green-600
    },
    [TaxiStatus.CAUTION]: {
        bg: '#f59e0b',      // amber-500
        text: '#ffffff',
        border: '#d97706',  // amber-600
    },
    [TaxiStatus.WARNING]: {
        bg: '#ef4444',      // red-500
        text: '#ffffff',
        border: '#dc2626',  // red-600
    },
};

/**
 * Hilfsfunktion: Berechnet den Status basierend auf der Anzahl der Meldungen
 */
export function calculateTaxiStatus(reportCount: number): TaxiStatus {
    if (reportCount === 0) return TaxiStatus.CLEAN;
    if (reportCount >= 1 && reportCount <= 3) return TaxiStatus.CAUTION;
    return TaxiStatus.WARNING;
}
