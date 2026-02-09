import React, { useState } from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField } from "@/components/ui/input";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Pressable } from "react-native";
import {
    Search,
    MapPin,
    AlertTriangle,
    Plus,
    CreditCard,
    Users,
    ChevronRight
} from "lucide-react-native";
import { useRouter } from "expo-router";
import {
    FraudCategory,
    FraudCategoryLabels,
    FraudCategoryIcons,
    FraudCategoryColors,
    RiskLevel,
    RiskLevelColors
} from "@/src/enums";

// Mock Data für Istanbul
interface FraudReport {
    id: string;
    title: string;
    category: FraudCategory;
    location: string;
    coordinates: {
        latitude: number;
        longitude: number;
    };
    riskLevel: RiskLevel;
    reports: number;
    description: string;
    timestamp: string;
}

const mockReports: FraudReport[] = [
    {
        id: "1",
        title: "Bracelet Scam",
        category: FraudCategory.SCAMS,
        location: "Sultanahmet",
        coordinates: { latitude: 41.0082, longitude: 28.9784 },
        riskLevel: RiskLevel.MODERATE,
        reports: 24,
        description: "Two individuals approaching tourists near the World Clock attempting to force bracelets on...",
        timestamp: "10m ago"
    },
    {
        id: "2",
        title: "Pickpocketing",
        category: FraudCategory.THEFT,
        location: "Taksim Square",
        coordinates: { latitude: 41.0055, longitude: 28.9769 },
        riskLevel: RiskLevel.HIGH,
        reports: 47,
        description: "High frequency of pickpocketing incidents in crowded tourist areas",
        timestamp: "25m ago"
    },
    {
        id: "3",
        title: "Overpriced Taxis",
        category: FraudCategory.TRICKS,
        location: "Grand Bazaar",
        coordinates: { latitude: 41.0369, longitude: 28.9850 },
        riskLevel: RiskLevel.MODERATE,
        reports: 18,
        description: "Taxi drivers using rigged meters or refusing to use meters",
        timestamp: "1h ago"
    },
    {
        id: "4",
        title: "Fake Tours",
        category: FraudCategory.SCAMS,
        location: "Galata Tower",
        coordinates: { latitude: 41.0108, longitude: 28.9680 },
        riskLevel: RiskLevel.HIGH,
        reports: 32,
        description: "Unlicensed tour guides offering fake historical tours",
        timestamp: "2h ago"
    },
    {
        id: "5",
        title: "ATM Skimming",
        category: FraudCategory.THEFT,
        location: "İstiklal Avenue",
        coordinates: { latitude: 41.0256, longitude: 28.9741 },
        riskLevel: RiskLevel.HIGH,
        reports: 15,
        description: "ATM card skimming devices found on several machines",
        timestamp: "3h ago"
    }
];

