import { LegalArticle, LegalSource } from '@/src/types/legalArticle';
import { LegalCategory } from '@/src/enums/LegalCategory';

// Offizielle Quellen
const SOURCES: Record<string, LegalSource> = {
    RESMI_GAZETE: {
        name: "Resmî Gazete",
        websiteUrl: "https://www.resmigazete.gov.tr/",
    },
    MEVZUAT: {
        name: "Mevzuat Bilgi Sistemi",
        websiteUrl: "https://www.mevzuat.gov.tr/",
    },
    GIB: {
        name: "Gelir İdaresi Başkanlığı",
        websiteUrl: "https://www.gib.gov.tr/",
    },
    TICARET: {
        name: "Ticaret Bakanlığı",
        websiteUrl: "https://www.ticaret.gov.tr/",
    },
    GOC: {
        name: "Göç İdaresi",
        websiteUrl: "https://www.goc.gov.tr/",
    },
};

export const mockLegalArticles: LegalArticle[] = [
    // ============ ZOLL & EINFUHR ============
    {
        id: "customs-1",
        title: "Zoll-Freigrenzen: Was du in die Türkei mitnehmen darfst",
        titleTr: "Gümrük Muafiyet Sınırları",
        summary: "Viele Gurbetçi werden am Zoll überrascht – diese Freigrenzen musst du kennen. Bei Überschreitung drohen hohe Strafen und Beschlagnahmung.",
        content: `Die türkische Zollbehörde hat klare Regeln für Waren, die ins Land eingeführt werden dürfen:\n\n**Persönliche Gegenstände:**\n- Kleidung und persönliche Gegenstände sind zollfrei\n- Geschenke bis zu einem Wert von 430 € (Stand 2026)\n\n**Elektronik:**\n- 1 Laptop, 1 Tablet, 1 Smartphone pro Person\n- Zusätzliche Geräte müssen beim Zoll angemeldet werden\n- Nicht angemeldete Handys werden nach 120 Tagen gesperrt (IMEI-Registrierung)\n\n**Bargeld:**\n- Bis zu 10.000 USD (oder Gegenwert) zollfrei\n- Höhere Beträge MÜSSEN deklariert werden\n- Nichtdeklaration = Straftat!\n\n**Lebensmittel:**\n- Keine frischen Milchprodukte, Fleisch oder Pflanzen\n- Verarbeitete Lebensmittel in begrenzter Menge erlaubt\n\n**Goldschmuck:**\n- Persönlicher Goldschmuck ist erlaubt\n- Gold als Wertanlage (Barren) muss deklariert werden`,
        category: LegalCategory.CUSTOMS,
        tags: ["zoll", "freigrenzen", "einfuhr", "elektronik", "bargeld"],
        source: SOURCES.TICARET,
        sourceUrl: "https://www.ticaret.gov.tr/gumruk-islemleri",
        publishedAt: new Date("2026-01-15"),
        isFraudWarning: false,
    },
    {
        id: "customs-2",
        title: "⚠️ IMEI-Sperre: Handy in der Türkei registrieren",
        titleTr: "IMEI Kaydı: Telefonunuzu Türkiye'de Kayıt Ettirin",
        summary: "Wer ein ausländisches Handy länger als 120 Tage in der Türkei nutzt, muss es registrieren lassen – sonst wird es gesperrt. Betrüger bieten illegale IMEI-Registrierungen an!",
        content: `**Das IMEI-Problem:**\nJedes Mobiltelefon hat eine eindeutige IMEI-Nummer. Die Türkei verlangt, dass ausländische Handys registriert werden, wenn sie länger als 120 Tage mit einer türkischen SIM-Karte genutzt werden.\n\n**Was passiert ohne Registrierung?**\n- Nach 120 Tagen wird das Gerät im türkischen Netz gesperrt\n- Die Sperre betrifft nur türkische SIM-Karten, WLAN funktioniert weiter\n\n**So registrierst du dein Handy:**\n1. Gehe zum nächsten Vergi Dairesi (Finanzamt)\n2. Bringe deinen Reisepass und das Handy mit\n3. Zahle die Registrierungsgebühr (ca. 20.000 TL, Stand 2026)\n4. Die Registrierung wird innerhalb von 1-2 Tagen aktiviert\n\n**⚠️ BETRUGSWARNUNG:**\nEs gibt Betrüger, die "günstige IMEI-Registrierung" anbieten. Diese nutzen gestohlene oder gefälschte IMEI-Nummern. Das ist illegal und kann zur Beschlagnahmung des Handys führen!`,
        category: LegalCategory.CUSTOMS,
        tags: ["imei", "handy", "registrierung", "betrug", "sim-karte"],
        source: SOURCES.TICARET,
        sourceUrl: "https://www.btk.gov.tr/",
        publishedAt: new Date("2026-02-01"),
        isFraudWarning: true,
        eDevletTip: "Über E-Devlet kannst du unter 'IMEI Kayıt' prüfen, ob dein Handy registriert ist und den Status der Registrierung einsehen.",
    },

    // ============ IMMOBILIEN ============
    {
        id: "property-1",
        title: "⚠️ Tapu-Betrug: Grundstücke, die dem Verkäufer nicht gehören",
        titleTr: "Tapu Dolandırıcılığı: Sahte Satıcılar",
        summary: "Eine der häufigsten Betrugsmaschen: Grundstücke werden von Personen verkauft, die gar nicht der Eigentümer sind. So schützt du dich mit E-Devlet!",
        content: `**Das Problem:**\nBesonders Auslandstürken sind von Tapu-Betrug betroffen. Betrüger geben sich als Eigentümer aus und verkaufen Grundstücke, die ihnen nicht gehören. Oft werden gefälschte Tapu-Urkunden vorgelegt.\n\n**So funktioniert der Betrug:**\n1. Der Betrüger zeigt eine gefälschte oder kopierte Tapu-Urkunde\n2. Er drängt auf schnellen Abschluss ("Ein anderer Käufer wartet")\n3. Er verlangt Anzahlung in bar, bevor der Notar eingeschaltet wird\n4. Nach der Zahlung ist der Betrüger verschwunden\n\n**So schützt du dich:**\n- NIEMALS ohne Tapu-Prüfung kaufen\n- IMMER über das offizielle Tapu-Amt (Tapu ve Kadastro) prüfen lassen\n- KEINEN Handschlag-Deal – alles über den Notar abwickeln\n- Anzahlungen nur auf Treuhandkonten\n- Bei Doppelverkäufen: Prüfe ob Belastungen auf dem Grundstück liegen\n\n**Wie du den echten Eigentümer prüfst:**\nÜber E-Devlet kannst du eine Tapu-Abfrage machen. Gehe zu "Tapu Bilgileri Sorgulama" im E-Devlet Portal und gib die Grundstücksdaten ein. So siehst du sofort, wer der tatsächliche Eigentümer ist.`,
        category: LegalCategory.PROPERTY,
        tags: ["tapu", "grundstück", "betrug", "e-devlet", "notar", "dolandırıcılık"],
        source: SOURCES.MEVZUAT,
        sourceUrl: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf",
        publishedAt: new Date("2026-01-20"),
        isFraudWarning: true,
        eDevletTip: "Über E-Devlet → 'Tapu Bilgileri Sorgulama' kannst du den echten Eigentümer eines Grundstücks prüfen, bevor du kaufst. Das ist KOSTENLOS und dauert nur wenige Minuten!",
    },
    {
        id: "property-2",
        title: "Immobilienkauf als Auslandstürke: Was du wissen musst",
        titleTr: "Yurt Dışında Yaşayanlar İçin Gayrimenkul Alım Rehberi",
        summary: "Grundstückskauf in der Türkei für im Ausland lebende Türken – Ablauf, Steuern und häufige Fehler beim Tapu-Verfahren.",
        content: `**Voraussetzungen:**\n- Gültiger Reisepass oder Nüfus Cüzdanı\n- Türkische Steuernummer (Vergi Numarası)\n- Für Nicht-Staatsbürger: Genehmigung vom Militär (Askeri Yasak Bölge Kontrolü)\n\n**Ablauf eines Immobilienkaufs:**\n1. Immobilie besichtigen und Preis verhandeln\n2. Vorvertrag beim Notar (Ön Sözleşme)\n3. Tapu-Amt kontaktieren – Eigentümerprüfung\n4. Verkehrswertgutachten (Değerleme Raporu) – seit 2019 Pflicht!\n5. Tapu-Übertragung beim Tapu Müdürlüğü\n6. Steuern und Gebühren zahlen\n\n**Kosten:**\n- Tapu-Gebühr: 4% des Verkehrswerts (je 2% Käufer & Verkäufer)\n- Notar: ca. 5.000–15.000 TL\n- Değerleme Raporu: ca. 10.000–15.000 TL\n- Döner Sermaye: ca. 2.000 TL\n\n**Häufige Fehler:**\n- Kaufen ohne Değerleme Raporu → Kauf kann angefochten werden\n- Unterwert im Tapu angeben (für Steuervorteil) → STRAFBAR\n- Kein Erdbebenzertifikat prüfen (besonders in Risikogebieten)`,
        category: LegalCategory.PROPERTY,
        tags: ["immobilie", "tapu", "kauf", "steuern", "notar"],
        source: SOURCES.MEVZUAT,
        sourceUrl: "https://www.mevzuat.gov.tr/",
        publishedAt: new Date("2026-02-10"),
        isFraudWarning: false,
        eDevletTip: "Über E-Devlet → 'Tapu ve Kadastro Genel Müdürlüğü' kannst du den Wert und Status deiner Immobilie jederzeit online einsehen.",
    },

    // ============ VERKEHR & MAUT ============
    {
        id: "traffic-1",
        title: "HGS/OGS Maut: Mautfallen für ausländische Kennzeichen",
        titleTr: "HGS/OGS Geçiş Sistemi",
        summary: "Wer mit einem ausländischen Auto in die Türkei fährt, braucht ein Maut-System. Ohne drohen hohe Nachzahlungen und Strafen bei der Ausreise!",
        content: `**Das Maut-System:**\nDie Türkei nutzt zwei elektronische Mautsysteme:\n- **HGS** (Hızlı Geçiş Sistemi) – Aufkleber an der Windschutzscheibe\n- **OGS** (Otomatik Geçiş Sistemi) – Transponder\n\n**Für ausländische Fahrzeuge:**\n1. An der Grenze oder bei PTT (Post) ein HGS kaufen\n2. Guthaben aufladen (mindestens 200 TL empfohlen)\n3. An der Windschutzscheibe anbringen\n\n**⚠️ Achtung:**\n- Ohne HGS/OGS: Jede Mautstation wird als "Verstoß" registriert\n- Die Strafen werden bei der AUSREISE fällig – mit Zinsen!\n- Manche Autovermieter haben kein aktives HGS – vorher prüfen!\n\n**Kosten Beispiele:**\n- Osmangazi Brücke: ca. 400 TL\n- FSM Brücke (İstanbul): ca. 120 TL\n- Avrasya Tüneli: ca. 200 TL\n\n**Guthaben prüfen:**\nÜber die PTT-App oder E-Devlet kannst du dein HGS-Guthaben und vergangene Durchfahrten prüfen.`,
        category: LegalCategory.TRAFFIC,
        tags: ["maut", "hgs", "ogs", "auto", "kennzeichen", "brücke"],
        source: SOURCES.TICARET,
        sourceUrl: "https://www.kgm.gov.tr/",
        publishedAt: new Date("2026-01-25"),
        isFraudWarning: false,
        eDevletTip: "Über E-Devlet → 'HGS Bakiye ve Geçiş Sorgulama' kannst du dein Maut-Guthaben und alle Durchfahrten kontrollieren.",
    },
    {
        id: "traffic-2",
        title: "⚠️ Fahren mit ausländischem Kennzeichen: Frist beachten!",
        titleTr: "Yabancı Plakalı Araç Kullanma Süreleri",
        summary: "Türkische Staatsbürger dürfen ihr ausländisches Auto nur begrenzt in der Türkei fahren. Wer die Frist überschreitet, riskiert die Beschlagnahmung des Fahrzeugs!",
        content: `**Die Regel:**\nTürkische Staatsbürger mit Wohnsitz im Ausland dürfen ihr ausländisch zugelassenes Fahrzeug maximal **2 Jahre** innerhalb eines **3-Jahres-Zeitraums** in der Türkei nutzen.\n\n**Wichtig:**\n- Die Zeit wird bei Ein- und Ausreise am Zoll erfasst\n- Es zählen ALLE Einreisen zusammen (nicht nur der letzte Aufenthalt)\n- Bei Überschreitung: Fahrzeug wird beschlagnahmt + Geldstrafe\n\n**Häufiger Fehler:**\nViele denken, sie können das Auto einfach stehen lassen und die Frist "pausiert". Das ist FALSCH – das Auto gilt als im Land, solange es nicht ausgeführt wird.\n\n**Sonderfälle:**\n- Mietwagen mit türkischem Kennzeichen: Keine Frist-Beschränkung\n- Firmenwagen: Andere Regeln, Zollbefreiung möglich\n- Blue Card Inhaber: Gleiche Regeln wie türkische Staatsbürger`,
        category: LegalCategory.TRAFFIC,
        tags: ["auto", "kennzeichen", "frist", "beschlagnahmung", "zoll"],
        source: SOURCES.TICARET,
        sourceUrl: "https://www.ticaret.gov.tr/gumruk-islemleri/tasit-islemleri",
        publishedAt: new Date("2026-02-05"),
        isFraudWarning: true,
    },

    // ============ STEUERN ============
    {
        id: "tax-1",
        title: "Doppelbesteuerung: Was Auslandstürken wissen müssen",
        titleTr: "Çifte Vergilendirmeyi Önleme Anlaşmaları",
        summary: "Die Türkei hat mit vielen Ländern Doppelbesteuerungsabkommen. So vermeidest du, in beiden Ländern Steuern auf das gleiche Einkommen zu zahlen.",
        content: `**Was ist Doppelbesteuerung?**\nWenn du in Deutschland lebst und in der Türkei Einkommen erzielst (z.B. Mieteinnahmen, Dividenden), könnten beide Länder Steuern verlangen.\n\n**Doppelbesteuerungsabkommen (DBA):**\nDeutschland und die Türkei haben ein DBA, das regelt, welches Land besteuert:\n\n- **Mieteinnahmen** → Besteuerung im Land der Immobilie (Türkei)\n- **Arbeitseinkommen** → Besteuerung im Land des Arbeitsplatzes\n- **Zinsen** → Max. 10-15% Quellensteuer\n- **Renten** → In der Regel im Wohnsitzstaat\n\n**Wichtig für Gurbetçi:**\n- Türkische Mieteinnahmen MÜSSEN in der Türkei versteuert werden\n- In Deutschland sind sie dann steuerfrei (aber mit Progressionsvorbehalt)\n- Steuererklärung in der Türkei ist Pflicht ab bestimmten Grenzen\n\n**Steuerfreibeträge Türkei (2026):**\n- Mieteinnahmen: Erste 33.000 TL steuerfrei\n- Darüber: Progressiver Steuersatz 15-40%`,
        category: LegalCategory.TAX,
        tags: ["steuer", "doppelbesteuerung", "miete", "einkommen", "dba"],
        source: SOURCES.GIB,
        sourceUrl: "https://www.gib.gov.tr/",
        publishedAt: new Date("2026-01-10"),
        isFraudWarning: false,
    },

    // ============ VERBRAUCHERSCHUTZ ============
    {
        id: "consumer-1",
        title: "⚠️ Gefälschte Markenware: Strafen auch für Käufer!",
        titleTr: "Sahte Markalı Ürünler: Alıcılar da Ceza Alabilir",
        summary: "Viele kaufen auf dem Basar vermeintliche Schnäppchen – doch beim Zoll drohen Strafen. Auch der KAUF gefälschter Markenware kann bestraft werden!",
        content: `**Das Problem:**\nAuf türkischen Basaren und in manchen Geschäften werden massenhaft gefälschte Markenprodukte verkauft: Taschen, Uhren, Kleidung, Parfüm.\n\n**Was viele nicht wissen:**\n- Die EINFUHR gefälschter Waren in die EU ist VERBOTEN\n- Beim deutschen Zoll: Beschlagnahmung + Geldstrafe\n- Bei größeren Mengen: Verdacht auf gewerblichen Handel → Strafverfahren\n\n**Strafen in Deutschland:**\n- Beschlagnahmung der Ware\n- Geldstrafe bis zu 10.000€\n- Bei gewerblichem Verdacht: Freiheitsstrafe bis 5 Jahre\n\n**Strafen in der Türkei:**\n- Verkauf gefälschter Ware: Bis 4 Jahre Haft\n- Käufer: Geldstrafe möglich (selten durchgesetzt, aber möglich)\n\n**Tipps:**\n- Keine "zu guten" Angebote für Markenware annehmen\n- Originalverpackung und Rechnung verlangen\n- Im Zweifelsfall: Lieber im offiziellen Store kaufen`,
        category: LegalCategory.CONSUMER,
        tags: ["fälschung", "marke", "basar", "zoll", "strafe"],
        source: SOURCES.TICARET,
        sourceUrl: "https://www.ticaret.gov.tr/",
        publishedAt: new Date("2026-02-12"),
        isFraudWarning: true,
    },
    {
        id: "consumer-2",
        title: "⚠️ Teppichverkäufer-Masche: Die klassische Touristenfalle",
        titleTr: "Halıcı Dolandırıcılığı",
        summary: "Du wirst zum Tee eingeladen und gehst mit einem überteuerten Teppich nach Hause. So funktioniert die bekannteste Betrugsmasche der Türkei.",
        content: `**So läuft der Betrug ab:**\n1. Ein "freundlicher" Einheimischer spricht dich an (oft mehrsprachig)\n2. Er lädt dich zum Tee ein oder zeigt dir "sein Geschäft"\n3. Dir werden Teppiche gezeigt – "handgeknüpft, Familientradition"\n4. Der Preis scheint durch "Rabatt" günstig, ist aber 5-10x überhöht\n5. Kreditkartenzahlung wird angeboten – oft mit versteckten Zusatzgebühren\n\n**Warum es funktioniert:**\n- Gastfreundschaft-Kultur wird ausgenutzt\n- Sozialer Druck ("Du warst mein Gast, jetzt einen Teppich...")\n- Vermeintliche Zertifikate (oft gefälscht)\n\n**So schützt du dich:**\n- Vergleiche Preise online BEVOR du kaufst\n- Lass dich nicht unter Zeitdruck setzen\n- "Nein" sagen ist OKAY – du schuldest niemandem etwas\n- Zahle nie mit Kreditkarte bei unbekannten Händlern\n- Prüfe Teppichpreise auf seriösen Plattformen`,
        category: LegalCategory.CONSUMER,
        tags: ["teppich", "betrug", "touristenfalle", "basar"],
        source: SOURCES.TICARET,
        sourceUrl: "https://www.ticaret.gov.tr/tuketicinin-korunmasi",
        publishedAt: new Date("2026-02-15"),
        isFraudWarning: true,
    },

    // ============ AUFENTHALT ============
    {
        id: "residence-1",
        title: "İkamet: Aufenthaltserlaubnis für längere Türkei-Aufenthalte",
        titleTr: "İkamet İzni Başvurusu",
        summary: "Wer länger als 90 Tage in der Türkei bleiben will (ohne türkische Staatsbürgerschaft), braucht eine Aufenthaltserlaubnis. So beantragst du sie.",
        content: `**Wer braucht İkamet?**\n- Ausländische Staatsbürger (auch mit türkischen Wurzeln ohne Staatsbürgerschaft)\n- Blue Card Inhaber für Aufenthalte über 90 Tage\n\n**Arten von İkamet:**\n1. Kısa Dönem İkamet (Kurzaufenthalt) – bis 2 Jahre\n2. Uzun Dönem İkamet (Langzeitaufenthalt) – unbefristet, nach 8 Jahren\n3. Aile İkamet (Familienaufenthalt)\n4. Öğrenci İkamet (Studentenaufenthalt)\n\n**Ablauf:**\n1. Online-Antrag auf e-ikamet.goc.gov.tr\n2. Termin beim Göç İdaresi\n3. Benötigte Dokumente mitbringen\n4. Gebühr zahlen\n5. İkamet-Karte wird per Post zugestellt\n\n**Benötigte Dokumente:**\n- Reisepass (mind. 60 Tage über İkamet-Ende gültig)\n- Biometrische Fotos\n- Krankenversicherung\n- Adressnachweis (Ikametgah)\n- Finanznachweis`,
        category: LegalCategory.RESIDENCE,
        tags: ["ikamet", "aufenthalt", "visum", "blue-card"],
        source: SOURCES.GOC,
        sourceUrl: "https://www.goc.gov.tr/ikamet-izinleri",
        publishedAt: new Date("2026-01-05"),
        isFraudWarning: false,
        eDevletTip: "Über E-Devlet → 'İkamet İzni Sorgulama' kannst du den Status deines Aufenthaltsantrags jederzeit verfolgen.",
    },

    // ============ GESUNDHEIT ============
    {
        id: "health-1",
        title: "SGK für Auslandstürken: Krankenversicherung in der Türkei",
        titleTr: "Yurt Dışında Yaşayanlar İçin SGK",
        summary: "Türkische Staatsbürger im Ausland können sich freiwillig bei der SGK versichern – für volle medizinische Versorgung bei Türkei-Aufenthalten.",
        content: `**Was ist die SGK?**\nDie Sosyal Güvenlik Kurumu ist die staatliche Sozialversicherung der Türkei. Auch Auslandstürken können sich freiwillig versichern.\n\n**Vorteile:**\n- Volle medizinische Versorgung in staatlichen Krankenhäusern\n- Günstiger als private Versicherungen\n- Gilt auch für Familienangehörige\n\n**Kosten (Stand 2026):**\n- Isteğe Bağlı Sigorta: ca. 4.000–6.000 TL/Monat\n- Genel Sağlık Sigortası: ca. 2.500 TL/Monat\n\n**Ohne SGK:**\n- Staatliche Krankenhäuser behandeln Notfälle\n- Aber: Reguläre Behandlungen sind kostenpflichtig\n- Private Krankenhäuser: Sehr teuer ohne Versicherung\n\n**Reiseversicherung als Alternative:**\n- Für kurze Aufenthalte günstiger\n- Aber: Begrenzte Deckung, keine chronischen Krankheiten`,
        category: LegalCategory.HEALTH,
        tags: ["sgk", "versicherung", "krankenhaus", "gesundheit"],
        source: SOURCES.MEVZUAT,
        sourceUrl: "https://www.sgk.gov.tr/",
        publishedAt: new Date("2026-02-08"),
        isFraudWarning: false,
        eDevletTip: "Über E-Devlet → 'SGK Tescil ve Hizmet Dökümü' kannst du deinen Versicherungsstatus und deine Beitragshistorie einsehen.",
    },
];
