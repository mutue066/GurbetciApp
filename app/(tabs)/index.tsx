import React, { useEffect, useState } from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, ScrollView } from "react-native";
import { ShieldAlert, BadgeEuro, Newspaper, Car } from "lucide-react-native";
import { useRouter } from "expo-router";
import { getOnboardingStatus, getHomeCurrency } from "@/src/hooks/useOnboarding";

export default function HomeScreen() {
    const router = useRouter();
    const [checked, setChecked] = useState(false);
    const [homeCurrency, setHomeCurrency] = useState('EUR');
    const [tryRate, setTryRate] = useState<number | null>(null);

    useEffect(() => {
        getOnboardingStatus().then(async (done) => {
            if (!done) {
                router.replace('/(onboarding)');
                return;
            }
            setChecked(true);
            const currency = await getHomeCurrency();
            setHomeCurrency(currency);
            try {
                const apiKey = process.env.EXPO_PUBLIC_EXCHANGE_RATE_KEY;
                const res = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${currency}`);
                const data = await res.json();
                if (data.result === 'success') {
                    setTryRate(data.conversion_rates['TRY']);
                }
            } catch {
                // Rate bleibt null, Fallback-Text wird angezeigt
            }
        });
    }, []);

    if (!checked) return null;

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
                    <VStack space="xl" className="p-4">

                        {/* Header */}
                        <VStack space="xs">
                            <Text size="sm" className="uppercase text-gray-500 font-bold tracking-wider">Gurbetci App</Text>
                            <Heading size="3xl" className="text-gray-900">Hosgeldin!</Heading>
                        </VStack>

                        {/* Feature Grid - Flexbox mit Wrap */}
                        <Box style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>

                            {/* Währungsrechner */}
                            <Pressable
                                style={{ width: '47%', minWidth: 150 }}
                                onPress={() => router.push('/(tabs)/currencyConverter')}
                            >
                                <Box className="bg-blue-600 rounded-2xl shadow-md p-5" style={{ height: 180 }}>
                                    <VStack space="md" className="h-full justify-between">
                                        <HStack className="items-center justify-between">
                                            <BadgeEuro color="#ffffff" size={32} />
                                            <Box className="bg-blue-500 px-2 py-1 rounded-md">
                                                <Text className="text-white text-xs font-bold">LIVE</Text>
                                            </Box>
                                        </HStack>
                                        <VStack>
                                            <Heading size="md" className="text-white">Währung</Heading>
                                            <Text className="text-blue-100 text-xs">
                                                {tryRate !== null
                                                    ? `₺ ${tryRate.toFixed(2).replace('.', ',')} / ${homeCurrency}`
                                                    : `... / ${homeCurrency}`}
                                            </Text>
                                        </VStack>
                                    </VStack>
                                </Box>
                            </Pressable>

                            {/* Scam Radar */}
                            <Pressable
                                style={{ width: '47%', minWidth: 150 }}
                                onPress={() => router.push('/(tabs)/fraudReport')}
                            >
                                <Box className="bg-red-600 rounded-2xl shadow-md p-5" style={{ height: 180 }}>
                                    <VStack space="md" className="h-full justify-between">
                                        <Box className="bg-red-500 self-start p-3 rounded-xl">
                                            <ShieldAlert color="#ffffff" size={24} />
                                        </Box>
                                        <VStack>
                                            <Heading size="md" className="text-white">Scam Radar</Heading>
                                            <Text className="text-red-100 text-xs">Touristenfallen melden</Text>
                                        </VStack>
                                    </VStack>
                                </Box>
                            </Pressable>

                            {/* Markt Preise */}
                            <Pressable
                                style={{ width: '47%', minWidth: 150 }}
                                onPress={() => router.push('/(market)/comparePrice')}
                            >
                                <Box className="bg-orange-600 rounded-2xl shadow-md p-5" style={{ height: 180 }}>
                                    <VStack space="md" className="h-full justify-between">
                                        <Box className="bg-orange-500 self-start p-3 rounded-xl">
                                            <BadgeEuro color="#ffffff" size={24} />
                                        </Box>
                                        <VStack>
                                            <Heading size="md" className="text-white">Markt Preise</Heading>
                                            <Text className="text-orange-100 text-xs">Was kostet Baklava?</Text>
                                        </VStack>
                                    </VStack>
                                </Box>
                            </Pressable>

                            {/* Rechts-Radar */}
                            <Pressable
                                style={{ width: '47%', minWidth: 150 }}
                                onPress={() => router.push('/(legal)/legal')}
                            >
                                <Box className="bg-purple-600 rounded-2xl shadow-md p-5" style={{ height: 180 }}>
                                    <VStack space="md" className="h-full justify-between">
                                        <Box className="bg-purple-500 self-start p-3 rounded-xl">
                                            <Newspaper color="#ffffff" size={24} />
                                        </Box>
                                        <VStack>
                                            <Heading size="md" className="text-white">Rechts-Radar</Heading>
                                            <Text className="text-purple-100 text-xs">Gesetze & Betrugsschutz</Text>
                                        </VStack>
                                    </VStack>
                                </Box>
                            </Pressable>

                            <Pressable
                                style={{ width: '47%', minWidth: 150 }}
                                onPress={() => router.push('/(taxi)/taxiSearch')}
                            >
                                <Box className="bg-green-600 rounded-2xl shadow-md p-5" style={{ height: 180 }}>
                                    <VStack space="md" className="h-full justify-between">
                                        <Box className="bg-green-500 self-start p-3 rounded-xl">
                                            <Car color="#ffffff" size={24} />
                                        </Box>
                                        <VStack>
                                            <Heading size="md" className="text-white">Taxi</Heading>
                                            <Text className="text-green-100 text-xs">Kennzeichen prüfen</Text>
                                        </VStack>
                                    </VStack>
                                </Box>
                            </Pressable>

                        </Box>

                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}