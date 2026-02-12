import React, { useState } from 'react';
import { ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ChevronLeft, Search, MapPin, ChevronDown, Bell, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { MOCK_PRODUCTS, MOCK_PRODUCT_DETAILS } from '@/src/mocks/products';

export default function MarketPricesScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [location, setLocation] = useState('Beşiktaş, İstanbul');
    const [showLocationModal, setShowLocationModal] = useState(false);
    const [tempLocation, setTempLocation] = useState(location);

    // Filtere Produkte basierend auf Sucheingabe
    const filteredProducts = MOCK_PRODUCTS.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.nameEn.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Berechne niedrigsten Preis für jedes Produkt
    const getLowestPrice = (productId: string): number | null => {
        const details = MOCK_PRODUCT_DETAILS[productId];
        if (!details || !details.prices.length) return null;

        const inStockPrices = details.prices.filter((p) => p.inStock);
        if (!inStockPrices.length) return null;

        return Math.min(...inStockPrices.map((p) => p.price));
    };

    // Location Modal Handler
    const handleLocationConfirm = () => {
        setLocation(tempLocation);
        setShowLocationModal(false);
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
                        <Heading size="xl" className="text-white">
                            Markt Preise
                        </Heading>
                        <Pressable onPress={() => console.log('Notifications')}>
                            <Bell color="#ffffff" size={24} />
                        </Pressable>
                    </HStack>

                    {/* Location Selector */}
                    <Pressable onPress={() => setShowLocationModal(true)}>
                        <Box
                            className="rounded-xl px-4 py-3"
                            style={{ backgroundColor: '#374151' }}
                        >
                            <HStack className="items-center justify-between">
                                <HStack className="items-center flex-1" space="xs">
                                    <MapPin color="#10b981" size={18} />
                                    <VStack className="flex-1">
                                        <Text className="text-gray-400 text-xs uppercase">
                                            Preise für
                                        </Text>
                                        <Text className="text-white font-bold text-base">
                                            {location}
                                        </Text>
                                    </VStack>
                                </HStack>
                                <ChevronDown color="#9ca3af" size={20} />
                            </HStack>
                        </Box>
                    </Pressable>
                </Box>

                <ScrollView
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="lg">
                        {/* Search Bar */}
                        <Box
                            className="rounded-xl px-4 py-3 shadow-sm border border-gray-300"
                            style={{ backgroundColor: '#ffffff' }}
                        >
                            <HStack className="items-center" space="sm">
                                <Search color="#6b7280" size={20} />
                                <TextInput
                                    value={searchQuery}
                                    onChangeText={setSearchQuery}
                                    placeholder="Produkt suchen... (z.B. Äpfel, Tomate)"
                                    placeholderTextColor="#9ca3af"
                                    style={{
                                        flex: 1,
                                        fontSize: 16,
                                        color: '#111827',
                                    }}
                                />
                                {searchQuery.length > 0 && (
                                    <Pressable onPress={() => setSearchQuery('')}>
                                        <X color="#9ca3af" size={20} />
                                    </Pressable>
                                )}
                            </HStack>
                        </Box>

                        {/* Products List */}
                        <VStack space="md">
                            <Heading size="lg" className="text-gray-900">
                                {searchQuery ? 'Suchergebnisse' : 'Beliebte Produkte'}
                            </Heading>

                            {filteredProducts.length === 0 ? (
                                <Box className="bg-gray-200 rounded-xl p-8 items-center border border-gray-300">
                                    <Text className="text-gray-500 text-center text-base">
                                        🔍 Keine Produkte gefunden
                                    </Text>
                                    <Text className="text-gray-400 text-center text-sm mt-2">
                                        Versuche es mit einem anderen Suchbegriff
                                    </Text>
                                </Box>
                            ) : (
                                filteredProducts.map((product) => {
                                    const lowestPrice = getLowestPrice(product.id);
                                    return (
                                        <Pressable
                                            key={product.id}
                                            onPress={() =>
                                                router.push(`/(market)/${product.id}`)
                                            }
                                        >
                                            <Box className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300">
                                                <HStack space="md" className="items-center">
                                                    {/* Product Image */}
                                                    <Box
                                                        className="rounded-xl items-center justify-center"
                                                        style={{
                                                            width: 80,
                                                            height: 80,
                                                            backgroundColor: '#ffffff',
                                                        }}
                                                    >
                                                        <Text style={{ fontSize: 48 }}>
                                                            {product.image}
                                                        </Text>
                                                    </Box>

                                                    {/* Product Info */}
                                                    <VStack className="flex-1" space="xs">
                                                        <Heading size="md" className="text-gray-900">
                                                            {product.name}
                                                        </Heading>
                                                        <Text className="text-gray-600 text-sm">
                                                            {product.description}
                                                        </Text>

                                                        {/* Price Badge */}
                                                        {lowestPrice && (
                                                            <HStack className="items-center" space="xs">
                                                                <Box
                                                                    className="rounded-lg px-3 py-1.5"
                                                                    style={{ backgroundColor: '#10b981' }}
                                                                >
                                                                    <Text className="text-white font-bold text-sm">
                                                                        ab {lowestPrice.toFixed(2)} ₺
                                                                    </Text>
                                                                </Box>
                                                                <Text className="text-gray-500 text-xs">
                                                                    / {product.unit}
                                                                </Text>
                                                            </HStack>
                                                        )}
                                                    </VStack>

                                                    {/* Arrow */}
                                                    <Box>
                                                        <ChevronDown
                                                            color="#9ca3af"
                                                            size={24}
                                                            style={{ transform: [{ rotate: '-90deg' }] }}
                                                        />
                                                    </Box>
                                                </HStack>
                                            </Box>
                                        </Pressable>
                                    );
                                })
                            )}
                        </VStack>

                        {/* Info Box */}
                        <Box
                            className="rounded-xl p-4 border"
                            style={{
                                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                                borderColor: '#3b82f6',
                            }}
                        >
                            <HStack space="sm">
                                <Text style={{ fontSize: 16 }}>ℹ️</Text>
                                <VStack className="flex-1" space="xs">
                                    <Text className="text-blue-900 text-sm font-bold">
                                        Tipp
                                    </Text>
                                    <Text className="text-blue-800 text-xs">
                                        Preise werden regelmäßig aktualisiert. Die tatsächlichen Preise
                                        können abweichen. Nutze dies als Orientierung.
                                    </Text>
                                </VStack>
                            </HStack>
                        </Box>

                        {/* Spacer */}
                        <Box style={{ height: 20 }} />
                    </VStack>
                </ScrollView>
            </SafeAreaView>

            {/* Location Modal */}
            <Modal
                visible={showLocationModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowLocationModal(false)}
            >
                <Box className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <Pressable
                        className="flex-1"
                        onPress={() => setShowLocationModal(false)}
                    />
                    <Box
                        className="bg-white rounded-t-3xl p-6"
                        style={{
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: -4 },
                            shadowOpacity: 0.1,
                            shadowRadius: 12,
                            elevation: 10,
                        }}
                    >
                        <VStack space="lg">
                            {/* Modal Header */}
                            <HStack className="items-center justify-between">
                                <Heading size="lg" className="text-gray-900">
                                    Standort wählen
                                </Heading>
                                <Pressable onPress={() => setShowLocationModal(false)}>
                                    <X color="#6b7280" size={28} />
                                </Pressable>
                            </HStack>

                            {/* Location Input */}
                            <Box
                                className="rounded-xl px-4 py-3 border-2"
                                style={{
                                    backgroundColor: '#f9fafb',
                                    borderColor: '#d1d5db',
                                }}
                            >
                                <TextInput
                                    value={tempLocation}
                                    onChangeText={setTempLocation}
                                    placeholder="z.B. Beşiktaş, İstanbul"
                                    placeholderTextColor="#9ca3af"
                                    style={{
                                        fontSize: 16,
                                        color: '#111827',
                                    }}
                                />
                            </Box>

                            {/* Quick Location Options */}
                            <VStack space="xs">
                                <Text className="text-gray-600 text-sm font-semibold">
                                    Beliebte Standorte
                                </Text>
                                {[
                                    'Beşiktaş, İstanbul',
                                    'Kadıköy, İstanbul',
                                    'Şişli, İstanbul',
                                    'Ankara, Çankaya',
                                    'İzmir, Konak',
                                ].map((loc) => (
                                    <Pressable
                                        key={loc}
                                        onPress={() => setTempLocation(loc)}
                                    >
                                        <Box
                                            className="rounded-lg px-4 py-3"
                                            style={{
                                                backgroundColor:
                                                    tempLocation === loc ? '#f59e0b20' : '#f3f4f6',
                                            }}
                                        >
                                            <HStack className="items-center" space="sm">
                                                <MapPin
                                                    color={tempLocation === loc ? '#f59e0b' : '#6b7280'}
                                                    size={18}
                                                />
                                                <Text
                                                    className="text-base"
                                                    style={{
                                                        color: tempLocation === loc ? '#f59e0b' : '#111827',
                                                        fontWeight: tempLocation === loc ? '700' : '400',
                                                    }}
                                                >
                                                    {loc}
                                                </Text>
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                ))}
                            </VStack>

                            {/* Confirm Button */}
                            <Pressable
                                onPress={handleLocationConfirm}
                                style={{
                                    backgroundColor: '#f59e0b',
                                    borderRadius: 12,
                                    paddingVertical: 16,
                                    shadowColor: '#f59e0b',
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 8,
                                    elevation: 6,
                                }}
                            >
                                <Text
                                    style={{
                                        color: '#ffffff',
                                        fontSize: 18,
                                        fontWeight: '700',
                                        textAlign: 'center',
                                    }}
                                >
                                    Bestätigen
                                </Text>
                            </Pressable>
                        </VStack>
                    </Box>
                </Box>
            </Modal>
        </Box>
    );
}
