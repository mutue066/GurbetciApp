import React, { useState, useMemo } from 'react';
import { FlatList, Pressable, TextInput, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Search, ChevronLeft, AlertCircle, Lock } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { TaxiStatus, TaxiStatusLabels, TaxiStatusColors, calculateTaxiStatus } from '@/src/enums';
import { TaxiReport, SearchHistoryItem } from '@/src/types/taxi';
import { useAuth } from '@/src/hooks/useAuth';
import { AuthModal } from '@/src/components/AuthModal';

// Mock-Daten für Taxi-Berichte
const MOCK_TAXI_REPORTS: TaxiReport[] = [
    {
        id: '1',
        licensePlate: '34 TKB 22',
        location: 'ISTANBUL CITY',
        reportCount: 0,
        status: TaxiStatus.CLEAN,
        lastReportTime: new Date(Date.now() - 2 * 60 * 1000), // vor 2 Min
    },
    {
        id: '2',
        licensePlate: '06 T 8841',
        location: 'ANKARA MERKEZ',
        reportCount: 5,
        status: TaxiStatus.WARNING,
        lastReportTime: new Date(Date.now() - 1 * 60 * 60 * 1000), // vor 1 Std.
    },
    {
        id: '3',
        licensePlate: '35 T 1209',
        location: 'IZMIR ALSANCAK',
        reportCount: 2,
        status: TaxiStatus.CAUTION,
        lastReportTime: new Date(Date.now() - 4 * 60 * 60 * 1000), // vor 4 Std.
    },
    {
        id: '4',
        licensePlate: '34 TAZ 99',
        location: 'ISTANBUL AIRPORT',
        reportCount: 0,
        status: TaxiStatus.CLEAN,
        lastReportTime: new Date(Date.now() - 24 * 60 * 60 * 1000), // Gestern
    },
    {
        id: '5',
        licensePlate: '34 ABC 123',
        location: 'ISTANBUL TAKSIM',
        reportCount: 8,
        status: TaxiStatus.WARNING,
        lastReportTime: new Date(Date.now() - 3 * 60 * 60 * 1000), // vor 3 Std.
    },
    {
        id: '6',
        licensePlate: '35 XYZ 456',
        location: 'IZMIR KONAK',
        reportCount: 1,
        status: TaxiStatus.CAUTION,
        lastReportTime: new Date(Date.now() - 5 * 60 * 60 * 1000), // vor 5 Std.
    },
];

