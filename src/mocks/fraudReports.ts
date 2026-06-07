import { FraudCategory } from "../enums/FraudCategory";
import { RiskLevel } from "../enums/RiskLevel";

/**
 * Mock-Daten für Betrugs-Meldungen auf der Karte
 *
 * Basiert auf den Seed-Daten in convex/seedFraudData.ts
 * Wird als Fallback angezeigt, solange Convex noch keine Daten hat
 * oder die Verbindung nicht steht.
 *
 * Alle Koordinaten sind echte Orte in Istanbul.
 */

export interface FraudReportMock {
    id: string;
    title: string;
    category: FraudCategory;
    location: string;
    businessName?: string;
    coordinates: {
        latitude: number;
        longitude: number;
    };
    riskLevel: RiskLevel;
    confirmCount: number;
    description: string;
    createdAt: number;
    tags: string[];
}

const now = Date.now();
const hours = (h: number) => h * 3600000;
const days = (d: number) => d * 86400000;

export const MOCK_FRAUD_REPORTS: FraudReportMock[] = [
    // ═══ SULTANAHMET / ALTSTADT ═══
    {
        id: "mock-fr-001",
        title: "Touristen-Speisekarte",
        category: FraudCategory.RESTAURANT,
        location: "Sultanahmet",
        coordinates: { latitude: 41.0054, longitude: 28.9768 },
        riskLevel: RiskLevel.HIGH,
        confirmCount: 12,
        description:
            "Restaurant zeigt Touristen eine andere Speisekarte mit deutlich höheren Preisen. Kein Preisaushang an der Tür.",
        createdAt: now - hours(2),
        tags: ["overpriced", "tourist_trap", "no_receipt"],
    },
    {
        id: "mock-fr-002",
        title: "Schuhputzer-Masche",
        category: FraudCategory.STREET_SCAM,
        location: "Sultanahmet",
        coordinates: { latitude: 41.0082, longitude: 28.9784 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 24,
        description:
            'Schuhputzer lässt Bürste fallen. Bietet "kostenlose" Reinigung an, verlangt dann 50-100₺.',
        createdAt: now - hours(1),
        tags: ["scam_attempt", "aggressive", "tourist_trap"],
    },
    {
        id: "mock-fr-003",
        title: "Unbestelltes Brot berechnet",
        category: FraudCategory.RESTAURANT,
        location: "Sultanahmet",
        coordinates: { latitude: 41.0062, longitude: 28.9739 },
        riskLevel: RiskLevel.HIGH,
        confirmCount: 15,
        description:
            "Brot, Wasser und Vorspeisen kommen ungefragt. Alles auf der Rechnung. Kellner wird aggressiv bei Beschwerden.",
        createdAt: now - hours(5),
        tags: ["hidden_fees", "overpriced", "aggressive"],
    },

    // ═══ TAKSIM / BEYOĞLU / İSTIKLAL ═══
    {
        id: "mock-fr-004",
        title: '"Lass uns trinken"-Falle',
        category: FraudCategory.NIGHTLIFE,
        location: "Beyoğlu",
        coordinates: { latitude: 41.037, longitude: 28.985 },
        riskLevel: RiskLevel.HIGH,
        confirmCount: 32,
        description:
            "Freundlicher Fremder lockt Solo-Reisende in eine Bar. Rechnung: 2000-5000₺. Security verhindert Verlassen.",
        createdAt: now - hours(3),
        tags: ["scam_attempt", "aggressive", "overpriced"],
    },
    {
        id: "mock-fr-005",
        title: "Taschendiebstahl in der Menge",
        category: FraudCategory.PICKPOCKET,
        location: "İstiklal-Straße",
        coordinates: { latitude: 41.0339, longitude: 28.9776 },
        riskLevel: RiskLevel.HIGH,
        confirmCount: 47,
        description:
            "Häufige Taschendiebstähle bei Straßenaufführungen. Gruppen lenken ab, einer greift zu.",
        createdAt: now - hours(0.5),
        tags: ["unsafe"],
    },
    {
        id: "mock-fr-006",
        title: "Friseur mit versteckten Extras",
        category: FraudCategory.BARBER,
        location: "Taksim",
        coordinates: { latitude: 41.034, longitude: 28.977 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 14,
        description:
            "Gesichtsmaske, Nasen-Wax, Augenbrauen – alles ohne Absprache. Endpreis 300-500₺ statt 100₺.",
        createdAt: now - hours(6),
        tags: ["hidden_fees", "overpriced", "tourist_trap"],
    },
    {
        id: "mock-fr-007",
        title: "Schlechter Wechselkurs",
        category: FraudCategory.EXCHANGE,
        location: "Taksim",
        coordinates: { latitude: 41.0367, longitude: 28.9853 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 9,
        description:
            'Guter Kurs im Fenster, schlechter Kurs beim Tauschen. Kurs "ändert sich" nach Geldübergabe.',
        createdAt: now - days(1),
        tags: ["scam_attempt", "hidden_fees", "no_receipt"],
    },

    // ═══ GALATA / KARAKÖY ═══
    {
        id: "mock-fr-008",
        title: "Fake-Bosporus-Tour",
        category: FraudCategory.TOUR,
        location: "Karaköy",
        coordinates: { latitude: 41.021, longitude: 28.974 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 6,
        description:
            "50€/Person für 'private' Tour. Boot überfüllt, 30min statt 2h. Keine Getränke trotz Versprechen.",
        createdAt: now - days(2),
        tags: ["scam_attempt", "overpriced", "tourist_trap"],
    },

    // ═══ EMINÖNÜ ═══
    {
        id: "mock-fr-009",
        title: "Parfüm- und Rosenverkäufer",
        category: FraudCategory.STREET_SCAM,
        location: "Eminönü",
        coordinates: { latitude: 41.0165, longitude: 28.9714 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 20,
        description:
            'Straßenverkäufer drücken dir Rose oder Parfüm in die Hand: "Geschenk". Dann fordern sie aggressiv Geld.',
        createdAt: now - hours(4),
        tags: ["aggressive", "scam_attempt", "tourist_trap"],
    },
    {
        id: "mock-fr-010",
        title: "Überteuerte Gewürze",
        category: FraudCategory.SHOP,
        location: "Gewürzbasar",
        businessName: "Mısır Çarşısı",
        coordinates: { latitude: 41.0163, longitude: 28.9706 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 16,
        description:
            "Gratis-Tee + Probieren. Dann Druck zu kaufen. Preise 5-10x über Supermarkt-Niveau.",
        createdAt: now - hours(8),
        tags: ["overpriced", "pressure_sell", "tourist_trap"],
    },

    // ═══ GRAND BAZAAR ═══
    {
        id: "mock-fr-011",
        title: "Gefälschte Lederwaren",
        category: FraudCategory.SHOP,
        location: "Grand Bazaar",
        businessName: "Kapalıçarşı",
        coordinates: { latitude: 41.0106, longitude: 28.9681 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 18,
        description:
            'Kunstleder als echtes Leder. Preis erst hoch, dann "runtergehandelt" – immer noch zu teuer.',
        createdAt: now - days(1),
        tags: ["fake_product", "overpriced", "pressure_sell"],
    },

    // ═══ GALATABRÜCKE ═══
    {
        id: "mock-fr-012",
        title: "Armband-Masche",
        category: FraudCategory.STREET_SCAM,
        location: "Galatabrücke",
        coordinates: { latitude: 41.02, longitude: 28.9735 },
        riskLevel: RiskLevel.MODERATE,
        confirmCount: 28,
        description:
            'Zwei Personen knüpfen schnell ein "Freundschaftsarmband" um dein Handgelenk. Dann 100-200₺ gefordert.',
        createdAt: now - hours(1.5),
        tags: ["scam_attempt", "aggressive", "tourist_trap"],
    },
];

/**
 * Mock-Daten nach Kategorie filtern
 */
export function getMockFraudReports(
    category?: FraudCategory
): FraudReportMock[] {
    if (!category || category === FraudCategory.ALL) {
        return MOCK_FRAUD_REPORTS;
    }
    return MOCK_FRAUD_REPORTS.filter((r) => r.category === category);
}
