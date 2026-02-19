import { LegalCategory } from '@/src/enums/LegalCategory';

/**
 * Offizielle Quelle eines Rechts-Artikels
 */
export interface LegalSource {
    name: string;           // z.B. "Resmî Gazete"
    websiteUrl: string;     // z.B. "https://www.resmigazete.gov.tr/"
}

/**
 * Ein kuratierter Rechts-Informations-Artikel
 */
export interface LegalArticle {
    id: string;
    title: string;                  // Kurztitel (DE)
    titleTr: string;                // Titel auf Türkisch
    summary: string;                // Zusammenfassung (DE, 2-3 Sätze)
    content: string;                // Volltext (DE)
    category: LegalCategory;
    tags: string[];                 // z.B. ["e-devlet", "tapu", "dolandırıcılık"]
    source: LegalSource;            // Offizielle Quelle
    sourceUrl: string;              // Link zum Originaldokument
    publishedAt: Date;
    isFraudWarning: boolean;        // Markiert betrugsrelevante Artikel prominent
    eDevletTip?: string;            // Optional: E-Devlet Hinweis/Tipp
}
