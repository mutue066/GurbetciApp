import React, { useState, useEffect } from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText, ButtonIcon } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Pressable } from "react-native";
import {
    ChevronLeft,
    RefreshCw,
    ArrowLeftRight,
    TrendingUp,
    Plus,
    Minus,
    AlertTriangle,
    BadgeCheck,
    ChevronDown
} from "lucide-react-native";
import { useRouter } from "expo-router";

export default function CurrencyConverterLayout() {
    const router = useRouter();

    // State Management
    const [fromCurrency, setFromCurrency] = useState<"EUR" | "TRY">("EUR");
    const [toCurrency, setToCurrency] = useState<"EUR" | "TRY">("TRY");
    const [exchangeRate, setExchangeRate] = useState(34.62);
    const [pricePerItem, setPricePerItem] = useState("25");
    const [quantity, setQuantity] = useState(3);

    // Berechnungen
    const totalInOriginal = parseFloat(pricePerItem || "0") * quantity;
    const totalConverted = fromCurrency === "EUR"
        ? totalInOriginal * exchangeRate
        : totalInOriginal / exchangeRate;

    const swapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const refreshRate = () => {
        // Hier würde die API-Call kommen
        console.log("Refreshing exchange rate...");
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                {/* Header - Genau wie taxiSearch */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between mb-2">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">
                            Währungsumrechner
                        </Heading>
                        <Pressable onPress={refreshRate}>
                            <RefreshCw color="#ffffff" size={24} />
                        </Pressable>
                    </HStack>
                </Box>

                <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
                    <VStack space="lg" className="px-4 pt-4">

                        {/* Currency Selection Card */}
                        <Box className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300">
                            <HStack className="items-center justify-between">
                                {/* Von (From) */}
                                <VStack space="xs" style={{ flex: 1 }}>
                                    <Text className="text-gray-500 text-xs font-semibold">Von</Text>
                                    <Pressable>
                                        <Box
                                            className="rounded-xl p-3"
                                            style={{
                                                backgroundColor: '#f3f4f6',
                                                borderWidth: 1,
                                                borderColor: '#e5e7eb'
                                            }}
                                        >
                                            <HStack className="items-center justify-between">
                                                <HStack className="items-center" space="sm">
                                                    {/* EU/TR Flag Icon */}
                                                    <Box
                                                        className="rounded-full items-center justify-center"
                                                        style={{
                                                            width: 32,
                                                            height: 32,
                                                            backgroundColor: fromCurrency === "EUR" ? '#457FCA' : '#e11d48'
                                                        }}
                                                    >
                                                        <Text className="text-white font-bold text-xs">
                                                            {fromCurrency === "EUR" ? "EU" : "TR"}
                                                        </Text>
                                                    </Box>
                                                    <VStack>
                                                        <Text className="text-gray-900 font-bold">{fromCurrency}</Text>
                                                        <Text className="text-gray-500 text-xs">
                                                            {fromCurrency === "EUR" ? "Euro" : "Lira"}
                                                        </Text>
                                                    </VStack>
                                                </HStack>
                                                <ChevronDown color="#9ca3af" size={20} />
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                </VStack>

                                {/* Swap Button */}
                                <Pressable onPress={swapCurrencies}>
                                    <Box
                                        className="rounded-full items-center justify-center mx-3"
                                        style={{
                                            width: 40,
                                            height: 40,
                                            backgroundColor: '#f59e0b'
                                        }}
                                    >
                                        <ArrowLeftRight color="#ffffff" size={20} />
                                    </Box>
                                </Pressable>

                                {/* Zu (To) */}
                                <VStack space="xs" style={{ flex: 1 }}>
                                    <Text className="text-gray-500 text-xs font-semibold">Zu</Text>
                                    <Pressable>
                                        <Box
                                            className="rounded-xl p-3"
                                            style={{
                                                backgroundColor: '#f3f4f6',
                                                borderWidth: 1,
                                                borderColor: '#e5e7eb'
                                            }}
                                        >
                                            <HStack className="items-center justify-between">
                                                <HStack className="items-center" space="sm">
                                                    {/* TR/EU Flag Icon */}
                                                    <Box
                                                        className="rounded-full items-center justify-center"
                                                        style={{
                                                            width: 32,
                                                            height: 32,
                                                            backgroundColor: toCurrency === "TRY" ? '#e11d48' : '#457FCA'
                                                        }}
                                                    >
                                                        <Text className="text-white font-bold text-xs">
                                                            {toCurrency === "TRY" ? "TR" : "EU"}
                                                        </Text>
                                                    </Box>
                                                    <VStack>
                                                        <Text className="text-gray-900 font-bold">{toCurrency}</Text>
                                                        <Text className="text-gray-500 text-xs">
                                                            {toCurrency === "TRY" ? "Lira" : "Euro"}
                                                        </Text>
                                                    </VStack>
                                                </HStack>
                                                <ChevronDown color="#9ca3af" size={20} />
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                </VStack>
                            </HStack>

                            {/* Live Rate Display */}
                            <HStack className="items-center justify-center mt-4" space="sm">
                                <TrendingUp color="#10b981" size={16} />
                                <Text className="text-gray-900 font-semibold">
                                    1 EUR = {exchangeRate.toFixed(2)} TRY
                                </Text>
                                <Box
                                    className="px-2 py-1 rounded-md"
                                    style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                                >
                                    <Text className="text-green-600 text-xs font-bold">Live Rate</Text>
                                </Box>
                            </HStack>
                        </Box>

                        {/* Price per Item & Quantity - Side by Side */}
                        <HStack space="md" className="items-start">
                            {/* Price per Item */}
                            <VStack space="sm" className="flex-1">
                                <Text className="text-gray-900 font-semibold text-center">Preis pro Artikel</Text>
                                <Box
                                    className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300"
                                    style={{ height: 80 }}
                                >
                                    <HStack className="items-center justify-between h-full">
                                        <Input
                                            variant="outline"
                                            size="xl"
                                            className="flex-1 border-0"
                                            style={{ backgroundColor: 'transparent' }}
                                        >
                                            <InputField
                                                value={pricePerItem}
                                                onChangeText={setPricePerItem}
                                                keyboardType="numeric"
                                                placeholder="0"
                                                className="text-gray-900 text-3xl font-bold"
                                                placeholderTextColor="#9ca3af"
                                            />
                                        </Input>
                                        <Text className="text-gray-900 text-2xl font-bold ml-2">
                                            {fromCurrency}
                                        </Text>
                                    </HStack>
                                </Box>
                            </VStack>

                            {/* Quantity Selector */}
                            <VStack space="sm" className="flex-1">
                                <Text className="text-gray-900 font-semibold text-center">Menge</Text>
                                <Box
                                    className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300"
                                    style={{ height: 80 }}
                                >
                                    <HStack className="items-center justify-center h-full" space="md">
                                        <Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))}>
                                            <Box
                                                className="rounded-xl items-center justify-center"
                                                style={{
                                                    width: 40,
                                                    height: 40,
                                                    backgroundColor: '#f3f4f6'
                                                }}
                                            >
                                                <Minus color="#6b7280" size={20} />
                                            </Box>
                                        </Pressable>

                                        <Box
                                            className="rounded-xl items-center justify-center"
                                            style={{
                                                width: 50,
                                                height: 40,
                                                backgroundColor: '#f59e0b'
                                            }}
                                        >
                                            <Text className="text-white text-xl font-bold">{quantity}</Text>
                                        </Box>

                                        <Pressable onPress={() => setQuantity(quantity + 1)}>
                                            <Box
                                                className="rounded-xl items-center justify-center"
                                                style={{
                                                    width: 40,
                                                    height: 40,
                                                    backgroundColor: '#f3f4f6'
                                                }}
                                            >
                                                <Plus color="#6b7280" size={20} />
                                            </Box>
                                        </Pressable>
                                    </HStack>
                                </Box>
                            </VStack>
                        </HStack>

                        {/* Total Cost Display */}
                        <Box
                            className="bg-gray-200 rounded-xl p-6 shadow-sm border border-gray-300"
                        >
                            <VStack space="md">
                                <Text className="text-gray-500 text-center font-semibold">Geschätzte Gesamtkosten</Text>

                                {/* Main Converted Amount */}
                                <HStack className="items-end justify-center">
                                    <Text
                                        className="font-bold text-4xl"
                                        numberOfLines={1}
                                        adjustsFontSizeToFit={true}
                                        minimumFontScale={0.5}
                                        style={{
                                            color: '#f59e0b'
                                        }}
                                    >
                                        {totalConverted.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
                                    </Text>
                                    <Text
                                        className="font-bold mb-2 ml-2 text-2xl"
                                        style={{
                                            color: '#f59e0b'
                                        }}
                                    >
                                        {toCurrency}
                                    </Text>
                                </HStack>

                                {/* Original Amount & Fair Price Badge */}
                                <HStack className="items-center justify-between">
                                    <VStack>
                                        <Text className="text-gray-500 text-xs">ORIGINAL</Text>
                                        <Text className="text-gray-900 text-lg font-semibold">
                                            {totalInOriginal.toFixed(2)} {fromCurrency}
                                        </Text>
                                    </VStack>

                                    <Box
                                        className="px-3 py-2 rounded-lg"
                                        style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                                    >
                                        <HStack className="items-center" space="xs">
                                            <BadgeCheck color="#10b981" size={16} />
                                            <Text className="text-green-600 text-sm font-bold">
                                                Fairer Preis
                                            </Text>
                                        </HStack>
                                    </Box>
                                </HStack>
                            </VStack>
                        </Box>

                        {/* Warning Alert */}
                        <Box
                            className="bg-gray-200 rounded-xl p-4 shadow-sm border border-orange-300"
                            style={{
                                backgroundColor: 'rgba(251, 146, 60, 0.12)',
                            }}
                        >
                            <HStack space="sm">
                                <AlertTriangle color="#f59e0b" size={20} style={{ marginTop: 2 }} />
                                <VStack className="flex-1">
                                    <Text className="text-orange-600 font-bold text-sm">
                                        Touristenfalle Warnung:
                                    </Text>
                                    <Text className="text-gray-600 text-xs mt-1">
                                        Einige Verkäufer verwenden einen älteren Wechselkurs. Achten Sie
                                        darauf, dass der Preis nicht höher als 2.700 TRY ist.
                                    </Text>
                                </VStack>
                            </HStack>
                        </Box>

                        {/* Recalculate Button */}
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
                            onPress={() => {
                                console.log("Recalculating...");
                                refreshRate();
                            }}
                        >
                            <ButtonText className="text-white font-bold text-lg">
                                Neuberechnen
                            </ButtonText>
                        </Button>

                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}