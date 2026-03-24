import React from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { AlertTriangle } from "lucide-react-native";

export function TouristWarning() {
    return (
        <Box
            className="rounded-xl p-4 shadow-sm border border-orange-300"
            style={{ backgroundColor: "rgba(251, 146, 60, 0.12)" }}
        >
            <HStack space="sm">
                <AlertTriangle color="#f59e0b" size={20} style={{ marginTop: 2 }} />
                <VStack className="flex-1">
                    <Text className="text-orange-600 font-bold text-sm">
                        Touristenfalle Warnung:
                    </Text>
                    <Text className="text-gray-600 text-xs mt-1">
                        Einige Verkäufer verwenden einen älteren Wechselkurs. Achten Sie darauf,
                        dass der Preis nicht höher als 2.700 TRY ist.
                    </Text>
                </VStack>
            </HStack>
        </Box>
    );
}
