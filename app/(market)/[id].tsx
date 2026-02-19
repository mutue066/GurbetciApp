import React, { useMemo, useState } from 'react';
import { ScrollView, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ChevronLeft, Share2, TrendingDown, Store, TrendingUp, Info } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MOCK_PRODUCT_DETAILS } from '@/src/mocks/products';
import { LineChart } from 'react-native-chart-kit';

type TimePeriod = 7 | 14 | 30;
const TIME_PERIODS: TimePeriod[] = [7, 14, 30];

export default function ProductDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>(30);

    // Lade Produktdetails
    const productData = useMemo(() => {
        return MOCK_PRODUCT_DETAILS[id || ''];
    }, [id]);

    // Fallback wenn Produkt nicht gefunden
    if (!productData) {
        return (
            <Box className="flex-1 bg-gray-50 items-center justify-center">
                <Text className="text-gray-500">Produkt nicht gefunden</Text>
            </Box>
        );
    }

    // Sortiere Preise: Günstigste zuerst, nicht verfügbare am Ende
    const sortedPrices = useMemo(() => {
        const inStock = productData.prices.filter((p) => p.inStock);
        const outOfStock = productData.prices.filter((p) => !p.inStock);

        return [
            ...inStock.sort((a, b) => a.price - b.price),
            ...outOfStock.sort((a, b) => a.price - b.price),
        ];
    }, [productData.prices]);

    // Chart-Daten basierend auf selectedPeriod
    const chartData = useMemo(() => {
        const labels: string[] = [];
        const data: number[] = [];

        const days = selectedPeriod;
        const step = days <= 7 ? 1 : days <= 14 ? 2 : 5;

        // Filtere Preisverlauf
        const filteredHistory = productData.priceHistory.slice(-days);

        for (let i = 0; i < filteredHistory.length; i += step) {
            const point = filteredHistory[i];
            const date = new Date(point.date);

            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            labels.push(`${day}.${month}`);
            data.push(point.price);
        }

        return { labels, data };
    }, [selectedPeriod, productData.priceHistory]);

    // Berechne Statistiken
    const lowestPrice = useMemo(() => {
        const inStockPrices = sortedPrices.filter((p) => p.inStock);
        return inStockPrices.length > 0 ? inStockPrices[0] : null;
    }, [sortedPrices]);

    const averagePrice = useMemo(() => {
        const inStockPrices = sortedPrices.filter((p) => p.inStock);
        if (inStockPrices.length === 0) return null;

        const sum = inStockPrices.reduce((acc, p) => acc + p.price, 0);
        return sum / inStockPrices.length;
    }, [sortedPrices]);

    // Zeitstempel für letzte Aktualisierung
    const lastUpdate = useMemo(() => {
        if (!sortedPrices.length) return 'Keine Daten';

        const latest = sortedPrices[0].lastUpdated;
        const now = new Date();
        const diffMs = now.getTime() - latest.getTime();
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'Gerade eben';
        if (diffMins < 60) return `Vor ${diffMins} Min`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `Vor ${diffHours} Std`;
        const diffDays = Math.floor(diffHours / 24);
        return `Vor ${diffDays} Tag${diffDays > 1 ? 'en' : ''}`;
    }, [sortedPrices]);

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
                            Preis Details
                        </Heading>
                        <Pressable onPress={() => console.log('Share')}>
                            <Share2 color="#ffffff" size={24} />
                        </Pressable>
                    </HStack>
                </Box>

                <ScrollView
                    className="flex-1"
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="lg">
                        {/* Product Card */}
                        <Box className="bg-gray-200 rounded-2xl p-6 shadow-sm border border-gray-300">
                            <VStack space="md" className="items-center">
                                {/* Product Image */}
                                <Box
                                    className="rounded-2xl items-center justify-center"
                                    style={{
                                        width: 140,
                                        height: 140,
                                        backgroundColor: '#ffffff',
                                    }}
                                >
                                    <Text style={{ fontSize: 80 }}>{productData.image}</Text>
                                </Box>

                                {/* Product Name */}
                                <VStack space="xs" className="items-center">
                                    <Heading size="xl" className="text-gray-900">
                                        {productData.name}
                                    </Heading>
                                    <Text className="text-gray-600 text-base">
                                        {productData.description}
                                    </Text>
                                </VStack>
                            </VStack>
                        </Box>

                        {/* Price History Card */}
                        <Box className="bg-gray-200 rounded-2xl p-5 shadow-sm border border-gray-300">
                            <VStack space="md">
                                {/* Header */}
                                <HStack className="items-center justify-between">
                                    <Heading size="md" className="text-gray-900">
                                        Preisverlauf
                                    </Heading>
                                    <TrendingDown color="#10b981" size={20} />
                                </HStack>

                                {/* Current Lowest Price */}
                                {lowestPrice && (
                                    <Box
                                        className="rounded-xl p-4"
                                        style={{ backgroundColor: '#10b98120' }}
                                    >
                                        <Text className="text-green-700 text-sm mb-1 font-semibold">
                                            Günstigster Preis
                                        </Text>
                                        <HStack className="items-end" space="xs">
                                            <Text
                                                className="text-green-600 font-bold text-3xl"
                                                numberOfLines={1}
                                                adjustsFontSizeToFit={true}
                                                minimumFontScale={0.6}
                                            >
                                                {lowestPrice.price.toFixed(2)} ₺
                                            </Text>
                                            {averagePrice && (
                                                <Text className="text-green-700 text-sm mb-2">
                                                    (∅ {averagePrice.toFixed(2)} ₺)
                                                </Text>
                                            )}
                                        </HStack>
                                        <Text className="text-green-700 text-xs mt-1">
                                            bei {lowestPrice.marketName}
                                        </Text>
                                    </Box>
                                )}

                                {/* Period Selector */}
                                <VStack space="xs">
                                    <Text className="text-gray-600 text-sm font-semibold">
                                        Zeitraum
                                    </Text>
                                    <HStack space="xs">
                                        {TIME_PERIODS.map((period) => (
                                            <Pressable
                                                key={period}
                                                onPress={() => setSelectedPeriod(period)}
                                            >
                                                <Box
                                                    className="rounded-full px-4 py-2"
                                                    style={{
                                                        backgroundColor:
                                                            selectedPeriod === period
                                                                ? '#f59e0b'
                                                                : '#f3f4f6',
                                                    }}
                                                >
                                                    <Text
                                                        className="text-sm font-bold"
                                                        style={{
                                                            color:
                                                                selectedPeriod === period
                                                                    ? '#ffffff'
                                                                    : '#6b7280',
                                                        }}
                                                    >
                                                        {period} Tage
                                                    </Text>
                                                </Box>
                                            </Pressable>
                                        ))}
                                    </HStack>
                                </VStack>

                                {/* Chart */}
                                <VStack space="xs">
                                    <HStack className="items-center" space="xs">
                                        <TrendingUp color="#f59e0b" size={16} />
                                        <Text className="text-gray-600 text-sm font-semibold">
                                            Preisentwicklung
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
                                            height={200}
                                            chartConfig={{
                                                backgroundColor: '#ffffff',
                                                backgroundGradientFrom: '#ffffff',
                                                backgroundGradientTo: '#ffffff',
                                                decimalPlaces: 2,
                                                color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
                                                labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
                                                style: {
                                                    borderRadius: 16,
                                                },
                                                propsForDots: {
                                                    r: '4',
                                                    strokeWidth: '2',
                                                    stroke: '#10b981',
                                                },
                                            }}
                                            bezier
                                            style={{
                                                borderRadius: 12,
                                            }}
                                        />
                                    </Box>
                                </VStack>
                            </VStack>
                        </Box>

                        {/* Market Comparison */}
                        <Box className="bg-gray-200 rounded-2xl p-5 shadow-sm border border-gray-300">
                            <VStack space="md">
                                {/* Header */}
                                <HStack className="items-center justify-between">
                                    <Heading size="md" className="text-gray-900">
                                        Marktvergleich
                                    </Heading>
                                    <Store color="#f59e0b" size={20} />
                                </HStack>

                                {/* Update Time */}
                                <HStack className="items-center" space="xs">
                                    <Info color="#6b7280" size={14} />
                                    <Text className="text-gray-500 text-xs">
                                        Aktualisiert: {lastUpdate}
                                    </Text>
                                </HStack>

                                {/* Price List */}
                                <VStack space="sm">
                                    {sortedPrices.map((marketPrice, index) => {
                                        const isLowest =
                                            lowestPrice && marketPrice.price === lowestPrice.price && marketPrice.inStock;

                                        return (
                                            <Box
                                                key={`${marketPrice.marketName}-${index}`}
                                                className="rounded-xl p-4 border"
                                                style={{
                                                    backgroundColor: marketPrice.inStock
                                                        ? '#ffffff'
                                                        : '#f3f4f6',
                                                    borderColor: isLowest ? '#10b981' : '#d1d5db',
                                                    borderWidth: isLowest ? 2 : 1,
                                                    opacity: marketPrice.inStock ? 1 : 0.6,
                                                }}
                                            >
                                                <HStack className="items-center justify-between">
                                                    {/* Market Info */}
                                                    <VStack className="flex-1">
                                                        <HStack className="items-center" space="xs">
                                                            <Text className="text-gray-900 font-bold text-base">
                                                                {marketPrice.marketName}
                                                            </Text>
                                                            {isLowest && (
                                                                <Box
                                                                    className="rounded-full px-2 py-0.5"
                                                                    style={{ backgroundColor: '#10b981' }}
                                                                >
                                                                    <Text className="text-white text-xs font-bold">
                                                                        GÜNSTIGST
                                                                    </Text>
                                                                </Box>
                                                            )}
                                                        </HStack>
                                                        <Text className="text-gray-500 text-xs mt-1">
                                                            {marketPrice.inStock ? '✓ Auf Lager' : '✗ Nicht verfügbar'}
                                                        </Text>
                                                    </VStack>

                                                    {/* Price */}
                                                    <VStack className="items-end">
                                                        <Text
                                                            className="font-bold"
                                                            style={{
                                                                fontSize: 20,
                                                                color: isLowest ? '#10b981' : '#111827',
                                                            }}
                                                        >
                                                            {marketPrice.price.toFixed(2)} ₺
                                                        </Text>
                                                        {marketPrice.inStock && (
                                                            <Pressable
                                                                style={{
                                                                    backgroundColor: isLowest
                                                                        ? '#10b981'
                                                                        : '#9ca3af',
                                                                    borderRadius: 8,
                                                                    paddingHorizontal: 12,
                                                                    paddingVertical: 6,
                                                                    marginTop: 4,
                                                                }}
                                                            >
                                                                <Text className="text-white text-xs font-bold">
                                                                    ZUM MARKT
                                                                </Text>
                                                            </Pressable>
                                                        )}
                                                    </VStack>
                                                </HStack>
                                            </Box>
                                        );
                                    })}
                                </VStack>
                            </VStack>
                        </Box>

                        {/* Info Note */}
                        <Box
                            className="rounded-xl p-4 border"
                            style={{
                                backgroundColor: 'rgba(251, 146, 60, 0.08)',
                                borderColor: '#fb923c',
                            }}
                        >
                            <HStack space="sm">
                                <Text style={{ fontSize: 16 }}>💡</Text>
                                <VStack className="flex-1" space="xs">
                                    <Text className="text-orange-900 text-sm font-bold">
                                        Hinweis
                                    </Text>
                                    <Text className="text-orange-800 text-xs">
                                        Die Preise stammen aus verschiedenen Quellen und können abweichen.
                                        Verwende diese Informationen als Orientierung für deinen Einkauf.
                                    </Text>
                                </VStack>
                            </HStack>
                        </Box>

                        {/* Spacer */}
                        <Box style={{ height: 20 }} />
                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
