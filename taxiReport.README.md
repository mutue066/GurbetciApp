# Taxi Report Screen

## Übersicht
Der Taxi Report Screen ermöglicht es Benutzern, Taxi-Kennzeichen zu suchen und deren Sicherheitsstatus basierend auf Meldungen einzusehen.

## Features

### 1. **Smart Search Input**
- Automatische Großbuchstaben-Konvertierung während der Eingabe
- Live-Suche (filtert automatisch während der Eingabe)
- Placeholder: "z.B. 34 T..."
- Suche durchsucht die Kennzeichen-Datenbank

### 2. **Filter-System**
Vier Filter-Buttons für schnelles Filtern:
- **Alle**: Zeigt alle Taxi-Einträge
- **🟢 Sicher** (Grün): Taxis ohne Meldungen
- **🟡 Hinweis** (Gelb): Taxis mit 1-3 Meldungen
- **🔴 Warnung** (Rot): Taxis mit 4+ Meldungen

### 3. **Kennzeichen-Design**
Die Kennzeichen werden wie echte türkische Nummernschilder dargestellt:
- TR-Flagge (rot) auf der linken Seite
- Blauer Rahmen (EU-Stil)
- Fette, gut lesbare Schrift
- Schatten für 3D-Effekt

### 4. **Status-Badge-System**
Ampelsystem mit drei Stufen:
- **🟢 SICHER**: Keine Meldungen (grün)
- **🟡 HINWEIS**: 1-3 Meldungen (gelb)
- **🔴 WARNUNG**: 4+ Meldungen (rot)

### 5. **Zeitangaben**
Zeigt an, wann die letzte Meldung eingegangen ist:
- "vor X Min" (< 60 Minuten)
- "vor X Std." (< 24 Stunden)
- "Gestern" (1 Tag)
- "vor X Tagen" (> 1 Tag)

### 6. **Kürzlich gesucht**
Wenn kein Suchbegriff eingegeben wurde, wird eine "Kürzlich gesucht"-Sektion angezeigt (aktuell mit Mock-Daten).

## Datenstruktur

### TaxiReport Interface
```typescript
interface TaxiReport {
  id: string;
  licensePlate: string;     // z.B. "34 T 1234"
  location: string;          // z.B. "ISTANBUL CITY"
  reportCount: number;       // Anzahl der Meldungen
  status: TaxiStatus;        // CLEAN | CAUTION | WARNING
  lastReportTime: Date;      // Zeitpunkt der letzten Meldung
}
```

### TaxiStatus Enum
```typescript
enum TaxiStatus {
  CLEAN = 'clean',       // 0 Meldungen
  CAUTION = 'caution',   // 1-3 Meldungen
  WARNING = 'warning',   // 4+ Meldungen
}
```

## Status-Berechnung

Die Funktion `calculateTaxiStatus()` berechnet den Status basierend auf der Meldungsanzahl:

```typescript
function calculateTaxiStatus(reportCount: number): TaxiStatus {
  if (reportCount === 0) return TaxiStatus.CLEAN;
  if (reportCount >= 1 && reportCount <= 3) return TaxiStatus.CAUTION;
  return TaxiStatus.WARNING;
}
```

## Mock-Daten

Aktuell werden 6 Mock-Einträge verwendet:
1. **34 TKB 22** - Istanbul City - 0 Meldungen (SICHER)
2. **06 T 8841** - Ankara Merkez - 5 Meldungen (WARNUNG)
3. **35 T 1209** - Izmir Alsancak - 2 Meldungen (HINWEIS)
4. **34 TAZ 99** - Istanbul Airport - 0 Meldungen (SICHER)
5. **34 ABC 123** - Istanbul Taksim - 8 Meldungen (WARNUNG)
6. **35 XYZ 456** - Izmir Konak - 1 Meldung (HINWEIS)

## Zukünftige Erweiterungen

### API-Integration
Die Daten werden später über eine API abgerufen:
- `GET /api/taxi/search?q={licensePlate}` - Suche nach Kennzeichen
- `GET /api/taxi/recent` - Kürzlich gesuchte Kennzeichen
- `POST /api/taxi/report` - Neue Meldung erstellen

### Suchverlauf
- Lokale Speicherung der Suchanfragen (AsyncStorage)
- Anzeige der letzten 10 Suchanfragen
- Löschen einzelner oder aller Suchanfragen

### Detail-Screen
- Klick auf ein Taxi-Item öffnet Detail-Screen
- Anzeige aller Meldungen zu diesem Taxi
- Möglichkeit, eine neue Meldung zu erstellen
- Zeitverlauf der Meldungen (Grafik)

### OCR-Funktion (später)
- Kamera-Icon im Suchfeld
- Foto des Kennzeichens aufnehmen
- Automatische Texterkennung (OCR)
- Kennzeichen wird ins Suchfeld übernommen

## Verwendete Komponenten

- `@/components/ui/box` - Layout-Container
- `@/components/ui/vstack` - Vertikaler Stack
- `@/components/ui/hstack` - Horizontaler Stack
- `@/components/ui/text` - Text-Komponente
- `@/components/ui/heading` - Überschriften
- `lucide-react-native` - Icons (Search, ChevronLeft)
- `react-native` - FlatList, Pressable, TextInput
- `react-native-safe-area-context` - SafeAreaView

## Design-Prinzipien

1. **Klarheit**: Kennzeichen sind deutlich lesbar und prominent platziert
2. **Farbkodierung**: Ampelsystem für schnelle visuelle Orientierung
3. **Konsistenz**: Folgt dem bestehenden Design der App
4. **Echtheit**: Kennzeichen-Design orientiert sich an echten türkischen Nummernschilder
5. **Responsivität**: Live-Suche für schnelles Feedback
