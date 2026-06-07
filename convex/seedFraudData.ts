import { v } from "convex/values";
import { internalMutation } from "./_generated/server";

/**
 * Seed-Daten für Betrugs-Hotspots in Istanbul
 *
 * Basierend auf Recherche zu häufigen Betrugsfällen in der Türkei.
 * Alle Koordinaten sind echte Orte in Istanbul.
 *
 * Aufruf via Convex Dashboard → Functions → seedFraudData:seed
 * Oder via CLI: npx convex run seedFraudData:seed
 *
 * ACHTUNG: Diese Funktion erstellt die Daten mit status "approved",
 * da es Seed-Daten sind die du als Admin bereits "geprüft" hast.
 */

interface SeedReport {
  category:
    | "restaurant"
    | "barber"
    | "shop"
    | "street_scam"
    | "nightlife"
    | "exchange"
    | "pickpocket"
    | "hotel"
    | "tour"
    | "health"
    | "other";
  title: string;
  description: string;
  tags: string[];
  latitude: number;
  longitude: number;
  locationName: string;
  businessName?: string;
  address?: string;
  riskLevel: "low" | "moderate" | "high";
  confirmCount: number;
}

const SEED_REPORTS: SeedReport[] = [
  // ═══════════════════════════════════════════════════
  // SULTANAHMET / ALTSTADT
  // ═══════════════════════════════════════════════════
  {
    category: "restaurant",
    title: "Touristen-Speisekarte mit doppelten Preisen",
    description:
      "Restaurant in der Nähe der Blauen Moschee zeigt Touristen eine andere Speisekarte mit deutlich höheren Preisen. Einheimische zahlen weniger. Kein Preisaushang an der Tür.",
    tags: ["overpriced", "tourist_trap", "no_receipt"],
    latitude: 41.0054,
    longitude: 28.9768,
    locationName: "Sultanahmet",
    address: "Sultanahmet Meydanı, Fatih",
    riskLevel: "high",
    confirmCount: 12,
  },
  {
    category: "street_scam",
    title: "Schuhputzer-Masche",
    description:
      'Schuhputzer lässt absichtlich seine Bürste fallen. Wenn du sie aufhebst, bietet er dir eine "kostenlose" Reinigung an. Danach verlangt er 50-100₺. Sehr aufdringlich.',
    tags: ["scam_attempt", "aggressive", "tourist_trap"],
    latitude: 41.0082,
    longitude: 28.9784,
    locationName: "Sultanahmet",
    address: "Divanyolu Cad., Sultanahmet",
    riskLevel: "moderate",
    confirmCount: 24,
  },
  {
    category: "shop",
    title: "Gefälschte Lederwaren im Basar",
    description:
      "Mehrere Geschäfte verkaufen gefälschte Lederwaren als echtes Leder. Preise werden zunächst extrem hoch angesetzt und dann 'heruntergehandelt' – der Endpreis ist immer noch zu hoch für Kunstleder.",
    tags: ["fake_product", "overpriced", "pressure_sell"],
    latitude: 41.0106,
    longitude: 28.9681,
    locationName: "Grand Bazaar",
    businessName: "Kapalıçarşı",
    address: "Beyazıt Mah., Fatih",
    riskLevel: "moderate",
    confirmCount: 18,
  },
  {
    category: "tour",
    title: "Unlizenzierter Tourguide",
    description:
      "Person gibt sich als offizieller Tourguide aus, hat aber keine TURSAB-Lizenz. Bietet 'exklusive' Touren an, die zu bestimmten Geschäften führen wo er Provision bekommt.",
    tags: ["scam_attempt", "tourist_trap"],
    latitude: 41.0086,
    longitude: 28.9802,
    locationName: "Hagia Sophia",
    address: "Ayasofya Meydanı, Sultanahmet",
    riskLevel: "moderate",
    confirmCount: 8,
  },
  {
    category: "restaurant",
    title: "Unbestelltes Brot und Wasser berechnet",
    description:
      "Restaurant bringt unaufgefordert Brot, Wasser und Vorspeisen an den Tisch. Alles wird auf der Rechnung berechnet. Bei Beschwerden wird der Kellner aggressiv.",
    tags: ["hidden_fees", "overpriced", "aggressive"],
    latitude: 41.0062,
    longitude: 28.9739,
    locationName: "Sultanahmet",
    address: "Akbıyık Cad., Sultanahmet",
    riskLevel: "high",
    confirmCount: 15,
  },

  // ═══════════════════════════════════════════════════
  // TAKSIM / BEYOĞLU / ISTIKLAL
  // ═══════════════════════════════════════════════════
  {
    category: "nightlife",
    title: '"Lass uns trinken gehen"-Falle',
    description:
      "Freundlicher Fremder spricht Solo-Reisende an, wird schnell zum 'Freund' und schlägt eine Bar vor. Dort gesellen sich weitere Personen dazu. Die Rechnung beträgt dann 2000-5000₺. Einschüchterung bei Weigerung zu zahlen.",
    tags: ["scam_attempt", "aggressive", "overpriced"],
    latitude: 41.0370,
    longitude: 28.9850,
    locationName: "Beyoğlu",
    address: "İstiklal Cad., Beyoğlu",
    riskLevel: "high",
    confirmCount: 32,
  },
  {
    category: "pickpocket",
    title: "Taschendiebstahl in der Menge",
    description:
      "Häufige Taschendiebstähle in der belebten İstiklal-Straße, besonders bei Straßenaufführungen und vor Geschäften. Gruppen lenken ab während einer zugreift.",
    tags: ["unsafe", "scam_attempt"],
    latitude: 41.0339,
    longitude: 28.9776,
    locationName: "İstiklal-Straße",
    address: "İstiklal Cad., Beyoğlu",
    riskLevel: "high",
    confirmCount: 47,
  },
  {
    category: "barber",
    title: "Friseur mit versteckten Extras",
    description:
      "Friseur führt ohne vorherige Absprache Extras durch (Gesichtsmaske, Nasenhaare wachsen, Augenbrauen). Am Ende wird alles einzeln berechnet – Gesamtpreis oft 300-500₺ statt der erwarteten 100₺.",
    tags: ["hidden_fees", "overpriced", "tourist_trap"],
    latitude: 41.0340,
    longitude: 28.9770,
    locationName: "Beyoğlu",
    address: "Sıraselviler Cad., Taksim",
    riskLevel: "moderate",
    confirmCount: 14,
  },
  {
    category: "exchange",
    title: "Schlechter Wechselkurs ohne Aushang",
    description:
      "Geldwechselstube zeigt guten Kurs im Fenster, berechnet aber einen deutlich schlechteren Kurs beim Tauschen. Keine offizielle Quittung. Kurs ändert sich 'plötzlich' nachdem das Geld übergeben wurde.",
    tags: ["scam_attempt", "hidden_fees", "no_receipt"],
    latitude: 41.0367,
    longitude: 28.9853,
    locationName: "Taksim",
    address: "Taksim Meydanı, Beyoğlu",
    riskLevel: "moderate",
    confirmCount: 9,
  },
  {
    category: "other",
    title: "Kartenterminal-Betrug",
    description:
      "Beim Bezahlen mit Karte wird ein deutlich höherer Betrag eingetippt als vereinbart – z.B. 1500₺ statt 150₺. Immer den Betrag auf dem Terminal prüfen bevor du die PIN eingibst!",
    tags: ["card_fraud", "scam_attempt"],
    latitude: 41.0320,
    longitude: 28.9845,
    locationName: "İstiklal",
    address: "İstiklal Cad., Beyoğlu",
    riskLevel: "high",
    confirmCount: 11,
  },

  // ═══════════════════════════════════════════════════
  // GALATA / KARAKÖY
  // ═══════════════════════════════════════════════════
  {
    category: "tour",
    title: "Fake-Bosporus-Tour",
    description:
      "Am Hafen werden 'private' Bosporus-Touren für 50€ pro Person angeboten. Das Boot ist überfüllt, die Tour dauert nur 30min statt der versprochenen 2 Stunden. Kein Getränk inklusive trotz Versprechen.",
    tags: ["scam_attempt", "overpriced", "tourist_trap"],
    latitude: 41.0210,
    longitude: 28.9740,
    locationName: "Karaköy",
    address: "Karaköy İskelesi, Beyoğlu",
    riskLevel: "moderate",
    confirmCount: 6,
  },
  {
    category: "restaurant",
    title: "Fischrestaurant mit falscher Gewichtsangabe",
    description:
      "Restaurant zeigt frischen Fisch, wiegt ihn angeblich vor den Augen des Kunden. Das angezeigte Gewicht ist deutlich höher als das tatsächliche. Preis pro Kilo ist schon überhöht.",
    tags: ["overpriced", "scam_attempt", "no_receipt"],
    latitude: 41.0175,
    longitude: 28.9735,
    locationName: "Karaköy",
    address: "Kemankeş Cad., Karaköy",
    riskLevel: "high",
    confirmCount: 10,
  },

  // ═══════════════════════════════════════════════════
  // EMINÖNÜ / SIRKECI
  // ═══════════════════════════════════════════════════
  {
    category: "street_scam",
    title: "Parfüm- und Rosenverkäufer",
    description:
      'Straßenverkäufer drücken dir eine Rose oder ein Parfüm-Muster in die Hand und sagen "Geschenk". Dann fordern sie aggressiv Geld. Besonders vor Restaurants und Moscheen.',
    tags: ["aggressive", "scam_attempt", "tourist_trap"],
    latitude: 41.0165,
    longitude: 28.9714,
    locationName: "Eminönü",
    address: "Eminönü Meydanı, Fatih",
    riskLevel: "moderate",
    confirmCount: 20,
  },
  {
    category: "shop",
    title: "Gewürzladen mit überhöhten Preisen",
    description:
      "Im Gewürzbasar werden Touristen in Geschäfte gelockt mit 'Probieren kostet nichts'. Dann wird Tee serviert und der Druck zu kaufen steigt. Preise sind 5-10x höher als im normalen Supermarkt.",
    tags: ["overpriced", "pressure_sell", "tourist_trap"],
    latitude: 41.0163,
    longitude: 28.9706,
    locationName: "Gewürzbasar",
    businessName: "Mısır Çarşısı",
    address: "Eminönü, Fatih",
    riskLevel: "moderate",
    confirmCount: 16,
  },
  {
    category: "pickpocket",
    title: "Taschendiebstahl auf der Fähre",
    description:
      "Auf der Eminönü-Kadıköy-Fähre und beim Ein-/Aussteigen kommt es häufig zu Taschendiebstählen. Besonders in der Rushhour und bei Touristen mit offenen Taschen.",
    tags: ["unsafe"],
    latitude: 41.0172,
    longitude: 28.9680,
    locationName: "Eminönü İskelesi",
    address: "Eminönü İskelesi, Fatih",
    riskLevel: "moderate",
    confirmCount: 13,
  },

  // ═══════════════════════════════════════════════════
  // KADIKOY (ASIATISCHE SEITE)
  // ═══════════════════════════════════════════════════
  {
    category: "barber",
    title: "Barbershop ohne Preisliste",
    description:
      "Friseur in der Nähe des Kadıköy-Marktes hat keine offizielle Preisliste (Berberler Odası Tarife Listesi) ausgehängt. Preis wird erst nach dem Schnitt mitgeteilt und ist doppelt so hoch wie üblich.",
    tags: ["overpriced", "hidden_fees", "no_receipt"],
    latitude: 41.0002,
    longitude: 29.0256,
    locationName: "Kadıköy",
    address: "Söğütlüçeşme Cad., Kadıköy",
    riskLevel: "low",
    confirmCount: 5,
  },

  // ═══════════════════════════════════════════════════
  // BESIKTAS / ORTAKÖY
  // ═══════════════════════════════════════════════════
  {
    category: "restaurant",
    title: "Überteuerte Kumpir am Bosporus",
    description:
      "Kumpir-Stände am Ortaköy-Platz verlangen von Touristen 150-200₺ für eine Kartoffel die normalerweise 60-80₺ kostet. Kein Preisschild sichtbar. Verschiedene Preise für Touristen und Einheimische.",
    tags: ["overpriced", "tourist_trap"],
    latitude: 41.0475,
    longitude: 29.0274,
    locationName: "Ortaköy",
    address: "Ortaköy Meydanı, Beşiktaş",
    riskLevel: "moderate",
    confirmCount: 7,
  },

  // ═══════════════════════════════════════════════════
  // FLUGHAFEN / TRANSPORT
  // ═══════════════════════════════════════════════════
  {
    category: "exchange",
    title: "Wechselstube am Flughafen mit schlechtem Kurs",
    description:
      "Geldwechselstuben im Istanbul Airport bieten deutlich schlechtere Kurse als in der Stadt. Bis zu 10% Unterschied. Besser erst in der Stadt oder am ATM Geld holen.",
    tags: ["overpriced", "tourist_trap"],
    latitude: 41.2615,
    longitude: 28.7420,
    locationName: "Istanbul Airport (IST)",
    address: "İstanbul Havalimanı, Arnavutköy",
    riskLevel: "low",
    confirmCount: 22,
  },

  // ═══════════════════════════════════════════════════
  // GESUNDHEIT
  // ═══════════════════════════════════════════════════
  {
    category: "health",
    title: "Apotheke mit überhöhten Preisen für Touristen",
    description:
      "Apotheke in Sultanahmet verlangt für Standard-Medikamente (Ibuprofen, Sonnencreme) den 3-fachen Preis. Immer nach dem offiziellen Preis fragen und auf der Verpackung nachschauen.",
    tags: ["overpriced", "tourist_trap"],
    latitude: 41.0070,
    longitude: 28.9750,
    locationName: "Sultanahmet",
    address: "Divanyolu Cad., Sultanahmet",
    riskLevel: "low",
    confirmCount: 4,
  },

  // ═══════════════════════════════════════════════════
  // HOTEL / UNTERKUNFT
  // ═══════════════════════════════════════════════════
  {
    category: "hotel",
    title: "Versteckte Resort-Gebühren",
    description:
      "Hotel berechnet bei Check-out zusätzliche 'Resort Fee', 'Klima-Gebühr' und 'Reinigungsgebühr' die bei der Buchung nicht erwähnt wurden. Insgesamt 30-50€ extra.",
    tags: ["hidden_fees", "scam_attempt"],
    latitude: 41.0045,
    longitude: 28.9780,
    locationName: "Sultanahmet",
    address: "Küçük Ayasofya Mah., Sultanahmet",
    riskLevel: "moderate",
    confirmCount: 3,
  },

  // ═══════════════════════════════════════════════════
  // NIGHTLIFE / CLUBS
  // ═══════════════════════════════════════════════════
  {
    category: "nightlife",
    title: "Club mit erzwungener Mindestverzehr",
    description:
      "Club am Taksim-Platz lockt mit 'Free Entry'. Drinnen wird eine Mindestverzehr von 500₺ pro Person verlangt. Getränkepreise stehen nicht auf der Karte. Security verhindert das Verlassen ohne Bezahlung.",
    tags: ["hidden_fees", "aggressive", "scam_attempt"],
    latitude: 41.0368,
    longitude: 28.9836,
    locationName: "Taksim",
    address: "Balo Sok., Beyoğlu",
    riskLevel: "high",
    confirmCount: 19,
  },

  // ═══════════════════════════════════════════════════
  // STREET SCAM
  // ═══════════════════════════════════════════════════
  {
    category: "street_scam",
    title: "Armband-Masche an der Galatabrücke",
    description:
      'Zwei Personen nähern sich Touristen und knüpfen schnell ein "Freundschaftsarmband" um das Handgelenk. Danach verlangen sie 100-200₺. Werden aggressiv bei Weigerung.',
    tags: ["scam_attempt", "aggressive", "tourist_trap"],
    latitude: 41.0200,
    longitude: 28.9735,
    locationName: "Galatabrücke",
    address: "Galata Köprüsü, Eminönü",
    riskLevel: "moderate",
    confirmCount: 28,
  },
];