export default function FraudReportLayout() {
    const router = useRouter();

    const [selectedCategory, setSelectedCategory] = useState<FraudCategory>(FraudCategory.ALL);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedReport, setSelectedReport] = useState<FraudReport | null>(mockReports[0]);

    // Filter reports based on category
    const filteredReports = mockReports.filter(report =>
        selectedCategory === FraudCategory.ALL ? true : report.category === selectedCategory
    );

    // Get risk color
    const getRiskColor = (risk: RiskLevel) => {
        return RiskLevelColors[risk];
    };

    // Get marker color
    const getMarkerColor = (category: FraudCategory) => {
        return FraudCategoryColors[category];
    };

    return (
        <Box className="flex-1" style={{ backgroundColor: '#2B1F1A' }}>
            <SafeAreaView style={{ flex: 1 }}>
                {/* Search Bar */}
                <Box className="px-4 py-3">
                    <HStack space="sm" className="items-center">
                        <Box
                            className="flex-1 rounded-2xl px-4"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                borderWidth: 1,
                                borderColor: 'rgba(255, 255, 255, 0.1)',
                                height: 48
                            }}
                        >
                            <HStack className="items-center h-full" space="sm">
                                <Search color="#999" size={20} />
                                <Input
                                    variant="outline"
                                    className="flex-1 border-0"
                                    style={{ backgroundColor: 'transparent' }}
                                >
                                    <InputField
                                        value={searchQuery}
                                        onChangeText={setSearchQuery}
                                        placeholder="Search location or scam type"
                                        placeholderTextColor="#666"
                                        className="text-white"
                                    />
                                </Input>
                            </HStack>
                        </Box>

                        <Pressable>
                            <Box
                                className="rounded-2xl items-center justify-center"
                                style={{
                                    width: 48,
                                    height: 48,
                                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                    borderWidth: 1,
                                    borderColor: 'rgba(255, 255, 255, 0.1)'
                                }}
                            >
                                <Text className="text-white">☰</Text>
                            </Box>
                        </Pressable>
                    </HStack>

                    {/* Category Filters */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        className="mt-3"
                    >
                        <HStack space="sm">
                            {Object.values(FraudCategory).map((category) => (
                                <Pressable
                                    key={category}
                                    onPress={() => setSelectedCategory(category)}
                                >
                                    <Box
                                        className="px-4 py-2 rounded-xl"
                                        style={{
                                            backgroundColor: selectedCategory === category
                                                ? '#FF9500'
                                                : 'rgba(255, 255, 255, 0.08)',
                                            borderWidth: 1,
                                            borderColor: selectedCategory === category
                                                ? '#FF9500'
                                                : 'rgba(255, 255, 255, 0.1)'
                                        }}
                                    >
                                        <HStack space="xs" className="items-center">
                                            <Text>{FraudCategoryIcons[category]}</Text>
                                            <Text
                                                className={selectedCategory === category
                                                    ? "text-white font-bold"
                                                    : "text-gray-300"
                                                }
                                            >
                                                {FraudCategoryLabels[category].de}
                                            </Text>
                                        </HStack>
                                    </Box>
                                </Pressable>
                            ))}
                        </HStack>
                    </ScrollView>
                </Box>

                {/* Map Container */}
                <Box style={{ flex: 1, position: 'relative' }}>
                    {/* Map Background with dark overlay */}
                    <Box
                        style={{
                            width: '100%',
                            height: '100%',
                            backgroundColor: '#1a2332',
                            position: 'relative'
                        }}
                    >
                        {/* Simulated Map Grid */}
                        <Box
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                opacity: 0.3
                            }}
                        >
                            {/* Map street lines simulation */}
                            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((i) => (
                                <Box
                                    key={`h-${i}`}
                                    style={{
                                        position: 'absolute',
                                        top: `${i}%`,
                                        left: 0,
                                        right: 0,
                                        height: 1,
                                        backgroundColor: '#8ec3b9'
                                    }}
                                />
                            ))}
                            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((i) => (
                                <Box
                                    key={`v-${i}`}
                                    style={{
                                        position: 'absolute',
                                        left: `${i}%`,
                                        top: 0,
                                        bottom: 0,
                                        width: 1,
                                        backgroundColor: '#8ec3b9'
                                    }}
                                />
                            ))}
                        </Box>

                        {/* City Name Label */}
                        <Box
                            style={{
                                position: 'absolute',
                                top: '40%',
                                left: '50%',
                                marginLeft: -120,
                                marginTop: -30,
                                alignItems: 'center'
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 48,
                                    fontWeight: 'bold',
                                    color: 'rgba(255, 255, 255, 0.1)',
                                    letterSpacing: 8
                                }}
                            >
                                İSTANBUL
                            </Text>
                        </Box>

                        {/* Interactive Markers */}
                        {filteredReports.map((report, index) => {
                            // Define marker positions in pixels
                            const positions: Record<string, { top: number, left: number }> = {
                                "1": { top: 200, left: 100 },  // Sultanahmet
                                "2": { top: 100, left: 180 },  // Taksim Square  
                                "3": { top: 220, left: 80 },   // Grand Bazaar
                                "4": { top: 140, left: 130 },  // Galata Tower
                                "5": { top: 230, left: 120 }   // İstiklal Avenue
                            };

                            const position = positions[report.id];

                            return (
                                <Box
                                    key={report.id}
                                    style={{
                                        position: 'absolute',
                                        top: position.top - 20,
                                        left: position.left - 20,
                                    }}
                                >
                                    <Pressable onPress={() => setSelectedReport(report)}>
                                        <Box
                                            className="rounded-full items-center justify-center"
                                            style={{
                                                width: 40,
                                                height: 40,
                                                backgroundColor: getMarkerColor(report.category),
                                                borderWidth: 3,
                                                borderColor: selectedReport?.id === report.id ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
                                                shadowColor: '#000',
                                                shadowOffset: { width: 0, height: 2 },
                                                shadowOpacity: 0.5,
                                                shadowRadius: 4,
                                            }}
                                        >
                                            <Text style={{ fontSize: 18 }}>
                                                {FraudCategoryIcons[report.category]}
                                            </Text>
                                        </Box>
                                        {/* Pulse animation dot */}
                                        {selectedReport?.id === report.id && (
                                            <Box
                                                style={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: 20,
                                                    backgroundColor: getMarkerColor(report.category),
                                                    opacity: 0.3,
                                                }}
                                            />
                                        )}
                                    </Pressable>
                                </Box>
                            );
                        })}
                    </Box>

                    {/* Add Report Button (Floating) */}
                    <Pressable
                        style={{
                            position: 'absolute',
                            bottom: 280,
                            right: 16,
                        }}
                    >
                        <Box
                            className="rounded-full items-center justify-center"
                            style={{
                                width: 56,
                                height: 56,
                                backgroundColor: '#FF9500',
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.3,
                                shadowRadius: 8,
                            }}
                        >
                            <Plus color="#FFFFFF" size={28} />
                        </Box>
                    </Pressable>
                </Box>

                {/* Bottom Detail Card */}
                {selectedReport && (
                    <Box
                        className="absolute bottom-0 left-0 right-0 px-4 pb-4"
                        style={{
                            backgroundColor: 'transparent'
                        }}
                    >
                        <Box
                            className="rounded-3xl p-4"
                            style={{
                                backgroundColor: '#1C1410',
                                borderWidth: 1,
                                borderColor: 'rgba(255, 255, 255, 0.1)',
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: -4 },
                                shadowOpacity: 0.3,
                                shadowRadius: 12,
                            }}
                        >
                            <VStack space="md">
                                {/* Location Header */}
                                <HStack className="items-start justify-between">
                                    <VStack className="flex-1">
                                        <Heading size="lg" className="text-white">
                                            {selectedReport.location}
                                        </Heading>
                                        <HStack className="items-center mt-1" space="xs">
                                            <MapPin color="#999" size={14} />
                                            <Text className="text-gray-400 text-sm">
                                                Istanbul, Türkei
                                            </Text>
                                        </HStack>
                                    </VStack>

                                    <Box
                                        className="px-3 py-1 rounded-lg"
                                        style={{
                                            backgroundColor: getRiskColor(selectedReport.riskLevel) + '20',
                                            borderWidth: 1,
                                            borderColor: getRiskColor(selectedReport.riskLevel) + '40'
                                        }}
                                    >
                                        <HStack className="items-center" space="xs">
                                            <AlertTriangle
                                                color={getRiskColor(selectedReport.riskLevel)}
                                                size={14}
                                            />
                                            <Text
                                                className="font-bold text-xs uppercase"
                                                style={{ color: getRiskColor(selectedReport.riskLevel) }}
                                            >
                                                {selectedReport.riskLevel} risk
                                            </Text>
                                        </HStack>
                                    </Box>
                                </HStack>

                                {/* Stats */}
                                <HStack space="md">
                                    <Box
                                        className="flex-1 rounded-2xl p-3"
                                        style={{
                                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                            borderWidth: 1,
                                            borderColor: 'rgba(255, 255, 255, 0.1)'
                                        }}
                                    >
                                        <Text className="text-gray-400 text-xs">REPORTS (24H)</Text>
                                        <HStack className="items-end mt-1" space="xs">
                                            <Text className="text-white font-bold text-2xl">
                                                {selectedReport.reports}
                                            </Text>
                                            <Text className="text-red-400 text-sm mb-1">▲3</Text>
                                        </HStack>
                                    </Box>

                                    <Box
                                        className="flex-1 rounded-2xl p-3"
                                        style={{
                                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                            borderWidth: 1,
                                            borderColor: 'rgba(255, 255, 255, 0.1)'
                                        }}
                                    >
                                        <Text className="text-gray-400 text-xs">TOP SCAM</Text>
                                        <HStack className="items-center mt-1" space="xs">
                                            <CreditCard color="#FF9500" size={16} />
                                            <Text className="text-white font-bold text-sm">
                                                {selectedReport.title}
                                            </Text>
                                        </HStack>
                                    </Box>
                                </HStack>

                                {/* Latest Incident */}
                                <Box>
                                    <HStack className="items-center justify-between mb-2">
                                        <Text className="text-white font-semibold">LATEST INCIDENT</Text>
                                        <Text className="text-blue-400 text-sm">View All</Text>
                                    </HStack>

                                    <Pressable>
                                        <Box
                                            className="rounded-2xl p-3"
                                            style={{
                                                backgroundColor: 'rgba(255, 149, 0, 0.05)',
                                                borderWidth: 1,
                                                borderColor: 'rgba(255, 149, 0, 0.2)'
                                            }}
                                        >
                                            <HStack space="sm">
                                                <Box
                                                    className="rounded-full items-center justify-center"
                                                    style={{
                                                        width: 40,
                                                        height: 40,
                                                        backgroundColor: 'rgba(255, 149, 0, 0.2)'
                                                    }}
                                                >
                                                    <Users color="#FF9500" size={20} />
                                                </Box>

                                                <VStack className="flex-1">
                                                    <Text className="text-white font-bold">
                                                        {selectedReport.title}
                                                    </Text>
                                                    <Text className="text-gray-400 text-xs mt-1" numberOfLines={2}>
                                                        {selectedReport.description}
                                                    </Text>
                                                    <Text className="text-gray-500 text-xs mt-1">
                                                        {selectedReport.timestamp}
                                                    </Text>
                                                </VStack>

                                                <ChevronRight color="#666" size={20} />
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                </Box>
                            </VStack>
                        </Box>
                    </Box>
                )}
            </SafeAreaView>
        </Box>
    );
}