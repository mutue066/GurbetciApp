import React, { useState, useRef } from 'react';
import { ScrollView, Pressable, TextInput, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ChevronLeft, Search, MapPin, X, Clock, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { MarketProduct } from '@/src/services/priceService';
import { marketStore } from '@/src/store/marketStore';
import { useSearchHistory } from '@/src/hooks/useSearchHistory';
import { getMockResults } from '@/src/mocks/marketProducts';

const MARKET_COLORS: Record<string, string> = {
    bim: '#E30613',
    a101: '#F58220',
    migros: '#F26522',
    sok: '#8B1A1A',
    carrefour: '#003DA5',
    tarim_kredi: '#2E7D32',
};

const getMarketColor = (marketAdi: string) =>
    MARKET_COLORS[marketAdi.toLowerCase()] ?? '#6b7280';

const getCheapestDepot = (product: MarketProduct) =>
    [...product.productDepotInfoList].sort((a, b) => a.price - b.price)[0];

export default function ComparePriceScreen() {
    const router = useRouter();
    const inputRef = useRef<TextInput>(null);
    const [keyword, setKeyword] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<MarketProduct[]>([]);
    const [searched, setSearched] = useState(false);
    const { history, addToHistory, removeFromHistory } = useSearchHistory();

    const handleSearch = async (term: string) => {
        const q = term.trim();
        if (!q) return;

        setKeyword(q);
        setLoading(true);
        setSearched(true);
        inputRef.current?.blur();

        await new Promise((r) => setTimeout(r, 400));

        const data = getMockResults(q);
        marketStore.setResults(q, data);
        setResults(data);
        setLoading(false);
        addToHistory(q);
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>

                {/* Header */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between mb-3">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">Markt Preise</Heading>
                        <Box className="w-7" />
                    </HStack>
                    <HStack className="items-center" space="xs">
                        <MapPin color="#10b981" size={14} />
                        <Text size="sm" className="text-gray-400">Istanbul, Besiktas (Demo)</Text>
                    </HStack>
                </Box>

                <ScrollView
                    contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <VStack space="lg">

                        {/* Search Bar */}
                        <HStack
                            className="bg-white rounded-2xl px-4 py-4 border border-gray-200 items-center"
                            space="sm"
                        >
                            <Search color="#9ca3af" size={20} />
                            <TextInput
                                ref={inputRef}
                                value={keyword}
                                onChangeText={setKeyword}
                                onSubmitEditing={() => handleSearch(keyword)}
                                placeholder="Produkt suchen... (z.B. ekmek, süt)"
                                placeholderTextColor="#9ca3af"
                                returnKeyType="search"
                                style={{ flex: 1, fontSize: 16, color: '#111827' }}
                            />
                            {keyword.length > 0 && (
                                <Pressable onPress={() => setKeyword('')} hitSlop={8}>
                                    <X color="#9ca3af" size={18} />
                                </Pressable>
                            )}
                        </HStack>

                        {/* Search Button */}
                        <Pressable
                            onPress={() => handleSearch(keyword)}
                            disabled={loading || !keyword.trim()}
                            className="rounded-2xl py-4"
                            style={{ backgroundColor: !keyword.trim() || loading ? '#d1d5db' : '#f59e0b' }}
                        >
                            <Text size="lg" className="text-white font-bold text-center">
                                {loading ? 'Suche läuft...' : 'Preise vergleichen'}
                            </Text>
                        </Pressable>

                        {/* Loading */}
                        {loading && (
                            <Box className="items-center py-10">
                                <ActivityIndicator size="large" color="#f59e0b" />
                                <Text size="md" className="text-gray-500 mt-3">Preise werden geladen...</Text>
                            </Box>
                        )}

                        {/* Suchhistorie */}
                        {!loading && !searched && history.length > 0 && (
                            <VStack space="sm">
                                <HStack space="xs" className="items-center">
                                    <Clock color="#9ca3af" size={14} />
                                    <Text size="sm" className="text-gray-500 font-semibold">Letzte Suchen</Text>
                                </HStack>
                                <Box className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                                    {history.map((term, i) => (
                                        <HStack
                                            key={term}
                                            className="items-center px-4 py-3"
                                            style={{
                                                borderTopWidth: i > 0 ? 1 : 0,
                                                borderColor: '#f3f4f6',
                                            }}
                                        >
                                            <Pressable
                                                className="flex-1"
                                                onPress={() => handleSearch(term)}
                                            >
                                                <HStack space="sm" className="items-center">
                                                    <Search color="#d1d5db" size={16} />
                                                    <Text size="md" className="text-gray-700">{term}</Text>
                                                </HStack>
                                            </Pressable>
                                            <Pressable onPress={() => removeFromHistory(term)} hitSlop={8}>
                                                <X color="#d1d5db" size={16} />
                                            </Pressable>
                                        </HStack>
                                    ))}
                                </Box>
                            </VStack>
                        )}

                        {/* Keine Ergebnisse */}
                        {!loading && searched && results.length === 0 && (
                            <Box className="bg-white rounded-2xl p-10 items-center border border-gray-200">
                                <Text className="text-5xl">🔍</Text>
                                <Heading size="lg" className="text-gray-700 mt-4 text-center">
                                    Nichts gefunden
                                </Heading>
                                <Text size="md" className="text-gray-400 text-center mt-2">
                                    Versuch einen anderen Begriff auf Türkisch
                                </Text>
                            </Box>
                        )}

                        {/* Ergebnisse */}
                        {!loading && results.length > 0 && (
                            <VStack space="sm">
                                <Text size="sm" className="text-gray-500">
                                    {results.length} Produkt{results.length !== 1 ? 'e' : ''} gefunden
                                </Text>
                                {results.map((product) => {
                                    const cheapest = getCheapestDepot(product);
                                    const depotCount = product.productDepotInfoList.length;
                                    const marketColor = getMarketColor(cheapest.marketAdi);

                                    return (
                                        <Pressable
                                            key={product.id}
                                            onPress={() => router.push(`/(market)/${product.id}`)}
                                        >
                                            <Box className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                                                <HStack style={{ alignItems: 'stretch' }}>
                                                    {/* Farbige linke Linie */}
                                                    <Box style={{ width: 5, backgroundColor: marketColor }} />

                                                    <HStack className="flex-1 px-4 py-4 items-center" space="md">
                                                        <VStack className="flex-1" space="xs">
                                                            <Heading size="lg" className="text-gray-900">
                                                                {product.title}
                                                            </Heading>
                                                            <HStack space="sm" className="items-center">
                                                                <Text size="sm" className="text-gray-400">
                                                                    {product.brand}
                                                                </Text>
                                                                <Text size="sm" className="text-gray-300">•</Text>
                                                                <Text size="sm" className="text-gray-400">
                                                                    {product.refinedVolumeOrWeight}
                                                                </Text>
                                                            </HStack>
                                                            <HStack space="xs" className="items-center mt-1">
                                                                <Box
                                                                    className="rounded-md px-2 py-1"
                                                                    style={{ backgroundColor: marketColor + '20' }}
                                                                >
                                                                    <Text
                                                                        size="xs"
                                                                        className="font-bold"
                                                                        style={{ color: marketColor }}
                                                                    >
                                                                        {cheapest.marketAdi.toUpperCase()}
                                                                    </Text>
                                                                </Box>
                                                                <Text size="xs" className="text-gray-400">
                                                                    {depotCount} Filiale{depotCount !== 1 ? 'n' : ''}
                                                                </Text>
                                                            </HStack>
                                                        </VStack>

                                                        {/* Preis rechts */}
                                                        <VStack className="items-end" space="xs">
                                                            <Text size="sm" className="text-gray-400">ab</Text>
                                                            <Heading size="xl" className="text-green-500">
                                                                {cheapest.price.toFixed(2)} ₺
                                                            </Heading>
                                                            <ChevronRight color="#d1d5db" size={18} />
                                                        </VStack>
                                                    </HStack>
                                                </HStack>
                                            </Box>
                                        </Pressable>
                                    );
                                })}
                            </VStack>
                        )}

                        {/* Erster Besuch */}
                        {!loading && !searched && history.length === 0 && (
                            <Box className="items-center py-16">
                                <Text className="text-6xl">🛒</Text>
                                <Heading size="xl" className="text-gray-700 mt-5 text-center">
                                    Was kostet das?
                                </Heading>
                                <Text size="md" className="text-gray-400 text-center mt-2">
                                    Vergleiche Preise bei BIM, A101,{'\n'}Migros und mehr — in deiner Nähe.
                                </Text>
                            </Box>
                        )}

                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
