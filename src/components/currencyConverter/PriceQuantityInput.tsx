import React from "react";
import { Pressable } from "react-native";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Input, InputField } from "@/components/ui/input";
import { Plus, Minus } from "lucide-react-native";
import { Currency } from "@/src/types/currency";

interface PriceQuantityInputProps {
    pricePerItem: string;
    onPriceChange: (value: string) => void;
    quantity: number;
    onIncrement: () => void;
    onDecrement: () => void;
    fromCurrency: Currency;
}

export function PriceQuantityInput({
    pricePerItem,
    onPriceChange,
    quantity,
    onIncrement,
    onDecrement,
    fromCurrency,
}: PriceQuantityInputProps) {
    return (
        <HStack space="md" className="items-start">
            {/* Preis pro Artikel */}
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
                            style={{ backgroundColor: "transparent" }}
                        >
                            <InputField
                                value={pricePerItem}
                                onChangeText={onPriceChange}
                                keyboardType="decimal-pad"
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

            {/* Menge */}
            <VStack space="sm" className="flex-1">
                <Text className="text-gray-900 font-semibold text-center">Menge</Text>
                <Box
                    className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300"
                    style={{ height: 80 }}
                >
                    <HStack className="items-center justify-center h-full" space="md">
                        <Pressable onPress={onDecrement}>
                            <Box
                                className="rounded-xl items-center justify-center"
                                style={{ width: 40, height: 40, backgroundColor: "#f3f4f6" }}
                            >
                                <Minus color="#6b7280" size={20} />
                            </Box>
                        </Pressable>

                        <Box
                            className="rounded-xl items-center justify-center"
                            style={{ width: 50, height: 40, backgroundColor: "#f59e0b" }}
                        >
                            <Text className="text-white text-xl font-bold">{quantity}</Text>
                        </Box>

                        <Pressable onPress={onIncrement}>
                            <Box
                                className="rounded-xl items-center justify-center"
                                style={{ width: 40, height: 40, backgroundColor: "#f3f4f6" }}
                            >
                                <Plus color="#6b7280" size={20} />
                            </Box>
                        </Pressable>
                    </HStack>
                </Box>
            </VStack>
        </HStack>
    );
}
