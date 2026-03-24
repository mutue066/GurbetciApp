import React from "react";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Pressable } from "react-native";
import { ChevronLeft, RefreshCw } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useCurrencyConverter } from "@/src/hooks/useCurrencyConverter";
import { CurrencySelector } from "@/src/components/currencyConverter/CurrencySelector";
import { PriceQuantityInput } from "@/src/components/currencyConverter/PriceQuantityInput";
import { TotalCostDisplay } from "@/src/components/currencyConverter/TotalCostDisplay";
import { TouristWarning } from "@/src/components/currencyConverter/TouristWarning";

export default function CurrencyConverterScreen() {
    const router = useRouter();
    const {
        fromCurrency,
        toCurrency,
        exchangeRate,
        isLoadingRate,
        pricePerItem,
        setPricePerItem,
        quantity,
        incrementQuantity,
        decrementQuantity,
        totalInOriginal,
        totalConverted,
        swapCurrencies,
        selectFromCurrency,
        selectToCurrency,
        refreshRate,
    } = useCurrencyConverter();

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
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
                        <CurrencySelector
                            fromCurrency={fromCurrency}
                            toCurrency={toCurrency}
                            exchangeRate={exchangeRate}
                            isLoadingRate={isLoadingRate}
                            onSwap={swapCurrencies}
                            onFromCurrencyChange={selectFromCurrency}
                            onToCurrencyChange={selectToCurrency}
                        />

                        <PriceQuantityInput
                            pricePerItem={pricePerItem}
                            onPriceChange={setPricePerItem}
                            quantity={quantity}
                            onIncrement={incrementQuantity}
                            onDecrement={decrementQuantity}
                            fromCurrency={fromCurrency}
                        />

                        <TotalCostDisplay
                            totalConverted={totalConverted}
                            totalInOriginal={totalInOriginal}
                            fromCurrency={fromCurrency}
                            toCurrency={toCurrency}
                        />

                        <TouristWarning />
                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
