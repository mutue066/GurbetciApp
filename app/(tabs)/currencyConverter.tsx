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
        <Box className="flex-1" style={{ backgroundColor: '#2B1F1A' }}>
            <SafeAreaView style={{ flex: 1 }}>
                {/* Header */}
                <HStack className="items-center justify-between px-4 py-3">
                    <Pressable onPress={() => router.back()}>
                        <Box className="p-2">
                            <ChevronLeft color="#FFFFFF" size={28} />
                        </Box>
                    </Pressable>

                    <Heading size="lg" className="text-white">
                        Währungsumrechner
                    </Heading>

                    <Pressable onPress={refreshRate}>
                        <Box className="p-2">
                            <RefreshCw color="#FF9500" size={24} />
                        </Box>
                    </Pressable>
                </HStack>

                <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
                    <VStack space="lg" className="px-4 pt-4">

                        {/* Currency Selection Card */}
                        <Box
                            className="rounded-3xl p-4"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                borderWidth: 1,
                                borderColor: 'rgba(255, 255, 255, 0.1)'
                            }}
                        >
                            <HStack className="items-center justify-between">
                                {/* Von (From) */}
                                <VStack space="xs" style={{ flex: 1 }}>
                                    <Text className="text-gray-400 text-xs">Von</Text>
                                    <Pressable>
                                        <Box
                                            className="rounded-2xl p-3"
                                            style={{
                                                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                                                borderWidth: 1,
                                                borderColor: 'rgba(255, 255, 255, 0.1)'
                                            }}
                                        >
                                            <HStack className="items-center justify-between">
                                                <HStack className="items-center" space="sm">
                                                    {/* EU Flag Icon */}
                                                    <Box
                                                        className="rounded-full items-center justify-center"
                                                        style={{
                                                            width: 32,
                                                            height: 32,
                                                            backgroundColor: fromCurrency === "EUR" ? '#457FCA' : '#8B1538'
                                                        }}
                                                    >
                                                        <Text className="text-white font-bold text-xs">
                                                            {fromCurrency === "EUR" ? "EU" : "TR"}
                                                        </Text>
                                                    </Box>
                                                    <VStack>
                                                        <Text className="text-white font-bold">{fromCurrency}</Text>
                                                        <Text className="text-gray-400 text-xs">
                                                            {fromCurrency === "EUR" ? "Euro" : "Lira"}
                                                        </Text>
                                                    </VStack>
                                                </HStack>
                                                <ChevronDown color="#999" size={20} />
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
                                            backgroundColor: '#FF9500'
                                        }}
                                    >
                                        <ArrowLeftRight color="#2B1F1A" size={20} />
                                    </Box>
                                </Pressable>

                                {/* Zu (To) */}
                                <VStack space="xs" style={{ flex: 1 }}>
                                    <Text className="text-gray-400 text-xs">Zu</Text>
                                    <Pressable>
                                        <Box
                                            className="rounded-2xl p-3"
                                            style={{
                                                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                                                borderWidth: 1,
                                                borderColor: 'rgba(255, 255, 255, 0.1)'
                                            }}
                                        >
                                            <HStack className="items-center justify-between">
                                                <HStack className="items-center" space="sm">
                                                    {/* TR Flag Icon */}
                                                    <Box
                                                        className="rounded-full items-center justify-center"
                                                        style={{
                                                            width: 32,
                                                            height: 32,
                                                            backgroundColor: toCurrency === "TRY" ? '#8B1538' : '#457FCA'
                                                        }}
                                                    >
                                                        <Text className="text-white font-bold text-xs">
                                                            {toCurrency === "TRY" ? "TR" : "EU"}
                                                        </Text>
                                                    </Box>
                                                    <VStack>
                                                        <Text className="text-white font-bold">{toCurrency}</Text>
                                                        <Text className="text-gray-400 text-xs">
                                                            {toCurrency === "TRY" ? "Lira" : "Euro"}
                                                        </Text>
                                                    </VStack>
                                                </HStack>
                                                <ChevronDown color="#999" size={20} />
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                </VStack>
                            </HStack>

                            {/* Live Rate Display */}
                            <HStack className="items-center justify-center mt-4" space="sm">
                                <TrendingUp color="#34C759" size={16} />
                                <Text className="text-white font-semibold">
                                    1 EUR = {exchangeRate.toFixed(2)} TRY
                                </Text>
                                <Box
                                    className="px-2 py-1 rounded-md"
                                    style={{ backgroundColor: 'rgba(52, 199, 89, 0.2)' }}
                                >
                                    <Text className="text-green-400 text-xs font-bold">Live Rate</Text>
                                </Box>
                            </HStack>
                        </Box>

                        {/* Price per Item & Quantity - Side by Side */}
                        <HStack space="md" className="items-start">
                            {/* Price per Item */}
                            <VStack space="sm" className="flex-1">
                                <Text className="text-white font-semibold text-center">Preis pro Artikel</Text>
                                <Box
                                    className="rounded-2xl p-4"
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                        borderWidth: 1,
                                        borderColor: 'rgba(255, 255, 255, 0.1)',
                                        height: 80
                                    }}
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
                                                className="text-white text-3xl font-bold"
                                                placeholderTextColor="#666"
                                            />
                                        </Input>
                                        <Text className="text-white text-2xl font-bold ml-2">
                                            {fromCurrency}
                                        </Text>
                                    </HStack>
                                </Box>
                            </VStack>

                            {/* Quantity Selector */}
                            <VStack space="sm" className="flex-1">
                                <Text className="text-white font-semibold text-center">Menge</Text>
                                <Box
                                    className="rounded-2xl p-4"
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                        borderWidth: 1,
                                        borderColor: 'rgba(255, 255, 255, 0.1)',
                                        height: 80
                                    }}
                                >
                                    <HStack className="items-center justify-center h-full" space="md">
                                        <Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))}>
                                            <Box
                                                className="rounded-xl items-center justify-center"
                                                style={{
                                                    width: 48,
                                                    height: 48,
                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                                                }}
                                            >
                                                <Minus color="#FFFFFF" size={24} />
                                            </Box>
                                        </Pressable>

                                        <Box
                                            className="rounded-xl items-center justify-center"
                                            style={{
                                                width: 60,
                                                height: 48,
                                                backgroundColor: 'rgba(255, 149, 0, 0.2)',
                                                borderWidth: 2,
                                                borderColor: '#FF9500'
                                            }}
                                        >
                                            <Text className="text-white text-2xl font-bold">{quantity}</Text>
                                        </Box>

                                        <Pressable onPress={() => setQuantity(quantity + 1)}>
                                            <Box
                                                className="rounded-xl items-center justify-center"
                                                style={{
                                                    width: 48,
                                                    height: 48,
                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                                                }}
                                            >
                                                <Plus color="#FFFFFF" size={24} />
                                            </Box>
                                        </Pressable>
                                    </HStack>
                                </Box>
                            </VStack>
                        </HStack>

                        {/* Total Cost Display */}
                        <Box
                            className="rounded-3xl p-6"
                            style={{
                                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                                borderWidth: 2,
                                borderColor: 'rgba(255, 149, 0, 0.3)'
                            }}
                        >
                            <VStack space="md">
                                <Text className="text-gray-400 text-center">Geschätzte Gesamtkosten</Text>

                                {/* Main Converted Amount */}
                                <HStack className="items-end justify-center">
                                    <Text
                                        className="font-bold"
                                        style={{
                                            fontSize: 48,
                                            color: '#FF9500'
                                        }}
                                    >
                                        {totalConverted.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
                                    </Text>
                                    <Text
                                        className="font-bold mb-2 ml-2"
                                        style={{
                                            fontSize: 24,
                                            color: '#FF9500'
                                        }}
                                    >
                                        {toCurrency}
                                    </Text>
                                </HStack>

                                {/* Original Amount & Fair Price Badge */}
                                <HStack className="items-center justify-between">
                                    <VStack>
                                        <Text className="text-gray-500 text-xs">ORIGINAL</Text>
                                        <Text className="text-white text-lg font-semibold">
                                            {totalInOriginal.toFixed(2)} {fromCurrency}
                                        </Text>
                                    </VStack>

                                    <Box
                                        className="px-3 py-2 rounded-lg"
                                        style={{ backgroundColor: 'rgba(52, 199, 89, 0.2)' }}
                                    >
                                        <HStack className="items-center" space="xs">
                                            <BadgeCheck color="#34C759" size={16} />
                                            <Text className="text-green-400 text-sm font-bold">
                                                Fairer Preis
                                            </Text>
                                        </HStack>
                                    </Box>
                                </HStack>
                            </VStack>
                        </Box>

                        {/* Warning Alert */}
                        <Box
                            className="rounded-2xl p-4"
                            style={{
                                backgroundColor: 'rgba(255, 149, 0, 0.1)',
                                borderWidth: 1,
                                borderColor: 'rgba(255, 149, 0, 0.3)'
                            }}
                        >
                            <HStack space="sm">
                                <AlertTriangle color="#FF9500" size={20} style={{ marginTop: 2 }} />
                                <VStack className="flex-1">
                                    <Text className="text-orange-300 font-bold text-sm">
                                        Touristenfalle Warnung:
                                    </Text>
                                    <Text className="text-orange-200 text-xs mt-1">
                                        Einige Verkäufer verwenden einen älteren Wechselkurs. Achten Sie
                                        darauf, dass der Preis nicht höher als 2.700 TRY ist.
                                    </Text>
                                </VStack>
                            </HStack>
                        </Box>

                        {/* Recalculate Button */}
                        <Button
                            size="xl"
                            className="rounded-2xl"
                            style={{
                                backgroundColor: '#FF9500',
                                height: 56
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