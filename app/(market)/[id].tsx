import React, { useMemo } from 'react';
import { ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { useToast, Toast, ToastTitle } from '@/components/ui/toast';
import { ChevronLeft, ChevronRight, MapPin, TrendingDown } from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { marketStore } from '@/src/store/marketStore';
import { DepotInfo } from '@/src/services/priceService';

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

export default function ProductDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    const product = useMemo(() => marketStore.getProduct(id ?? ''), [id]);

    const sortedDepots = useMemo((): DepotInfo[] => {
        if (!product) return [];
        return [...product.productDepotInfoList].sort((a, b) => a.price - b.price);
    }, [product]);

    const cheapest = sortedDepots[0] ?? null;
    const mostExpensive = sortedDepots[sortedDepots.length - 1] ?? null;
    const savings = cheapest && mostExpensive ? mostExpensive.price - cheapest.price : 0;

    const toast = useToast();
    const showComingSoonToast = () => {
        toast.show({
            placement: 'bottom',
            duration: 2500,
            render: ({ id }) => (
                <Toast nativeID={id} action="info" variant="solid">
                    <ToastTitle>Weiterleitung in Arbeit...</ToastTitle>
                </Toast>
            ),
        });
    };

    if (!product) {
        return (
            <Box className="flex-1 bg-gray-50 items-center justify-center p-6">
                <Text size="lg" className="text-gray-500 text-center">Produkt nicht gefunden</Text>
                <Pressable onPress={() => router.back()} className="mt-4">
                    <Text size="lg" className="text-orange-500 font-bold">Zurück</Text>
                </Pressable>
            </Box>
        );
    }

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>

                {/* Header */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white flex-1 text-center mx-4" numberOfLines={1}>
                            {product.title}
                        </Heading>
                        <Box className="w-7" />
                    </HStack>
                </Box>

                <ScrollView
                    contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="lg">

                        {/* Produkt Info Card — vertikal, nutzt volle Breite */}
                        <Box className="bg-white rounded-2xl p-6 border border-gray-200 items-center">
                            {/* Bild */}
                            <Box className="rounded-2xl bg-gray-100 items-center justify-center mb-4 w-full py-10">
                                {product.imageUrl ? (
                                    <Image
                                        source={{ uri: product.imageUrl }}
                                        className="w-full rounded-2xl"
                                        style={{ aspectRatio: 1 }}
                                        resizeMode="contain"
                                    />
                                ) : (
                                    <Text size="5xl">🛒</Text>
                                )}
                            </Box>

                            {/* Infos */}
                            <Heading size="2xl" className="text-gray-900 text-center">{product.title}</Heading>
                            <Text size="lg" className="text-gray-500 mt-1 text-center">{product.brand}</Text>
                            <Box className="mt-3 bg-gray-100 rounded-lg px-4 py-2">
                                <Text size="md" className="text-gray-600 font-semibold">
                                    {product.refinedVolumeOrWeight}
                                </Text>
                            </Box>
                        </Box>

                        {/* Preis-Zusammenfassung — volle Breite, kein abgeschnittener HStack */}
                        {cheapest && (
                            <Box
                                className="rounded-2xl p-6 border"
                                style={{ backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' }}
                            >
                                <HStack space="xs" className="items-center mb-2">
                                    <TrendingDown color="#16a34a" size={18} />
                                    <Text size="md" className="text-green-700 font-semibold">
                                        Günstigster Preis
                                    </Text>
                                </HStack>

                                <Heading size="4xl" className="text-green-600 mb-1">
                                    {cheapest.price.toFixed(2)} ₺
                                </Heading>

                                <Text size="md" className="text-green-700">
                                    bei {cheapest.depotName}
                                </Text>

                                {savings > 0.01 && (
                                    <Box
                                        className="mt-4 rounded-xl px-4 py-3"
                                        style={{ backgroundColor: '#dcfce7' }}
                                    >
                                        <HStack className="items-center justify-between">
                                            <Text size="sm" className="text-green-700">
                                                Ersparnis vs. teuerstem Markt
                                            </Text>
                                            <Text size="lg" className="text-green-700 font-bold">
                                                -{savings.toFixed(2)} ₺
                                            </Text>
                                        </HStack>
                                    </Box>
                                )}
                            </Box>
                        )}

                        {/* Markt Vergleich */}
                        <VStack space="sm">
                            <Heading size="lg" className="text-gray-900">
                                Preisvergleich ({sortedDepots.length} Filialen)
                            </Heading>

                            {sortedDepots.map((depot, index) => {
                                const isFirst = index === 0;
                                const marketColor = getMarketColor(depot.marketAdi);
                                const diff = depot.price - (cheapest?.price ?? 0);

                                return (
                                    <Pressable key={depot.depotId} onPress={showComingSoonToast}>
                                    <Box
                                        className="bg-white rounded-2xl overflow-hidden border"
                                        style={{
                                            borderColor: isFirst ? '#bbf7d0' : '#e5e7eb',
                                            borderWidth: isFirst ? 2 : 1,
                                        }}
                                    >
                                        <HStack style={{ alignItems: 'stretch' }}>
                                            {/* Markt-Farblinie links */}
                                            <Box style={{ width: 5, backgroundColor: marketColor }} />

                                            <HStack className="flex-1 px-4 py-4 items-center" space="md">
                                                {/* Rang-Kreis */}
                                                <Box
                                                    className="rounded-full items-center justify-center w-8 h-8"
                                                    style={{ backgroundColor: isFirst ? '#dcfce7' : '#f3f4f6' }}
                                                >
                                                    <Text
                                                        size="sm"
                                                        className="font-bold"
                                                        style={{ color: isFirst ? '#16a34a' : '#9ca3af' }}
                                                    >
                                                        {index + 1}
                                                    </Text>
                                                </Box>

                                                {/* Markt Info */}
                                                <VStack className="flex-1" space="xs">
                                                    <HStack space="xs" className="items-center flex-wrap">
                                                        <Box
                                                            className="rounded px-2 py-1"
                                                            style={{ backgroundColor: marketColor + '20' }}
                                                        >
                                                            <Text
                                                                size="sm"
                                                                className="font-bold"
                                                                style={{ color: marketColor }}
                                                            >
                                                                {depot.marketAdi.toUpperCase()}
                                                            </Text>
                                                        </Box>
                                                        {isFirst && (
                                                            <Box
                                                                className="rounded px-2 py-1"
                                                                style={{ backgroundColor: '#dcfce7' }}
                                                            >
                                                                <Text size="sm" className="text-green-700 font-bold">
                                                                    GÜNSTIGST
                                                                </Text>
                                                            </Box>
                                                        )}
                                                    </HStack>
                                                    <HStack space="xs" className="items-center">
                                                        <MapPin color="#9ca3af" size={13} />
                                                        <Text size="sm" className="text-gray-500 flex-1" numberOfLines={1}>
                                                            {depot.depotName}
                                                        </Text>
                                                    </HStack>
                                                </VStack>

                                                {/* Preis + Pfeil */}
                                                <VStack className="items-end" space="xs">
                                                    <Heading
                                                        size="lg"
                                                        style={{ color: isFirst ? '#16a34a' : '#111827' }}
                                                    >
                                                        {depot.unitPrice}
                                                    </Heading>
                                                    {diff > 0.01 && (
                                                        <Text size="sm" className="text-red-400">
                                                            +{diff.toFixed(2)} ₺
                                                        </Text>
                                                    )}
                                                    <ChevronRight color="#d1d5db" size={16} />
                                                </VStack>
                                            </HStack>
                                        </HStack>
                                    </Box>
                                    </Pressable>
                                );
                            })}
                        </VStack>

                        {/* Info Note */}
                        <Box
                            className="rounded-2xl p-4 border"
                            style={{ backgroundColor: 'rgba(251,146,60,0.08)', borderColor: '#fb923c' }}
                        >
                            <Text size="sm" className="text-orange-800">
                                Preise dienen als Orientierung und können vor Ort abweichen.
                                Daten von marketfiyati.org.tr / Cimri.
                            </Text>
                        </Box>

                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
