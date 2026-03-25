import React, { useState } from 'react';
import { Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ShieldAlert,
  ShoppingBag,
  BadgeEuro,
  Newspaper,
  Car,
  MapPin,
  Check,
} from 'lucide-react-native';
import * as Location from 'expo-location';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { CURRENCY_LIST } from '@/src/config/currencies';
import { completeOnboarding } from '@/src/hooks/useOnboarding';

const HOME_CURRENCIES = CURRENCY_LIST.filter(([code]) => code !== 'TRY');

const CURRENCY_FLAGS: Record<string, string> = {
  EUR: '🇪🇺',
  CHF: '🇨🇭',
  USD: '🇺🇸',
  AED: '🇦🇪',
  QAR: '🇶🇦',
};

const FEATURES = [
  {
    icon: ShieldAlert,
    bg: '#dc2626',
    iconBg: '#ef4444',
    textColor: '#fecaca',
    title: 'Scam Radar',
    description:
      'Melde Touristenfallen und schütze andere Reisende. Je mehr melden, desto sicherer die Community.',
  },
  {
    icon: ShoppingBag,
    bg: '#ea580c',
    iconBg: '#f97316',
    textColor: '#fed7aa',
    title: 'Markt Preise',
    description:
      'GPS-basierte Preise aus deiner Umgebung — zahle nie wieder Touristenpreise.',
  },
  {
    icon: BadgeEuro,
    bg: '#2563eb',
    iconBg: '#3b82f6',
    textColor: '#bfdbfe',
    title: 'Währungsrechner',
    description:
      'Live-Kurse immer aktuell. Rechne schnell zwischen EUR, CHF, USD und TRY um.',
  },
  {
    icon: Newspaper,
    bg: '#9333ea',
    iconBg: '#a855f7',
    textColor: '#e9d5ff',
    title: 'Rechts-Radar',
    description:
      'Gesetze & Betrugsschutz für Auslandstürken — klar erklärt, ohne Juristendeutsch.',
  },
  {
    icon: Car,
    bg: '#16a34a',
    iconBg: '#22c55e',
    textColor: '#bbf7d0',
    title: 'Taxi Check',
    description:
      'Kennzeichen prüfen und vertrauenswürdige Fahrer in deiner Stadt finden.',
  },
];

// --- Step Dots ---

function StepDots({ current, total }: { current: number; total: number }) {
  return (
    <HStack space="sm" className="justify-center py-5">
      {Array.from({ length: total }).map((_, i) => (
        <Box
          key={i}
          style={{
            width: i === current ? 24 : 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: i === current ? '#ef4444' : '#d1d5db',
          }}
        />
      ))}
    </HStack>
  );
}

// --- Step 0: Welcome ---

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <VStack className="flex-1 px-6" style={{ justifyContent: 'space-between', paddingVertical: 32 }}>
      <Box />
      <VStack space="xl" className="items-center">
        <Box
          style={{
            backgroundColor: '#fef2f2',
            borderRadius: 32,
            padding: 32,
          }}
        >
          <Text style={{ fontSize: 72, lineHeight: 80 }}>🛡️</Text>
        </Box>
        <VStack space="sm" className="items-center">
          <Heading size="3xl" className="text-gray-900 text-center">
            Gurbetci App
          </Heading>
          <Text
            className="text-gray-500 text-center"
            style={{ fontSize: 16, lineHeight: 24, maxWidth: 280 }}
          >
            Dein Schutzschild auf Reisen in der Türkei. Community-basiert, ehrlich, kostenlos.
          </Text>
        </VStack>
      </VStack>
      <Pressable onPress={onNext}>
        <Box
          style={{
            backgroundColor: '#dc2626',
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>
            Loslegen
          </Text>
        </Box>
      </Pressable>
    </VStack>
  );
}

// --- Step 1: Features ---

function FeaturesStep({ onNext }: { onNext: () => void }) {
  return (
    <VStack className="flex-1">
      <StepDots current={0} total={3} />
      <VStack space="xs" className="px-6" style={{ paddingBottom: 16 }}>
        <Heading size="2xl" className="text-gray-900">
          Was kann die App?
        </Heading>
        <Text className="text-gray-500">Alle Features auf einen Blick.</Text>
      </VStack>
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <VStack space="md" style={{ paddingBottom: 24 }}>
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Box
                key={f.title}
                style={{ backgroundColor: f.bg, borderRadius: 16, padding: 16 }}
              >
                <HStack space="md" className="items-center">
                  <Box
                    style={{
                      backgroundColor: f.iconBg,
                      padding: 12,
                      borderRadius: 12,
                    }}
                  >
                    <Icon color="#ffffff" size={22} />
                  </Box>
                  <VStack className="flex-1" space="xs">
                    <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 15 }}>
                      {f.title}
                    </Text>
                    <Text style={{ color: f.textColor, fontSize: 13, lineHeight: 18 }}>
                      {f.description}
                    </Text>
                  </VStack>
                </HStack>
              </Box>
            );
          })}
        </VStack>
      </ScrollView>
      <Box className="px-6" style={{ paddingBottom: 24 }}>
        <Pressable onPress={onNext}>
          <Box
            style={{
              backgroundColor: '#dc2626',
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>
              Weiter
            </Text>
          </Box>
        </Pressable>
      </Box>
    </VStack>
  );
}

// --- Step 2: Heimwährung ---

