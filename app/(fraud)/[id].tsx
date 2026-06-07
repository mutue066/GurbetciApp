import React from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable } from "react-native";
import { ChevronLeft } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

/**
 * Platzhalter für die Report-Detail-Ansicht
 * Wird in Sprint 4 implementiert
 */
export default function FraudReportDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
                <Box className="bg-gray-900 px-4 py-4">
                    <Box className="flex-row items-center justify-between">
                        <Pressable
                            onPress={() => {
                                if (router.canGoBack()) {
                                    router.back();
                                } else {
                                    router.replace("/(tabs)/fraudReport");
                                }
                            }}
                        >
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">
                            Meldung Details
                        </Heading>
                        <Box style={{ width: 28 }} />
                    </Box>
                </Box>

                <Box className="flex-1 items-center justify-center px-8">
                    <Text style={{ fontSize: 48 }}>📋</Text>
                    <Heading size="lg" className="text-gray-900 mt-4 text-center">
                        Detail-Ansicht
                    </Heading>
                    <Text className="text-gray-500 text-center mt-2">
                        Report ID: {id}
                    </Text>
                    <Text className="text-gray-400 text-center mt-1 text-sm">
                        Wird in Sprint 4 implementiert
                    </Text>
                </Box>
            </SafeAreaView>
        </Box>
    );
}
