import React, { useState, useMemo, useEffect } from 'react';
import { ScrollView, Pressable, TextInput, Platform, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ChevronLeft, Share2, AlertTriangle, Calculator, MapPin, TrendingUp } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { TaxiStatus, TaxiStatusLabels, TaxiStatusColors } from '@/src/enums';
import { TaxiReport, ReportReason, ReportReasonLabels } from '@/src/types/taxi';
import * as Location from 'expo-location';
import { LineChart } from 'react-native-chart-kit';

// Zeitraum-Optionen
type TimePeriod = 3 | 7 | 14 | 30;
const TIME_PERIODS: TimePeriod[] = [3, 7, 14, 30];

// Mock-Daten für detaillierte Taxi-Informationen
const MOCK_TAXI_DETAILS: Record<string, TaxiReport> = {
    '1': {
        id: '1',
        licensePlate: '34 TKB 22',
        location: 'ISTANBUL CITY',
        reportCount: 0,
        status: TaxiStatus.CLEAN,
        lastReportTime: new Date(Date.now() - 2 * 60 * 1000),
        company: 'Yellow Cab Istanbul',
        tags: [],
        reports: [],
    },
    '2': {
        id: '2',
        licensePlate: '06 T 8841',
        location: 'ANKARA MERKEZ',
        reportCount: 5,
        status: TaxiStatus.WARNING,
        lastReportTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
        company: 'Ankara Taksi',
        tags: [ReportReason.TAXIMETER_FRAUD, ReportReason.OVERCHARGE],
        reports: [
            {
                id: 'r1',
                reason: ReportReason.TAXIMETER_FRAUD,
                description: 'Taximeter lief zu schnell',
                reportedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                id: 'r2',
                reason: ReportReason.OVERCHARGE,
                description: 'Doppelter Preis verlangt',
                reportedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            },
        ],
    },
    '3': {
        id: '3',
        licensePlate: '35 T 1209',
        location: 'IZMIR ALSANCAK',
        reportCount: 2,
        status: TaxiStatus.CAUTION,
        lastReportTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
        company: 'Izmir Taxi Service',
        tags: [ReportReason.DETOUR],
        reports: [],
    },
    '4': {
        id: '4',
        licensePlate: '34 TAZ 99',
        location: 'ISTANBUL AIRPORT',
        reportCount: 0,
        status: TaxiStatus.CLEAN,
        lastReportTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
        company: 'Airport Express Taxi',
        tags: [],
        reports: [],
    },
    '5': {
        id: '5',
        licensePlate: '34 ABC 123',
        location: 'ISTANBUL TAKSIM',
        reportCount: 8,
        status: TaxiStatus.WARNING,
        lastReportTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
        company: 'Taksim Taxi Center',
        tags: [ReportReason.TAXIMETER_FRAUD, ReportReason.MONEY_EXCHANGE_TRICK, ReportReason.RUDE_BEHAVIOR],
        reports: [],
    },
    '6': {
        id: '6',
        licensePlate: '35 XYZ 456',
        location: 'IZMIR KONAK',
        reportCount: 1,
        status: TaxiStatus.CAUTION,
        lastReportTime: new Date(Date.now() - 5 * 60 * 60 * 1000),
        company: 'Konak Taksi',
        tags: [ReportReason.UNSAFE_DRIVING],
        reports: [],
    },
};

