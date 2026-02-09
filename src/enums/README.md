# Enums

Dieser Ordner enthält alle Enum-Definitionen für die App.

## Struktur

- **FraudCategory.ts**: Kategorien für Betrugsmeldungen (Scams, Theft, Tricks)
- **RiskLevel.ts**: Risikostufen (Low, Moderate, High)
- **index.ts**: Barrel export für einfachere Imports

## Verwendung

```typescript
import { FraudCategory, FraudCategoryLabels, RiskLevel } from '@/src/enums';

// Enum-Wert verwenden
const category = FraudCategory.SCAMS;

// Label in aktueller Sprache abrufen (z.B. Deutsch)
const label = FraudCategoryLabels[category].de;

// Später mit i18n:
const label = t(`fraud.category.${category}`);
```

## Vorteile

1. **Type Safety**: Keine String-Typos mehr möglich
2. **Zentrale Wartung**: Änderungen nur an einer Stelle
3. **Auto-Completion**: IDE unterstützt beim Entwickeln
4. **i18n-Ready**: Einfache Integration mit i18n-Systemen
5. **Konsistenz**: Gleiche Werte überall in der App

## Zukünftige i18n-Integration

Die Labels können später durch i18n-Keys ersetzt werden:

```typescript
// Aktuell:
const label = FraudCategoryLabels[category].de;

// Mit i18n (z.B. react-i18next):
const { t } = useTranslation();
const label = t(`fraud.category.${category}`);
```

Die entsprechenden i18n-Dateien würden dann so aussehen:

**de.json:**
```json
{
  "fraud": {
    "category": {
      "all": "Alle",
      "scams": "Betrügereien",
      "theft": "Diebstahl",
      "tricks": "Tricks"
    }
  }
}
```

**tr.json:**
```json
{
  "fraud": {
    "category": {
      "all": "Hepsi",
      "scams": "Dolandırıcılık",
      "theft": "Hırsızlık",
      "tricks": "Hileler"
    }
  }
}
```