export default function TaxiSearchScreen() {
    const router = useRouter();
    const { isLoggedIn } = useAuth();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState<'all' | TaxiStatus>('all');
    const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
    const [showAuthModal, setShowAuthModal] = useState(false);

    const handleReportPress = () => {
        if (!isLoggedIn) {
            setShowAuthModal(true);
        } else {
            router.push('/(taxi)/taxiReport');
        }
    };

    // Automatische Großbuchstaben-Konvertierung
    const handleSearchChange = (text: string) => {
        setSearchQuery(text.toUpperCase());
    };

    // Formatiere Zeitangaben (z.B. "vor 2 Min", "vor 1 Std.", "Gestern")
    const formatTimeAgo = (date: Date): string => {
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / (1000 * 60));
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffMins < 60) return `vor ${diffMins} Min`;
        if (diffHours < 24) return `vor ${diffHours} Std.`;
        if (diffDays === 1) return 'Gestern';
        return `vor ${diffDays} Tagen`;
    };

    // Gefilterte und gesuchte Ergebnisse
    const filteredReports = useMemo(() => {
        let results = MOCK_TAXI_REPORTS;

        // Filter nach Status
        if (selectedFilter !== 'all') {
            results = results.filter((report) => report.status === selectedFilter);
        }

        // Suche nach Kennzeichen
        if (searchQuery.trim()) {
            results = results.filter((report) =>
                report.licensePlate.toUpperCase().includes(searchQuery.toUpperCase())
            );
        }

        return results;
    }, [searchQuery, selectedFilter]);

    // Kürzlich gesuchte Kennzeichen (Mock)
    const recentSearches = useMemo(() => {
        return MOCK_TAXI_REPORTS.slice(0, 4);
    }, []);

    // Rendert ein einzelnes Taxi-List-Item
    const renderTaxiItem = ({ item }: { item: TaxiReport }) => {
        const statusInfo = TaxiStatusLabels[item.status];
        const statusColors = TaxiStatusColors[item.status];

        return (
            <Pressable
                onPress={() => {
                    router.push(`/(taxi)/${item.id}`);
                }}
            >
                <Box className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
                    <HStack className="items-center justify-between">
                        {/* Linke Seite: Kennzeichen */}
                        <VStack space="xs" className="flex-1">
                            {/* Kennzeichen im Nummernschild-Style */}
                            <Box
                                className="self-start rounded-lg px-3 py-2 border-2"
                                style={{
                                    backgroundColor: '#ffffff',
                                    borderColor: '#1e40af', // EU-Blau
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 2,
                                    elevation: 2,
                                }}
                            >
                                <HStack space="xs" className="items-center">
                                    {/* EU-Flagge Symbol (TR-Flagge) */}
                                    <Box
                                        className="rounded-sm px-1"
                                        style={{ backgroundColor: '#e11d48' }}
                                    >
                                        <Text className="text-white text-xs font-bold">TR</Text>
                                    </Box>
                                    {/* Kennzeichen */}
                                    <Text className="text-gray-900 text-lg font-bold tracking-wider">
                                        {item.licensePlate}
                                    </Text>
                                </HStack>
                            </Box>

                            {/* Standort */}
                            <Text className="text-gray-500 text-xs">{item.location}</Text>

                            {/* Zeitangabe */}
                            <Text className="text-gray-400 text-xs">
                                {formatTimeAgo(item.lastReportTime)}
                            </Text>
                        </VStack>

                        {/* Rechte Seite: Status-Badge */}
                        <Box
                            className="rounded-full px-4 py-2"
                            style={{
                                backgroundColor: statusColors.bg,
                                shadowColor: statusColors.bg,
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.3,
                                shadowRadius: 4,
                                elevation: 3,
                            }}
                        >
                            <HStack space="xs" className="items-center">
                                <Text style={{ fontSize: 16 }}>{statusInfo.emoji}</Text>
                                <Text
                                    className="font-bold text-xs"
                                    style={{ color: statusColors.text }}
                                >
                                    {statusInfo.badge}
                                </Text>
                            </HStack>
                        </Box>
                    </HStack>

                    {/* Meldungen-Zähler */}
                    {item.reportCount > 0 && (
                        <Box className="mt-2 pt-2 border-t border-gray-100">
                            <Text className="text-gray-600 text-xs">
                                {item.reportCount} {item.reportCount === 1 ? 'Meldung' : 'Meldungen'}
                            </Text>
                        </Box>
                    )}
                </Box>
            </Pressable>
        );
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                {/* Header */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between mb-4">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">
                            Taxi Suche
                        </Heading>
                        <Box style={{ width: 28 }} />
                    </HStack>

                    {/* Suchfeld */}
                    <Box className="relative">
                        <Box className="absolute left-3 top-3 z-10">
                            <Search color="#9ca3af" size={20} />
                        </Box>
                        <TextInput
                            value={searchQuery}
                            onChangeText={handleSearchChange}
                            placeholder="z.B. 34 T..."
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
                    </Box>
                </Box>

                {/* Filter-Buttons */}
                <Box className="px-4 py-3 bg-white border-b border-gray-200">
                    <HStack space="sm">
                        {/* Alle */}
                        <Pressable onPress={() => setSelectedFilter('all')}>
                            <Box
                                className="rounded-full px-4 py-2"
                                style={{
                                    backgroundColor: selectedFilter === 'all' ? '#f59e0b' : '#f3f4f6',
                                }}
                            >
                                <Text
                                    className="text-sm font-bold"
                                    style={{
                                        color: selectedFilter === 'all' ? '#ffffff' : '#6b7280',
                                    }}
                                >
                                    Alle
                                </Text>
                            </Box>
                        </Pressable>

                        {/* Sicher (Grün) */}
                        <Pressable onPress={() => setSelectedFilter(TaxiStatus.CLEAN)}>
                            <Box
                                className="rounded-full px-4 py-2"
                                style={{
                                    backgroundColor:
                                        selectedFilter === TaxiStatus.CLEAN ? '#10b981' : '#f3f4f6',
                                }}
                            >
                                <HStack space="xs" className="items-center">
                                    <Text style={{ fontSize: 12 }}>🟢</Text>
                                    <Text
                                        className="text-sm font-bold"
                                        style={{
                                            color:
                                                selectedFilter === TaxiStatus.CLEAN ? '#ffffff' : '#6b7280',
                                        }}
                                    >
                                        Sicher
                                    </Text>
                                </HStack>
                            </Box>
                        </Pressable>

                        {/* Vorsicht (Gelb) */}
                        <Pressable onPress={() => setSelectedFilter(TaxiStatus.CAUTION)}>
                            <Box
                                className="rounded-full px-4 py-2"
                                style={{
                                    backgroundColor:
                                        selectedFilter === TaxiStatus.CAUTION ? '#f59e0b' : '#f3f4f6',
                                }}
                            >
                                <HStack space="xs" className="items-center">
                                    <Text style={{ fontSize: 12 }}>🟡</Text>
                                    <Text
                                        className="text-sm font-bold"
                                        style={{
                                            color:
                                                selectedFilter === TaxiStatus.CAUTION ? '#ffffff' : '#6b7280',
                                        }}
                                    >
                                        Hinweis
                                    </Text>
                                </HStack>
                            </Box>
                        </Pressable>

                        {/* Warnung (Rot) */}
                        <Pressable onPress={() => setSelectedFilter(TaxiStatus.WARNING)}>
                            <Box
                                className="rounded-full px-4 py-2"
                                style={{
                                    backgroundColor:
                                        selectedFilter === TaxiStatus.WARNING ? '#ef4444' : '#f3f4f6',
                                }}
                            >
                                <HStack space="xs" className="items-center">
                                    <Text style={{ fontSize: 12 }}>🔴</Text>
                                    <Text
                                        className="text-sm font-bold"
                                        style={{
                                            color:
                                                selectedFilter === TaxiStatus.WARNING ? '#ffffff' : '#6b7280',
                                        }}
                                    >
                                        Warnung
                                    </Text>
                                </HStack>
                            </Box>
                        </Pressable>
                    </HStack>
                </Box>

                {/* Ergebnis-Liste */}
                <FlatList
                    data={filteredReports}
                    renderItem={renderTaxiItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
                    ListHeaderComponent={
                        searchQuery.trim() === '' ? (
                            <VStack space="md" className="mb-4">
                                {/* Kürzlich gesucht Header */}
                                <HStack className="items-center justify-between">
                                    <Heading size="lg" className="text-gray-900">
                                        Kürzlich gesucht
                                    </Heading>
                                    <Pressable onPress={() => console.log('Alle anzeigen')}>
                                        <Text className="text-orange-500 text-sm font-bold">
                                            Alle anzeigen
                                        </Text>
                                    </Pressable>
                                </HStack>
                            </VStack>
                        ) : null
                    }
                    ListEmptyComponent={
                        <Box className="items-center justify-center py-12">
                            <Text className="text-gray-400 text-center">
                                Keine Ergebnisse gefunden
                            </Text>
                            <Text className="text-gray-400 text-center text-sm mt-2">
                                Versuche es mit einem anderen Kennzeichen
                            </Text>
                        </Box>
                    }
                />

                {/* Fixierter Taxi Melden Button am unteren Rand */}
                <Box
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: 16,
                        paddingBottom: Platform.OS === 'ios' ? 32 : 16,
                        backgroundColor: 'transparent',
                    }}
                >
                    <Pressable
                        onPress={handleReportPress}
                        style={{
                            backgroundColor: isLoggedIn ? '#ef4444' : '#9ca3af',
                            borderRadius: 12,
                            paddingVertical: 16,
                            shadowColor: isLoggedIn ? '#ef4444' : '#9ca3af',
                            shadowOffset: { width: 0, height: 6 },
                            shadowOpacity: isLoggedIn ? 0.4 : 0.2,
                            shadowRadius: 12,
                            elevation: 8,
                        }}
                    >
                        <HStack className="items-center justify-center" space="sm">
                            {isLoggedIn
                                ? <AlertCircle color="#ffffff" size={22} />
                                : <Lock color="#ffffff" size={20} />
                            }
                            <Text
                                style={{
                                    color: '#ffffff',
                                    fontSize: 17,
                                    fontWeight: '700',
                                    letterSpacing: 0.5,
                                }}
                            >
                                Taxi Melden
                            </Text>
                            {!isLoggedIn && (
                                <Box
                                    style={{
                                        backgroundColor: 'rgba(255,255,255,0.2)',
                                        borderRadius: 6,
                                        paddingHorizontal: 6,
                                        paddingVertical: 2,
                                    }}
                                >
                                    <Text style={{ color: '#ffffff', fontSize: 10, fontWeight: '600' }}>
                                        Anmeldung
                                    </Text>
                                </Box>
                            )}
                        </HStack>
                    </Pressable>
                </Box>

                {/* Auth Modal */}
                <AuthModal
                    visible={showAuthModal}
                    onClose={() => setShowAuthModal(false)}
                    actionLabel="um Taxis zu melden"
                />
            </SafeAreaView>
        </Box>
    );
}