export default function TaxiDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [destination, setDestination] = useState('');
    const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>(30);
    const [currentLocation, setCurrentLocation] = useState<string | null>(null);
    const [locationLoading, setLocationLoading] = useState(false);

    // Standort-Ermittlung
    useEffect(() => {
        (async () => {
            setLocationLoading(true);
            try {
                const { status } = await Location.requestForegroundPermissionsAsync();
                if (status !== 'granted') {
                    setCurrentLocation('Sultanahmet Square'); // Fallback
                    setLocationLoading(false);
                    return;
                }

                const location = await Location.getCurrentPositionAsync({});
                // Reverse Geocoding würde hier die echte Adresse liefern
                // Für jetzt verwenden wir eine Mock-Location
                setCurrentLocation('Aktuelle Position');
            } catch (error) {
                setCurrentLocation('Sultanahmet Square'); // Fallback
            } finally {
                setLocationLoading(false);
            }
        })();
    }, []);

    // Finde das Taxi anhand der ID
    const taxiData = useMemo(() => {
        return MOCK_TAXI_DETAILS[id || ''];
    }, [id]);

    // Fallback wenn Taxi nicht gefunden wurde
    if (!taxiData) {
        return (
            <Box className="flex-1 bg-gray-50 items-center justify-center">
                <Text className="text-gray-500">Taxi nicht gefunden</Text>
            </Box>
        );
    }

    const statusInfo = TaxiStatusLabels[taxiData.status];
    const statusColors = TaxiStatusColors[taxiData.status];

    // Berechne geschätzte Preisspanne (Demo-Logik)
    const estimatedPrice = useMemo(() => {
        if (!destination.trim()) return null;

        // Dummy-Berechnung basierend auf Ziellänge (später durch API ersetzen)
        const basePrice = 50;
        const pricePerKm = 5;
        const estimatedKm = destination.length * 2; // Mock-Distanz

        const minPrice = basePrice + (estimatedKm * pricePerKm * 0.8);
        const maxPrice = basePrice + (estimatedKm * pricePerKm * 1.2);

        return { min: Math.round(minPrice), max: Math.round(maxPrice) };
    }, [destination]);

    // Zeitraum-Berechnung & Chart-Daten
    const reportsInPeriod = useMemo(() => {
        // In echter App: Meldungen nach selectedPeriod filtern
        return taxiData.reportCount;
    }, [taxiData.reportCount, selectedPeriod]);

    // Mock-Daten für Chart (Meldungen über Zeit)
    const chartData = useMemo(() => {
        const labels: string[] = [];
        const data: number[] = [];

        // Generiere Labels basierend auf selectedPeriod
        const days = selectedPeriod;
        const step = days <= 7 ? 1 : days <= 14 ? 2 : 5;
        const today = new Date();

        for (let i: number = days; i >= 0; i -= step) {
            // Berechne das Datum für diesen Punkt
            const date = new Date(today);
            date.setDate(today.getDate() - i);

            // Formatiere als DD.MM
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            labels.push(`${day}.${month}`);

            // Mock: Generiere zufällige Werte für Demo
            data.push(Math.floor(Math.random() * (taxiData.reportCount + 2)));
        }

        return { labels, data };
    }, [selectedPeriod, taxiData.reportCount]);

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                {/* Header */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">
                            Taxi Details
                        </Heading>
                        <Pressable onPress={() => console.log('Share')}>
                            <Share2 color="#ffffff" size={24} />
                        </Pressable>
                    </HStack>
                </Box>

                <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
                    <VStack space="lg">
                        {/* Status Badge (Oben) */}
                        <Box className="items-center">
                            <Box
                                className="rounded-full px-6 py-3"
                                style={{
                                    backgroundColor: statusColors.bg,
                                    shadowColor: statusColors.bg,
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.4,
                                    shadowRadius: 8,
                                    elevation: 5,
                                }}
                            >
                                <HStack space="sm" className="items-center">
                                    <Text style={{ fontSize: 24 }}>{statusInfo.emoji}</Text>
                                    <Text
                                        className="font-bold text-lg"
                                        style={{ color: statusColors.text }}
                                    >
                                        {statusInfo.de}
                                    </Text>
                                </HStack>
                            </Box>
                        </Box>

                        {/* Großes Kennzeichen Card */}
                        <Box className="bg-white rounded-2xl p-6 shadow-lg items-center">
                            {/* Kennzeichen im Nummernschild-Style */}
                            <Box
                                className="rounded-xl px-8 py-6 border-4 mb-4"
                                style={{
                                    backgroundColor: '#ffffff',
                                    borderColor: '#1e40af',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 6,
                                    elevation: 6,
                                }}
                            >
                                <HStack space="md" className="items-center">
                                    {/* TR-Flagge */}
                                    <Box
                                        className="rounded-md px-2 py-1"
                                        style={{ backgroundColor: '#e11d48' }}
                                    >
                                        <Text className="text-white text-lg font-bold">TR</Text>
                                    </Box>
                                    {/* Kennzeichen */}
                                    <Text
                                        className="text-gray-900 font-bold tracking-widest text-3xl"
                                        numberOfLines={1}
                                        adjustsFontSizeToFit={true}
                                        minimumFontScale={0.5}
                                    >
                                        {taxiData.licensePlate}
                                    </Text>
                                </HStack>
                            </Box>

                            {/* Firma */}
                            {taxiData.company && (
                                <Text className="text-gray-600 text-base font-semibold mb-1">
                                    {taxiData.company}
                                </Text>
                            )}

                            {/* Standort */}
                            <Text className="text-gray-500 text-sm">
                                {taxiData.location}
                            </Text>
                        </Box>

                        {/* Statistik und Tags Box */}
                        <Box className="bg-white rounded-2xl p-5 shadow-md">
                            <VStack space="md">
                                {/* Sicherheitsberichte Header */}
                                <HStack className="items-center justify-between">
                                    <Heading size="md" className="text-gray-900">
                                        Sicherheitsberichte
                                    </Heading>
                                    <AlertTriangle color="#f59e0b" size={20} />
                                </HStack>

                                {/* Statistik */}
                                <Box
                                    className="rounded-xl p-4"
                                    style={{ backgroundColor: statusColors.bg + '20' }}
                                >
                                    <Text className="text-gray-700 text-sm mb-1">
                                        Meldungen in den letzten {selectedPeriod} Tagen
                                    </Text>
                                    <Text className="text-gray-900 font-bold text-3xl">
                                        {reportsInPeriod}
                                        <Text className="text-gray-600 text-lg font-normal">
                                            {' '}{reportsInPeriod === 1 ? 'Warnung' : 'Warnungen'}
                                        </Text>
                                    </Text>
                                </Box>

                                {/* Tags (Gründe) */}
                                {taxiData.tags && taxiData.tags.length > 0 && (
                                    <VStack space="xs">
                                        <Text className="text-gray-600 text-sm font-semibold">
                                            Häufigste Meldungen
                                        </Text>
                                        <HStack space="xs" className="flex-wrap">
                                            {taxiData.tags.map((tag) => (
                                                <Box
                                                    key={tag}
                                                    className="rounded-full px-3 py-1.5 mb-2"
                                                    style={{ backgroundColor: '#fef3c7' }}
                                                >
                                                    <Text className="text-amber-900 text-xs font-semibold">
                                                        {ReportReasonLabels[tag]}
                                                    </Text>
                                                </Box>
                                            ))}
                                        </HStack>
                                    </VStack>
                                )}

                                {/* Zeitfilter */}
                                <VStack space="xs">
                                    <Text className="text-gray-600 text-sm font-semibold">
                                        Zeitraum
                                    </Text>
                                    <HStack space="xs" className="flex-wrap">
                                        {TIME_PERIODS.map((period) => (
                                            <Pressable
                                                key={period}
                                                onPress={() => setSelectedPeriod(period)}
                                            >
                                                <Box
                                                    className="rounded-full px-3 py-1.5 mb-2"
                                                    style={{
                                                        backgroundColor:
                                                            selectedPeriod === period ? '#f59e0b' : '#f3f4f6',
                                                    }}
                                                >
                                                    <Text
                                                        className="text-xs font-semibold"
                                                        style={{
                                                            color: selectedPeriod === period ? '#ffffff' : '#6b7280',
                                                        }}
                                                    >
                                                        {period} Tage
                                                    </Text>
                                                </Box>
                                            </Pressable>
                                        ))}
                                    </HStack>
                                </VStack>

                                {/* Chart: Meldungsentwicklung */}
                                {taxiData.reportCount > 0 && (
                                    <VStack space="xs">
                                        <HStack className="items-center" space="xs">
                                            <TrendingUp color="#f59e0b" size={16} />
                                            <Text className="text-gray-600 text-sm font-semibold">
                                                Meldungsentwicklung
                                            </Text>
                                        </HStack>
                                        <Box className="rounded-xl overflow-hidden">
                                            <LineChart
                                                data={{
                                                    labels: chartData.labels,
                                                    datasets: [
                                                        {
                                                            data: chartData.data,
                                                        },
                                                    ],
                                                }}
                                                width={Dimensions.get('window').width - 72}
                                                height={180}
                                                chartConfig={{
                                                    backgroundColor: '#ffffff',
                                                    backgroundGradientFrom: '#ffffff',
                                                    backgroundGradientTo: '#ffffff',
                                                    decimalPlaces: 0,
                                                    color: (opacity = 1) => `rgba(245, 158, 11, ${opacity})`,
                                                    labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
                                                    style: {
                                                        borderRadius: 16,
                                                    },
                                                    propsForDots: {
                                                        r: '4',
                                                        strokeWidth: '2',
                                                        stroke: '#f59e0b',
                                                    },
                                                }}
                                                bezier
                                                style={{
                                                    borderRadius: 12,
                                                }}
                                            />
                                        </Box>
                                    </VStack>
                                )}
                            </VStack>
                        </Box>

                        {/* Fair Price Calculator Widget */}
                        <Box
                            className="rounded-2xl p-5 shadow-lg"
                            style={{
                                backgroundColor: '#1f2937',
                                borderWidth: 2,
                                borderColor: '#f59e0b',
                            }}
                        >
                            <VStack space="md">
                                {/* Header */}
                                <HStack className="items-center justify-between">
                                    <Heading size="lg" className="text-white">
                                        Fair Price Calculator
                                    </Heading>
                                    <Box
                                        className="rounded-full p-2"
                                        style={{ backgroundColor: '#f59e0b' }}
                                    >
                                        <Calculator color="#ffffff" size={20} />
                                    </Box>
                                </HStack>

                                {/* Start Location (Fixed) */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        VON
                                    </Text>
                                    <Box
                                        className="rounded-xl p-4"
                                        style={{ backgroundColor: '#374151' }}
                                    >
                                        {locationLoading ? (
                                            <HStack space="sm" className="items-center">
                                                <ActivityIndicator size="small" color="#f59e0b" />
                                                <Text className="text-white text-base font-medium">
                                                    Standort wird ermittelt...
                                                </Text>
                                            </HStack>
                                        ) : (
                                            <HStack space="xs" className="items-center">
                                                <MapPin color="#f59e0b" size={16} />
                                                <Text className="text-white text-base font-medium">
                                                    {currentLocation || 'Sultanahmet Square'}
                                                </Text>
                                            </HStack>
                                        )}
                                    </Box>
                                </VStack>

                                {/* Destination Input */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        NACH (ZIELORT)
                                    </Text>
                                    <Box
                                        className="rounded-xl"
                                        style={{ backgroundColor: '#374151' }}
                                    >
                                        <TextInput
                                            value={destination}
                                            onChangeText={setDestination}
                                            placeholder="Wohin gehen Sie?"
                                            placeholderTextColor="#9ca3af"
                                            style={{
                                                padding: 16,
                                                color: '#ffffff',
                                                fontSize: 16,
                                            }}
                                        />
                                    </Box>
                                </VStack>

                                {/* Estimated Price */}
                                {estimatedPrice && (
                                    <Box
                                        className="rounded-xl p-4"
                                        style={{ backgroundColor: '#f59e0b' }}
                                    >
                                        <Text className="text-white text-xs font-semibold mb-1">
                                            GESCHÄTZTER PREIS
                                        </Text>
                                        <Text
                                            className="text-white font-bold text-3xl"
                                            numberOfLines={1}
                                            adjustsFontSizeToFit={true}
                                            minimumFontScale={0.6}
                                        >
                                            {estimatedPrice.min}₺ - {estimatedPrice.max}₺
                                        </Text>
                                    </Box>
                                )}

                                <Pressable
                                    onPress={() => {
                                        if (!destination.trim()) {
                                            alert('Bitte geben Sie einen Zielort ein');
                                            return;
                                        }
                                        console.log('Berechnen:', destination);
                                    }}
                                    style={({ pressed }) => ({
                                        opacity: pressed ? 0.7 : 1,
                                    })}
                                >
                                    <Box
                                        className="rounded-xl py-4"
                                        style={{ backgroundColor: '#f59e0b' }}
                                    >
                                        <Text className="text-white text-center font-bold text-base">
                                            Berechnen
                                        </Text>
                                    </Box>
                                </Pressable>
                            </VStack>
                        </Box>
                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
