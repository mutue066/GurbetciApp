# 🎨 GurbetciApp Design System

> **Version**: 1.0  
> **Letzte Aktualisierung**: 12. Februar 2026  
> **Ziel**: Konsistentes, professionelles Design über alle Features hinweg

---

## 📋 Inhaltsverzeichnis
1. [Farbpalette](#farbpalette)
2. [Layout & Struktur](#layout--struktur)
3. [Typografie](#typografie)
4. [Komponenten](#komponenten)
5. [Spacing & Größen](#spacing--größen)
6. [Schatten & Effekte](#schatten--effekte)
7. [Navigation](#navigation)
8. [Best Practices](#best-practices)

---

## 🎨 Farbpalette

### **Haupt-Farbschema**

#### **Hintergründe**
```tsx
// Haupthintergrund (App-Screen)
bg-gray-50         // #F9FAFB - Helles neutrales Grau

// Cards & Komponenten
bg-gray-200        // #E5E7EB - Mittleres Grau für Cards (deutlicher Kontrast)
bg-white           // #FFFFFF - Nur für spezielle Highlights

// Header & Navigation
bg-gray-900        // #111827 - Dunkles Grau/Schwarz
```

#### **Text-Farben**
```tsx
// Primärer Text
text-gray-900      // #111827 - Haupt-Text auf hellem Hintergrund
text-white         // #FFFFFF - Text auf dunklem Hintergrund (Header)

// Sekundärer Text
text-gray-600      // #4B5563 - Beschreibungen, Untertitel
text-gray-500      // #6B7280 - Labels, Hints
text-gray-400      // #9CA3AF - Placeholder, deaktiviert
```

#### **Akzentfarben**
```tsx
// Primär (Orange) - Buttons, wichtige Aktionen
#f59e0b            // Amber-500 - Hauptakzent

// Status-Farben
Success:  #10b981  // Grün (Green-500)
Warning:  #f59e0b  // Orange (Amber-500)
Error:    #ef4444  // Rot (Red-500)
Info:     #3b82f6  // Blau (Blue-500)
```

#### **Border-Farben**
```tsx
border-gray-300    // #D1D5DB - Standard Card Border
border-gray-200    // #E5E7EB - Subtile Borders
border-orange-300  // Für Warnungen (stärkerer Kontrast)
```

### **Status-Spezifische Farben (z.B. Taxi)**
```tsx
// Sicher (Clean)
Background: #10b981 (Green-500)
Text: #ffffff

// Vorsicht (Caution)
Background: #f59e0b (Amber-500)
Text: #ffffff

// Warnung (Warning)
Background: #ef4444 (Red-500)
Text: #ffffff
```

---

## 📐 Layout & Struktur

### **Screen-Layout Standard**
```tsx
<Box className="flex-1 bg-gray-50">
  <SafeAreaView style={{ flex: 1 }} edges={['top']}>
    {/* Header */}
    <Box className="bg-gray-900 px-4 py-4">
      {/* Header Content */}
    </Box>
    
    {/* Content */}
    <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
      <VStack space="lg" className="px-4 pt-4">
        {/* Dein Content */}
      </VStack>
    </ScrollView>
  </SafeAreaView>
</Box>
```

### **Card-Standard**
```tsx
<Box className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300">
  {/* Card Content */}
</Box>
```

### **Größere Cards (z.B. Ergebnis-Displays)**
```tsx
<Box className="bg-gray-200 rounded-xl p-6 shadow-sm border border-gray-300">
  {/* Card Content mit mehr Padding */}
</Box>
```

---

## 🔤 Typografie

### **Headings**
```tsx
// Hauptüberschrift (Screen Title im Header)
<Heading size="xl" className="text-white">
  Screen Titel
</Heading>

// Sektionsüberschrift
<Heading size="lg" className="text-gray-900">
  Sektion
</Heading>

// Kleinere Überschrift
<Heading size="md" className="text-gray-900">
  Untersektion
</Heading>
```

### **Text-Größen**
```tsx
// Großer Text (z.B. Zahlen, Beträge)
text-3xl font-bold    // 30px - Große Beträge
text-2xl font-bold    // 24px - Währung-Symbole

// Standard Text
text-base             // 16px - Standard
text-sm               // 14px - Beschreibungen
text-xs               // 12px - Labels, Hints

// Text-Gewichte
font-bold             // 700
font-semibold         // 600
font-normal           // 400
```

---

## 🧩 Komponenten

### **Buttons**

#### **Primär-Button** (Haupt-Aktionen)
```tsx
<Button
  size="xl"
  className="rounded-xl"
  style={{
    backgroundColor: '#f59e0b',
    height: 56,
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  }}
>
  <ButtonText className="text-white font-bold text-lg">
    Button Text
  </ButtonText>
</Button>
```

#### **Warnungs-Button** (z.B. "Taxi Melden")
```tsx
<Pressable
  style={{
    backgroundColor: '#ef4444',
    borderRadius: 12,
    paddingVertical: 16,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  }}
>
  <HStack className="items-center justify-center" space="sm">
    <Icon color="#ffffff" size={22} />
    <Text style={{ color: '#ffffff', fontSize: 17, fontWeight: '700' }}>
      Aktion
    </Text>
  </HStack>
</Pressable>
```

#### **Filter/Toggle Buttons**
```tsx
// Aktiv
<Pressable>
  <Box 
    className="rounded-full px-4 py-2"
    style={{ backgroundColor: '#f59e0b' }}
  >
    <Text className="text-sm font-bold" style={{ color: '#ffffff' }}>
      Filter Aktiv
    </Text>
  </Box>
</Pressable>

// Inaktiv
<Pressable>
  <Box 
    className="rounded-full px-4 py-2"
    style={{ backgroundColor: '#f3f4f6' }}
  >
    <Text className="text-sm font-bold" style={{ color: '#6b7280' }}>
      Filter Inaktiv
    </Text>
  </Box>
</Pressable>
```

### **Input-Felder**
```tsx
// Standard Input in Card
<Box className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300">
  <Input variant="outline" size="xl" className="border-0" style={{ backgroundColor: 'transparent' }}>
    <InputField
      placeholder="Eingabe"
      className="text-gray-900 text-lg"
      placeholderTextColor="#9ca3af"
    />
  </Input>
</Box>

// Suchfeld (im Header)
<TextInput
  placeholder="Suche..."
  placeholderTextColor="#9ca3af"
  autoCapitalize="characters"
  autoCorrect={false}
  style={{
    backgroundColor: '#374151',
    borderRadius: 12,
    paddingHorizontal: 44,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  }}
/>
```

### **Badges**
```tsx
// Success Badge
<Box className="px-3 py-2 rounded-lg" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
  <HStack className="items-center" space="xs">
    <BadgeCheck color="#10b981" size={16} />
    <Text className="text-green-600 text-sm font-bold">Success</Text>
  </HStack>
</Box>

// Warning Badge
<Box className="px-2 py-1 rounded-md" style={{ backgroundColor: 'rgba(251, 146, 60, 0.1)' }}>
  <Text className="text-orange-600 text-xs font-bold">Warning</Text>
</Box>
```

### **Alert/Warnbox**
```tsx
<Box
  className="bg-gray-200 rounded-xl p-4 shadow-sm border border-orange-300"
  style={{ backgroundColor: 'rgba(251, 146, 60, 0.12)' }}
>
  <HStack space="sm">
    <AlertTriangle color="#f59e0b" size={20} style={{ marginTop: 2 }} />
    <VStack className="flex-1">
      <Text className="text-orange-600 font-bold text-sm">Warnung:</Text>
      <Text className="text-gray-600 text-xs mt-1">
        Beschreibung der Warnung
      </Text>
    </VStack>
  </HStack>
</Box>
```

### **List Items** (z.B. Taxi-Ergebnisse)
```tsx
<Pressable>
  <Box className="bg-gray-200 rounded-xl p-4 mb-3 shadow-sm border border-gray-300">
    {/* List Item Content */}
  </Box>
</Pressable>
```

---

## 📏 Spacing & Größen

### **Padding/Margin Standards**
```tsx
// Screen-Padding
px-4              // 16px - Standard horizontal Padding
pt-4              // 16px - Standard top Padding
pb-32             // 128px - Bottom Padding bei ScrollView

// Card-Padding
p-4               // 16px - Standard Card Padding
p-6               // 24px - Große Cards (z.B. Ergebnis-Display)

// Spacing zwischen Elementen
space="xs"        // 4px
space="sm"        // 8px
space="md"        // 12px
space="lg"        // 16px
space="xl"        // 20px
```

### **Border Radius**
```tsx
rounded-xl        // 12px - Standard für Cards
rounded-full      // Kreisrund - Buttons, Badges
rounded-lg        // 8px - Kleinere Elemente
rounded-md        // 6px - Badge-Komponenten
```

### **Standard-Höhen**
```tsx
// Buttons
height: 56        // Primär-Buttons (xl)
height: 48        // Medium Buttons
height: 40        // Kleine Buttons/Filter

// Input-Container
height: 80        // Große Input-Cards (z.B. Preis, Menge)
```

---

## ✨ Schatten & Effekte

### **Card-Schatten** (Standard)
```tsx
className="shadow-sm"
// iOS: shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2
// Android: elevation: 1
```

### **Button-Schatten** (Primär)
```tsx
style={{
  shadowColor: '#f59e0b',      // Gleiche Farbe wie Button
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 6,
}}
```

### **Wichtige Aktionen** (z.B. "Taxi Melden")
```tsx
style={{
  shadowColor: '#ef4444',      // Gleiche Farbe wie Button
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.4,
  shadowRadius: 12,
  elevation: 8,
}}
```

---

## 🧭 Navigation

### **Header-Standard**
```tsx
<Box className="bg-gray-900 px-4 py-4">
  <HStack className="items-center justify-between mb-2">
    {/* Zurück-Button (Links) */}
    <Pressable onPress={() => router.back()}>
      <ChevronLeft color="#ffffff" size={28} />
    </Pressable>
    
    {/* Titel (Mitte) */}
    <Heading size="xl" className="text-white">
      Screen Titel
    </Heading>
    
    {/* Action-Button (Rechts) - Optional */}
    <Pressable onPress={handleAction}>
      <Icon color="#ffffff" size={24} />
    </Pressable>
    {/* Oder Spacer wenn kein Button */}
    <Box style={{ width: 28 }} />
  </HStack>
</Box>
```

### **Zurück-Navigation**
- **Position**: Immer oben links im Header
- **Icon**: `ChevronLeft` von `lucide-react-native`
- **Farbe**: Weiß (`#ffffff`)
- **Größe**: 28px
- **Aktion**: `router.back()`

---

## 🎯 Best Practices

### **DO's** ✅
1. **Konsistente Farben**: Halte dich an das definierte Farbschema
2. **Spacing**: Verwende die definierten Spacing-Werte (space="lg", etc.)
3. **Cards**: Immer `bg-gray-200` auf `bg-gray-50` Hintergrund für deutlichen Kontrast
4. **Header**: Immer `bg-gray-900` mit weißem Text
5. **Borders**: Verwende `border-gray-300` für Cards
6. **Schatten**: Nutze `shadow-sm` für subtile Tiefe bei Cards
7. **Icons**: Lucide React Native Icons bevorzugen
8. **Kontrast**: Achte auf ausreichenden Kontrast (WCAG AA Standard)

### **DON'Ts** ❌
1. **Vermeide**: Weiße Cards auf weißem Hintergrund
2. **Vermeide**: Zu viele verschiedene Schriftgrößen
3. **Vermeide**: Inkonsistente Border Radius
4. **Vermeide**: Zu helle Grautöne für wichtigen Text
5. **Vermeide**: Custom Farben ohne Dokumentation
6. **Vermeide**: Fehlende Schatten bei erhöhten Elementen
7. **Vermeide**: Magic Numbers in Inline-Styles (siehe Abschnitt unten)

### **Accessibility**
- Mindest-Kontrast für Text: **4.5:1** (WCAG AA)
- Mindest-Touch-Target-Größe: **44x44px**
- Verwende semantische HTML-Komponenten
- Provide accessibility labels für Icons

---

## 📱 Responsive Verhalten

### **Mobile-First**
- Standard-Layouts sind für Mobile optimiert
- Verwende `flex: 1` für responsive Breiten
- HStack für nebeneinander, VStack für untereinander
- ScrollView für lange Inhalte

### **Padding-Anpassungen**
```tsx
// iOS Bottom-Padding (für Home Indicator)
paddingBottom: Platform.OS === 'ios' ? 32 : 16
```

---

## 🚫 Keine Magic Numbers

Inline-`style`-Werte wie `fontSize: 22`, `width: 80`, `height: 48` sind verboten, weil sie auf verschiedenen Geräten unterschiedlich wirken und nicht skalieren.

### **Schriftgrößen — immer über Komponenten-Props**
```tsx
// FALSCH
<Text style={{ fontSize: 22, fontWeight: '700' }}>Preis</Text>

// RICHTIG
<Heading size="xl" className="font-bold">Preis</Heading>
<Text size="lg" className="font-bold">Preis</Text>
```

Verfügbare `size`-Werte für `<Text>`: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`
Verfügbare `size`-Werte für `<Heading>`: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`

### **Breiten & Höhen — immer flex-basiert**
```tsx
// FALSCH
<Box style={{ width: 80, height: 80 }}>

// RICHTIG — Seitenverhältnis statt feste Pixel
<Box className="w-full" style={{ aspectRatio: 1 }}>

// RICHTIG — Tailwind-Klassen für bekannte Größen
<Box className="w-8 h-8">        // 32px Kreis (Rang-Badge)
<Box className="w-7 h-7">        // 28px (Header-Spacer)
```

### **Buttons — immer über className**
```tsx
// FALSCH
<Pressable style={{ borderRadius: 14, paddingVertical: 15 }}>

// RICHTIG
<Pressable className="rounded-2xl py-4">
```

### **Abstände — immer über Tailwind oder space-Props**
```tsx
// FALSCH
<Box style={{ marginTop: 12, gap: 10 }}>

// RICHTIG
<VStack space="md">
<Box className="mt-3">
```

### **Wann sind Inline-Styles erlaubt?**
Nur für Werte die **nicht** über Tailwind/Props abbildbar sind:
- Dynamische Farben: `style={{ backgroundColor: marketColor }}`
- Farbakzente mit Transparenz: `style={{ backgroundColor: marketColor + '20' }}`
- Die farbige Akzentlinie: `style={{ width: 5, backgroundColor: marketColor }}` (Design-Konstante)
- ScrollView `contentContainerStyle` für Padding

---

## 🔄 Versionierung

### **Version 1.0** (12. Februar 2026)
- Initiales Design-System
- Basierend auf `taxiSearch.tsx` und `currencyConverter.tsx`
- Grau-basiertes Farbschema mit Orange-Akzenten

---

## 📝 Verwendung

Beim Erstellen neuer Features:

1. **Kopiere** die Header-Struktur aus diesem Dokument
2. **Verwende** die definierten Card-Stile
3. **Halte dich** an die Farbpalette
4. **Teste** auf ausreichenden Kontrast
5. **Dokumentiere** neue Komponenten hier

---

## 🛠️ Referenz-Dateien

- **Header-Beispiel**: `app/(taxi)/taxiSearch.tsx` (Zeilen 205-242)
- **Card-Beispiel**: `app/(tabs)/currencyConverter.tsx` (Zeilen 75-193)
- **Button-Beispiel**: `app/(tabs)/currencyConverter.tsx` (Zeilen 346-365)
- **Status-Colors**: `src/enums.tsx`

---

**Bei Fragen oder Erweiterungen**: Dieses Dokument aktualisieren und versionieren! 🚀
