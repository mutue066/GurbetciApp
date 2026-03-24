import React, { useState } from "react";
import { Pressable } from "react-native";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import {
    Actionsheet,
    ActionsheetContent,
    ActionsheetItem,
    ActionsheetItemText,
    ActionsheetDragIndicator,
    ActionsheetDragIndicatorWrapper,
    ActionsheetBackdrop,
} from "@/components/ui/actionsheet";
import { ArrowLeftRight, ChevronDown, TrendingUp, Check } from "lucide-react-native";
import { Currency } from "@/src/types/currency";
import { CURRENCIES, CURRENCY_LIST } from "@/src/config/currencies";

interface CurrencySelectorProps {
    fromCurrency: Currency;
    toCurrency: Currency;
    exchangeRate: number | null;
    isLoadingRate: boolean;
    onSwap: () => void;
    onFromCurrencyChange: (currency: Currency) => void;
    onToCurrencyChange: (currency: Currency) => void;
}

function CurrencyBadge({ currency, onPress }: { currency: Currency; onPress: () => void }) {
    const info = CURRENCIES[currency];
    return (
        <Pressable onPress={onPress}>
            <Box
                className="rounded-xl p-3"
                style={{ backgroundColor: "#f3f4f6", borderWidth: 1, borderColor: "#e5e7eb" }}
            >
                <HStack className="items-center justify-between">
                    <HStack className="items-center" space="sm">
                        <Box
                            className="rounded-full items-center justify-center"
                            style={{ width: 32, height: 32, backgroundColor: info.color }}
                        >
                            <Text className="text-white font-bold text-xs">{info.region}</Text>
                        </Box>
                        <VStack>
                            <Text className="text-gray-900 font-bold">{currency}</Text>
                            <Text className="text-gray-500 text-xs">{info.label}</Text>
                        </VStack>
                    </HStack>
                    <ChevronDown color="#9ca3af" size={20} />
                </HStack>
            </Box>
        </Pressable>
    );
}

function CurrencyPickerSheet({
    isOpen,
    selected,
    onSelect,
    onClose,
    title,
}: {
    isOpen: boolean;
    selected: Currency;
    onSelect: (currency: Currency) => void;
    onClose: () => void;
    title: string;
}) {
    return (
        <Actionsheet isOpen={isOpen} onClose={onClose}>
            <ActionsheetBackdrop />
            <ActionsheetContent>
                <ActionsheetDragIndicatorWrapper>
                    <ActionsheetDragIndicator />
                </ActionsheetDragIndicatorWrapper>

                <Text className="text-gray-900 font-bold text-lg mb-3 w-full">{title}</Text>

                {CURRENCY_LIST.map(([code, info]) => (
                    <ActionsheetItem
                        key={code}
                        onPress={() => {
                            onSelect(code);
                            onClose();
                        }}
                    >
                        <HStack className="items-center justify-between w-full">
                            <HStack className="items-center" space="md">
                                <Box
                                    className="rounded-full items-center justify-center"
                                    style={{ width: 40, height: 40, backgroundColor: info.color }}
                                >
                                    <Text className="text-white font-bold text-sm">
                                        {info.region}
                                    </Text>
                                </Box>
                                <VStack>
                                    <Text className="text-gray-900 font-semibold">{code}</Text>
                                    <Text className="text-gray-500 text-xs">{info.label}</Text>
                                </VStack>
                            </HStack>
                            {selected === code && <Check color="#f59e0b" size={20} />}
                        </HStack>
                    </ActionsheetItem>
                ))}
            </ActionsheetContent>
        </Actionsheet>
    );
}

export function CurrencySelector({
    fromCurrency,
    toCurrency,
    exchangeRate,
    isLoadingRate,
    onSwap,
    onFromCurrencyChange,
    onToCurrencyChange,
}: CurrencySelectorProps) {
    const [fromSheetOpen, setFromSheetOpen] = useState(false);
    const [toSheetOpen, setToSheetOpen] = useState(false);

    return (
        <>
            <Box className="bg-gray-200 rounded-xl p-4 shadow-sm border border-gray-300">
                <HStack className="items-center justify-between">
                    <VStack space="xs" style={{ flex: 1 }}>
                        <Text className="text-gray-500 text-xs font-semibold">Von</Text>
                        <CurrencyBadge
                            currency={fromCurrency}
                            onPress={() => setFromSheetOpen(true)}
                        />
                    </VStack>

                    <Pressable onPress={onSwap}>
                        <Box
                            className="rounded-full items-center justify-center mx-3"
                            style={{ width: 40, height: 40, backgroundColor: "#f59e0b" }}
                        >
                            <ArrowLeftRight color="#ffffff" size={20} />
                        </Box>
                    </Pressable>

                    <VStack space="xs" style={{ flex: 1 }}>
                        <Text className="text-gray-500 text-xs font-semibold">Zu</Text>
                        <CurrencyBadge
                            currency={toCurrency}
                            onPress={() => setToSheetOpen(true)}
                        />
                    </VStack>
                </HStack>

                <HStack className="items-center justify-center mt-4" space="sm">
                    <TrendingUp color={isLoadingRate ? "#9ca3af" : "#10b981"} size={16} />
                    <Text className="text-gray-900 font-semibold">
                        {isLoadingRate
                            ? "Wird geladen..."
                            : exchangeRate !== null
                            ? `1 ${fromCurrency} = ${exchangeRate.toFixed(4)} ${toCurrency}`
                            : "Rate nicht verfügbar"}
                    </Text>
                    <Box
                        className="px-2 py-1 rounded-md"
                        style={{
                            backgroundColor: isLoadingRate
                                ? "rgba(156, 163, 175, 0.1)"
                                : "rgba(16, 185, 129, 0.1)",
                        }}
                    >
                        <Text
                            className={`text-xs font-bold ${
                                isLoadingRate ? "text-gray-500" : "text-green-600"
                            }`}
                        >
                            {isLoadingRate ? "..." : "Live Rate"}
                        </Text>
                    </Box>
                </HStack>
            </Box>

            <CurrencyPickerSheet
                isOpen={fromSheetOpen}
                selected={fromCurrency}
                onSelect={onFromCurrencyChange}
                onClose={() => setFromSheetOpen(false)}
                title="Von — Währung wählen"
            />
            <CurrencyPickerSheet
                isOpen={toSheetOpen}
                selected={toCurrency}
                onSelect={onToCurrencyChange}
                onClose={() => setToSheetOpen(false)}
                title="Zu — Währung wählen"
            />
        </>
    );
}