function CurrencyStep({
  selected,
  onSelect,
  onNext,
}: {
  selected: string;
  onSelect: (c: string) => void;
  onNext: () => void;
}) {
  return (
    <VStack className="flex-1">
      <StepDots current={1} total={3} />
      <VStack space="xs" className="px-6" style={{ paddingBottom: 16 }}>
        <Heading size="2xl" className="text-gray-900">
          Deine Heimwährung
        </Heading>
        <Text className="text-gray-500">
          Mit welcher Währung rechnest du hauptsächlich?
        </Text>
      </VStack>
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <VStack space="sm" style={{ paddingBottom: 24 }}>
          {HOME_CURRENCIES.map(([code, info]) => {
            const isSelected = selected === code;
            return (
              <Pressable key={code} onPress={() => onSelect(code)}>
                <Box
                  style={{
                    borderRadius: 16,
                    padding: 16,
                    borderWidth: 2,
                    borderColor: isSelected ? '#ef4444' : '#e5e7eb',
                    backgroundColor: isSelected ? '#fff1f2' : '#ffffff',
                  }}
                >
                  <HStack className="items-center justify-between">
                    <HStack space="md" className="items-center">
                      <Text style={{ fontSize: 28 }}>{CURRENCY_FLAGS[code]}</Text>
                      <VStack>
                        <Text style={{ fontWeight: '600', color: '#111827', fontSize: 15 }}>
                          {info.label}
                        </Text>
                        <Text style={{ color: '#6b7280', fontSize: 13 }}>{code}</Text>
                      </VStack>
                    </HStack>
                    {isSelected && (
                      <Box
                        style={{
                          backgroundColor: '#ef4444',
                          borderRadius: 999,
                          padding: 4,
                        }}
                      >
                        <Check color="#ffffff" size={14} />
                      </Box>
                    )}
                  </HStack>
                </Box>
              </Pressable>
            );
          })}
        </VStack>
      </ScrollView>
      <Box className="px-6" style={{ paddingBottom: 24 }}>
        <Pressable onPress={onNext}>
          <Box
            style={{
              backgroundColor: '#dc2626',
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>
              Weiter
            </Text>
          </Box>
        </Pressable>
      </Box>
    </VStack>
  );
}

// --- Step 3: Berechtigungen ---

function PermissionsStep({
  onFinish,
}: {
  onFinish: (requestLocation: boolean) => void;
}) {
  return (
    <VStack className="flex-1" style={{ justifyContent: 'space-between' }}>
      <VStack className="flex-1">
        <StepDots current={2} total={3} />
        <VStack space="xs" className="px-6" style={{ paddingBottom: 24 }}>
          <Heading size="2xl" className="text-gray-900">
            Letzter Schritt
          </Heading>
          <Text className="text-gray-500">
            Damit die App vollständig funktioniert.
          </Text>
        </VStack>
        <Box
          className="mx-6"
          style={{
            backgroundColor: '#eff6ff',
            borderWidth: 2,
            borderColor: '#bfdbfe',
            borderRadius: 16,
            padding: 20,
          }}
        >
          <VStack space="md">
            <HStack space="md" className="items-center">
              <Box
                style={{ backgroundColor: '#3b82f6', padding: 12, borderRadius: 12 }}
              >
                <MapPin color="#ffffff" size={22} />
              </Box>
              <VStack>
                <Text style={{ fontWeight: 'bold', color: '#111827', fontSize: 15 }}>
                  Standort-Zugriff
                </Text>
                <Text style={{ color: '#6b7280', fontSize: 13 }}>
                  Nur während der Nutzung aktiv
                </Text>
              </VStack>
            </HStack>
            <Text style={{ color: '#374151', fontSize: 14, lineHeight: 21 }}>
              Wird für zwei Dinge genutzt: Meldungen werden anhand deines Standorts
              verifiziert, und der Preisvergleich zeigt dir Produkte aus deiner
              Umgebung.
            </Text>
          </VStack>
        </Box>
      </VStack>
      <VStack space="sm" className="px-6" style={{ paddingBottom: 32 }}>
        <Pressable onPress={() => onFinish(true)}>
          <Box
            style={{
              backgroundColor: '#dc2626',
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>
              Standort erlauben & Fertig
            </Text>
          </Box>
        </Pressable>
        <Pressable onPress={() => onFinish(false)}>
          <Box style={{ paddingVertical: 12, alignItems: 'center' }}>
            <Text style={{ color: '#9ca3af', fontSize: 14 }}>Uberspringen</Text>
          </Box>
        </Pressable>
      </VStack>
    </VStack>
  );
}

// --- Main Onboarding Screen ---

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState('EUR');

  const handleFinish = async (requestLocation: boolean) => {
    if (requestLocation) {
      await Location.requestForegroundPermissionsAsync();
    }
    await completeOnboarding(selectedCurrency);
    router.replace('/(tabs)');
  };

  return (
    <Box className="flex-1 bg-white">
      <SafeAreaView style={{ flex: 1 }}>
        {step === 0 && <WelcomeStep onNext={() => setStep(1)} />}
        {step === 1 && <FeaturesStep onNext={() => setStep(2)} />}
        {step === 2 && (
          <CurrencyStep
            selected={selectedCurrency}
            onSelect={setSelectedCurrency}
            onNext={() => setStep(3)}
          />
        )}
        {step === 3 && <PermissionsStep onFinish={handleFinish} />}
      </SafeAreaView>
    </Box>
  );
}
