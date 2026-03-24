import React from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { BadgeCheck } from "lucide-react-native";
import { Currency } from "@/src/types/currency";

interface TotalCostDisplayProps {
    totalConverted: number;
    totalInOriginal: number;
    fromCurrency: Currency;
    toCurrency: Currency;
}

export function TotalCostDisplay({
    totalConverted,
    totalInOriginal,
    fromCurrency,
    toCurrency,
}: TotalCostDisplayProps) {
    return (
        <Box className="bg-gray-200 rounded-xl p-6 shadow-sm border border-gray-300">
            <VStack space="md">
                <Text className="text-gray-500 text-center font-semibold">
                    Geschätzte Gesamtkosten
                </Text>

                <HStack className="items-end justify-center">
                    <Text
                        className="font-bold text-4xl"
                        numberOfLines={1}
                        adjustsFontSizeToFit={true}
                        minimumFontScale={0.5}
                        style={{ color: "#f59e0b" }}
                    >
                        {totalConverted.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
                    </Text>
                    <Text
                        className="font-bold mb-2 ml-2 text-2xl"
                        style={{ color: "#f59e0b" }}
                    >
                        {toCurrency}
                    </Text>
                </HStack>
            </VStack>
        </Box>
    );
}
