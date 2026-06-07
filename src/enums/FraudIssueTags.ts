/**
 * Problem-Tags für Betrugs-Meldungen (Multi-Select)
 *
 * Analog zum Tag-System in taxiReport.tsx (ISSUE_CATEGORIES).
 * Nutzer können mehrere Tags pro Meldung auswählen.
 *
 * Diese IDs werden als Array in convex/schema.ts → fraudReports.tags gespeichert.
 */

export const FRAUD_ISSUE_TAGS = [
    { id: "overpriced",      label: { de: "💰 Überhöhte Preise",        tr: "💰 Fahiş Fiyat",              en: "💰 Overpriced"          }, color: "#ef4444" },
    { id: "hidden_fees",     label: { de: "💸 Versteckte Gebühren",     tr: "💸 Gizli Ücretler",           en: "💸 Hidden Fees"         }, color: "#dc2626" },
    { id: "rude_staff",      label: { de: "😤 Unfreundlich",            tr: "😤 Kaba Davranış",            en: "😤 Rude Staff"          }, color: "#92400e" },
    { id: "aggressive",      label: { de: "😠 Aggressiv / Bedrohend",   tr: "😠 Agresif / Tehditkar",      en: "😠 Aggressive"          }, color: "#b91c1c" },
    { id: "scam_attempt",    label: { de: "🚨 Betrugsversuch",          tr: "🚨 Dolandırıcılık Girişimi",  en: "🚨 Scam Attempt"        }, color: "#7f1d1d" },
    { id: "no_receipt",      label: { de: "🧾 Keine Quittung",          tr: "🧾 Fiş Verilmedi",           en: "🧾 No Receipt"          }, color: "#f59e0b" },
    { id: "fake_product",    label: { de: "❌ Gefälschte Ware",         tr: "❌ Sahte Ürün",               en: "❌ Fake Product"         }, color: "#ea580c" },
    { id: "hygiene",         label: { de: "🧹 Hygienemangel",           tr: "🧹 Hijyen Eksikliği",        en: "🧹 Hygiene Issue"       }, color: "#78716c" },
    { id: "tourist_trap",    label: { de: "🪤 Touristenfalle",          tr: "🪤 Turist Tuzağı",           en: "🪤 Tourist Trap"        }, color: "#d97706" },
    { id: "food_poisoning",  label: { de: "🤢 Lebensmittelvergiftung",  tr: "🤢 Gıda Zehirlenmesi",       en: "🤢 Food Poisoning"      }, color: "#16a34a" },
    { id: "card_fraud",      label: { de: "💳 Kartenbetrug",            tr: "💳 Kart Dolandırıcılığı",    en: "💳 Card Fraud"          }, color: "#7c3aed" },
    { id: "pressure_sell",   label: { de: "🔊 Hochdruck-Verkauf",       tr: "🔊 Baskılı Satış",           en: "🔊 Pressure Selling"    }, color: "#2563eb" },
    { id: "unsafe",          label: { de: "⚠️ Unsicher",               tr: "⚠️ Güvensiz",                en: "⚠️ Unsafe"              }, color: "#4b5563" },
    { id: "other",           label: { de: "📝 Sonstiges",               tr: "📝 Diğer",                   en: "📝 Other"               }, color: "#6b7280" },
] as const;

export type FraudIssueTagId = (typeof FRAUD_ISSUE_TAGS)[number]["id"];

/**
 * Hilfsfunktion: Tags nach Sprache holen
 */
export function getTagLabel(tagId: FraudIssueTagId, lang: "de" | "tr" | "en" = "de"): string {
    const tag = FRAUD_ISSUE_TAGS.find((t) => t.id === tagId);
    return tag ? tag.label[lang] : tagId;
}

/**
 * Hilfsfunktion: Tag-Farbe holen
 */
export function getTagColor(tagId: FraudIssueTagId): string {
    const tag = FRAUD_ISSUE_TAGS.find((t) => t.id === tagId);
    return tag?.color ?? "#6b7280";
}
