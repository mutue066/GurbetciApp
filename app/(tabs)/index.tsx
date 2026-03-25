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

                        {/* Featured: Währungsrechner - Volle Breite */}
                        <Pressable onPress={() => router.push('/(tabs)/currencyConverter')}>
                            <Box className="bg-blue-600 rounded-2xl shadow-md p-6">
                                <HStack className="items-center" style={{ gap: 20 }}>
                                    <BadgeEuro color="#ffffff" size={56} />
                                    <VStack style={{ flex: 1 }} space="xs">
                                        <HStack className="items-center" style={{ gap: 8 }}>
                                            <Heading size="xl" className="text-white">Währung</Heading>
                                            <Box className="bg-blue-500 px-2 py-1 rounded-md">
                                                <Text className="text-white font-bold" size="xs">LIVE</Text>
                                            </Box>
                                        </HStack>
                                        <Text className="text-blue-100" size="lg">
                                            {tryRate !== null
                                                ? `₺ ${tryRate.toFixed(2).replace('.', ',')} / ${homeCurrency}`
                                                : `... / ${homeCurrency}`}
                                        </Text>
                                        <Text className="text-blue-200 text-base">Wechselkurs & Umrechner</Text>
                                    </VStack>
                                </HStack>
                            </Box>
                        </Pressable>

                        {/* 2x2 Feature Grid */}
                        <Box style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>

                            {/* Scam Radar */}
                            <Pressable
                                style={{ width: '47%' }}
                                onPress={() => router.push('/(tabs)/fraudReport')}
                            >
                                <Box className="bg-red-600 rounded-2xl shadow-md p-5 items-center justify-center" style={{ aspectRatio: 1 }}>
                                    <VStack space="sm" className="items-center">
                                        <ShieldAlert color="#ffffff" size={48} />
                                        <Heading size="lg" className="text-white text-center">Scam Radar</Heading>
                                        <Text className="text-red-100 text-center text-base" >Touristenfallen melden</Text>
                                    </VStack>
                                </Box>
                            </Pressable>

                            {/* Markt Preise */}
                            <Pressable
                                style={{ width: '47%' }}
                                onPress={() => router.push('/(market)/comparePrice')}
                            >
                                <Box className="bg-orange-600 rounded-2xl shadow-md p-5 items-center justify-center" style={{ aspectRatio: 1 }}>
                                    <VStack space="sm" className="items-center">
                                        <BadgeEuro color="#ffffff" size={48} />
                                        <Heading size="lg" className="text-white text-center">Markt Preise</Heading>
                                        <Text className="text-orange-100 text-center text-base">Was kostet Baklava?</Text>
                                    </VStack>
                                </Box>
                            </Pressable>

                            {/* Rechts-Radar */}
                            <Pressable
                                style={{ width: '47%' }}
                                onPress={() => router.push('/(legal)/legal')}
                            >
                                <Box className="bg-purple-600 rounded-2xl shadow-md p-5 items-center justify-center" style={{ aspectRatio: 1 }}>
                                    <VStack space="sm" className="items-center">
                                        <Newspaper color="#ffffff" size={48} />
                                        <Heading size="lg" className="text-white text-center">Rechts-Radar</Heading>
                                        <Text className="text-purple-100 text-center text-base">Gesetze & Betrugsschutz</Text>
                                    </VStack>
                                </Box>
                            </Pressable>

                            {/* Taxi */}
                            <Pressable
                                style={{ width: '47%' }}
                                onPress={() => router.push('/(taxi)/taxiSearch')}
                            >
                                <Box className="bg-green-600 rounded-2xl shadow-md p-5 items-center justify-center" style={{ aspectRatio: 1 }}>
                                    <VStack space="sm" className="items-center">
                                        <Car color="#ffffff" size={48} />
                                        <Heading size="lg" className="text-white text-center">Taxi</Heading>
                                        <Text className="text-green-100 text-center text-base">Kennzeichen prüfen</Text>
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