/**
 * Seed-Mutation: Importiert alle Testdaten in die Datenbank
 *
 * Verwendung:
 * 1. Im Convex Dashboard: Functions → seedFraudData → seed → Run
 * 2. Via CLI: npx convex run seedFraudData:seed
 *
 * Benötigt ein existierendes Admin-Profil für userId.
 * Falls kein Profil existiert, wird ein System-Profil erstellt.
 */
export const seed = internalMutation({
  args: {},
  handler: async (ctx) => {
    // Prüfe ob bereits Seed-Daten existieren
    const existingReports = await ctx.db
      .query("fraudReports")
      .take(1);

    if (existingReports.length > 0) {
      console.log(
        `⚠️ Es existieren bereits ${existingReports.length}+ Fraud-Reports. ` +
          "Lösche zuerst die bestehenden Daten oder nutze seedFraudData:clearAndReseed."
      );
      return { inserted: 0, skipped: true };
    }

    // System-Profil erstellen oder finden (für Seed-Daten)
    let systemProfile = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", "system:seed-data")
      )
      .first();

    if (!systemProfile) {
      const profileId = await ctx.db.insert("profiles", {
        tokenIdentifier: "system:seed-data",
        email: "system@gurbetci.app",
        displayName: "GurbetciApp System",
        trustScore: 100,
        reportsCount: 0,
        isBanned: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      systemProfile = await ctx.db.get(profileId);
    }

    if (!systemProfile) {
      throw new Error("System-Profil konnte nicht erstellt werden.");
    }

    // Alle Seed-Reports einfügen
    let inserted = 0;
    for (const report of SEED_REPORTS) {
      await ctx.db.insert("fraudReports", {
        userId: systemProfile._id,
        tokenIdentifier: "system:seed-data",
        category: report.category,
        title: report.title,
        description: report.description,
        tags: report.tags,
        latitude: report.latitude,
        longitude: report.longitude,
        locationName: report.locationName,
        businessName: report.businessName,
        address: report.address,
        gpsVerified: true,
        riskLevel: report.riskLevel,
        confirmCount: report.confirmCount,
        status: "approved", // Seed-Daten sind bereits geprüft
        createdAt: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000, // Zufällig in den letzten 7 Tagen
      });
      inserted++;
    }

    // Report-Counter im System-Profil aktualisieren
    await ctx.db.patch(systemProfile._id, {
      reportsCount: inserted,
      updatedAt: Date.now(),
    });

    console.log(`✅ ${inserted} Fraud-Reports erfolgreich importiert.`);
    return { inserted, skipped: false };
  },
});

/**
 * Alle Seed-Daten löschen und neu importieren
 */
export const clearAndReseed = internalMutation({
  args: {},
  handler: async (ctx) => {
    // Alle bestehenden Reports vom System-User löschen
    const systemReports = await ctx.db
      .query("fraudReports")
      .withIndex("by_user", (q) =>
        q.eq("tokenIdentifier", "system:seed-data")
      )
      .collect();

    for (const report of systemReports) {
      await ctx.db.delete(report._id);
    }

    console.log(`🗑️ ${systemReports.length} alte Seed-Reports gelöscht.`);

    // System-Profil zurücksetzen
    const systemProfile = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", "system:seed-data")
      )
      .first();

    if (systemProfile) {
      await ctx.db.patch(systemProfile._id, {
        reportsCount: 0,
        updatedAt: Date.now(),
      });
    }

    // Neu importieren (direkt hier, um Race Conditions zu vermeiden)
    let profile = systemProfile;
    if (!profile) {
      const profileId = await ctx.db.insert("profiles", {
        tokenIdentifier: "system:seed-data",
        email: "system@gurbetci.app",
        displayName: "GurbetciApp System",
        trustScore: 100,
        reportsCount: 0,
        isBanned: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      profile = await ctx.db.get(profileId);
    }

    if (!profile) {
      throw new Error("System-Profil konnte nicht erstellt werden.");
    }

    let inserted = 0;
    for (const report of SEED_REPORTS) {
      await ctx.db.insert("fraudReports", {
        userId: profile._id,
        tokenIdentifier: "system:seed-data",
        category: report.category,
        title: report.title,
        description: report.description,
        tags: report.tags,
        latitude: report.latitude,
        longitude: report.longitude,
        locationName: report.locationName,
        businessName: report.businessName,
        address: report.address,
        gpsVerified: true,
        riskLevel: report.riskLevel,
        confirmCount: report.confirmCount,
        status: "approved",
        createdAt: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
      });
      inserted++;
    }

    await ctx.db.patch(profile._id, {
      reportsCount: inserted,
      updatedAt: Date.now(),
    });

    console.log(`✅ ${inserted} Fraud-Reports neu importiert.`);
    return { deleted: systemReports.length, inserted };
  },
});
