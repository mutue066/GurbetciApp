import { TaxiStatus } from '@/src/enums';

/**
 * Gründe für Taxi-Meldungen
 */
export enum ReportReason {
    TAXIMETER_FRAUD = 'TAXIMETER_FRAUD',      // Taximeter Manipulation
    MONEY_EXCHANGE_TRICK = 'MONEY_EXCHANGE_TRICK',  // Wechselgeld-Trick
    DETOUR = 'DETOUR',                        // Umweg
    RUDE_BEHAVIOR = 'RUDE_BEHAVIOR',          // Unfreundliches Verhalten
    UNSAFE_DRIVING = 'UNSAFE_DRIVING',        // Unsicheres Fahren
    OVERCHARGE = 'OVERCHARGE',                // Überhöhte Preise
}

/**
 * Labels für Meldungsgründe
 */
export const ReportReasonLabels: Record<ReportReason, string> = {
    [ReportReason.TAXIMETER_FRAUD]: 'Taximeter',
    [ReportReason.MONEY_EXCHANGE_TRICK]: 'Wechselgeld-Trick',
    [ReportReason.DETOUR]: 'Umweg',
    [ReportReason.RUDE_BEHAVIOR]: 'Unfreundlich',
    [ReportReason.UNSAFE_DRIVING]: 'Unsicheres Fahren',
    [ReportReason.OVERCHARGE]: 'Überteuert',
};

/**
 * Einzelne Meldung
 */
export interface Report {
    id: string;
    reason: ReportReason;
    description: string;
    reportedAt: Date;
}

/**
 * Interface für ein Taxi-Kennzeichen mit Meldungsinformationen
 */
export interface TaxiReport {
    id: string;
    licensePlate: string;     // z.B. "34 T 1234"
    location: string;          // z.B. "ISTANBUL CITY", "ANKARA MERKEZ"
    reportCount: number;       // Anzahl der Meldungen
    status: TaxiStatus;        // Berechneter Status (grün/gelb/rot)
    lastReportTime: Date;      // Wann die letzte Meldung eingegangen ist
    company?: string;          // Optional: Taxi-Firma
    tags?: ReportReason[];     // Tags/Gründe für Meldungen
    reports?: Report[];        // Detaillierte Meldungen
}

/**
 * Interface für den Suchverlauf
 */
export interface SearchHistoryItem {
    id: string;
    licensePlate: string;
    searchedAt: Date;
}
