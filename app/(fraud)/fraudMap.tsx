import React, {
    useState,
    useRef,
    useCallback,
    useMemo,
    useEffect,
} from "react";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField } from "@/components/ui/input";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    ScrollView,
    Pressable,
    Platform,
    View,
    ActivityIndicator,
    FlatList,
    Dimensions,
} from "react-native";
import ClusteredMapView from "react-native-map-clustering";
import { Marker, PROVIDER_GOOGLE, Region } from "react-native-maps";
import type MapView from "react-native-maps";
import {
    Search,
    MapPin,
    AlertTriangle,
    Plus,
    ChevronLeft,
    Lock,
    Shield,
    Navigation,
    X,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    FraudCategory,
    FraudCategoryLabels,
    FraudCategoryIcons,
    FraudCategoryColors,
    FILTERABLE_CATEGORIES,
    RiskLevel,
    RiskLevelColors,
} from "@/src/enums";
import { useAuth } from "@/src/hooks/useAuth";
import { AuthModal } from "@/src/components/AuthModal";
import {
    MOCK_FRAUD_REPORTS,
    type FraudReportMock,
} from "@/src/mocks/fraudReports";

// ─── Konstanten ───────────────────────────────────────────────────────────────

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - 40; // 20px Rand links+rechts
const CARD_GAP = 10;
const SNAP_INTERVAL = CARD_WIDTH + CARD_GAP;

const ISTANBUL_REGION: Region = {
    latitude: 41.0182,
    longitude: 28.9784,
    latitudeDelta: 0.06,
    longitudeDelta: 0.04,
};

// ─── Zeitformatierung ─────────────────────────────────────────────────────────

function formatRelativeTime(timestamp: number): string {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "gerade eben";
    if (minutes < 60) return `vor ${minutes}min`;
    if (hours < 24) return `vor ${hours}h`;
    if (days < 7) return `vor ${days}d`;
    if (days < 30) return `vor ${Math.floor(days / 7)}w`;
    return `vor ${Math.floor(days / 30)}m`;
}

// ─── Dunkler Map Style (Android/Google Maps) ──────────────────────────────────

const MAP_STYLE_DARK = [
    { elementType: "geometry", stylers: [{ color: "#1d2c4d" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#8ec3b9" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
    {
        featureType: "administrative.country",
        elementType: "geometry.stroke",
        stylers: [{ color: "#4b6878" }],
    },
    {
        featureType: "poi",
        elementType: "geometry",
        stylers: [{ color: "#283d6a" }],
    },
    {
        featureType: "poi.park",
        elementType: "geometry.fill",
        stylers: [{ color: "#023e58" }],
    },
    {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#304a7d" }],
    },
    {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#98a5be" }],
    },
    {
        featureType: "water",
        elementType: "geometry.fill",
        stylers: [{ color: "#0e1626" }],
    },
];

// ─── Hauptkomponente ──────────────────────────────────────────────────────────

export default function FraudMapScreen() {
    const router = useRouter();
    const { isLoggedIn } = useAuth();
    const mapRef = useRef<MapView>(null);
    const flatListRef = useRef<FlatList>(null);

    const [selectedCategory, setSelectedCategory] = useState<FraudCategory>(
        FraudCategory.ALL
    );
    const [searchQuery, setSearchQuery] = useState("");
    // Index der aktuell fokussierten Card im Karussell
    const [focusedIndex, setFocusedIndex] = useState<number>(0);
    const [showAuthModal, setShowAuthModal] = useState(false);

    // ─── Convex: Genehmigte Meldungen ───────────────────────────────────────
    const convexCategory =
        selectedCategory === FraudCategory.ALL
            ? undefined
            : (selectedCategory as
                  | "restaurant"
                  | "barber"
                  | "shop"
                  | "street_scam"
                  | "nightlife"
                  | "exchange"
                  | "pickpocket"
                  | "hotel"
                  | "tour"
                  | "health"
                  | "other");

    const rawReports = useQuery(api.fraudReports.getApproved, {
        category: convexCategory,
        limit: 100,
    });

    // ─── Convex-Daten → FraudReportMock | Fallback auf Mocks ────────────────
    const reports: FraudReportMock[] = useMemo(() => {
        if (rawReports && rawReports.length > 0) {
            return rawReports.map((r) => ({
                id: r._id,
                title: r.title,
                category: r.category as FraudCategory,
                location: r.locationName ?? "Istanbul",
                businessName: r.businessName,
                coordinates: {
                    latitude: r.latitude,
                    longitude: r.longitude,
                },
                riskLevel: r.riskLevel as RiskLevel,
                confirmCount: r.confirmCount,
                description: r.description,
                createdAt: r.createdAt,
                tags: r.tags,
            }));
        }

        if (selectedCategory === FraudCategory.ALL) return MOCK_FRAUD_REPORTS;
        return MOCK_FRAUD_REPORTS.filter((r) => r.category === selectedCategory);
    }, [rawReports, selectedCategory]);

    const isLoading = rawReports === undefined;

    // ─── Client-seitige Suche ───────────────────────────────────────────────
    const filteredReports = useMemo(() => {
        if (!searchQuery) return reports;
        const q = searchQuery.toLowerCase();
        return reports.filter(
            (r) =>
                r.title.toLowerCase().includes(q) ||
                r.location.toLowerCase().includes(q) ||
                (r.businessName?.toLowerCase().includes(q) ?? false) ||
                r.description.toLowerCase().includes(q)
        );
    }, [reports, searchQuery]);

    // Fokussierten Report aus dem Index ableiten
    const focusedReport = filteredReports[focusedIndex] ?? null;

    // ─── Wenn gefilterte Liste sich ändert, Index zurücksetzen ──────────────
    useEffect(() => {
        setFocusedIndex(0);
        if (filteredReports.length > 0) {
            mapRef.current?.animateToRegion(
                {
                    latitude:
                        filteredReports[0].coordinates.latitude - 0.004,
                    longitude: filteredReports[0].coordinates.longitude,
                    latitudeDelta: 0.018,
                    longitudeDelta: 0.012,
                },
                400
            );
        }
    }, [filteredReports.length, selectedCategory]);

    // ─── Marker antippen → Karussell zu dieser Card scrollen ────────────────
    const handleMarkerPress = useCallback(
        (report: FraudReportMock) => {
            const idx = filteredReports.findIndex((r) => r.id === report.id);
            if (idx === -1) return;

            setFocusedIndex(idx);
            flatListRef.current?.scrollToIndex({
                index: idx,
                animated: true,
            });
            mapRef.current?.animateToRegion(
                {
                    latitude: report.coordinates.latitude - 0.004,
                    longitude: report.coordinates.longitude,
                    latitudeDelta: 0.012,
                    longitudeDelta: 0.008,
                },
                400
            );
        },
        [filteredReports]
    );

    // ─── Karussell-Scroll → fokussierten Marker + Kamera updaten ────────────
    const handleScrollEnd = useCallback(
        (e: any) => {
            const offsetX = e.nativeEvent.contentOffset.x;
            const idx = Math.round(offsetX / SNAP_INTERVAL);
            const clampedIdx = Math.max(
                0,
                Math.min(idx, filteredReports.length - 1)
            );

            setFocusedIndex(clampedIdx);

            const report = filteredReports[clampedIdx];
            if (!report) return;

            mapRef.current?.animateToRegion(
                {
                    latitude: report.coordinates.latitude - 0.004,
                    longitude: report.coordinates.longitude,
                    latitudeDelta: 0.012,
                    longitudeDelta: 0.008,
                },
                350
            );
        },
        [filteredReports]
    );

    // ─── FAB Handler ────────────────────────────────────────────────────────
    const handleReportPress = () => {
        if (!isLoggedIn) {
            setShowAuthModal(true);
        } else {
            router.push("/(fraud)/fraudReport");
        }
    };

    // ─── Auf Istanbul zentrieren ────────────────────────────────────────────
    const handleRecenter = useCallback(() => {
        mapRef.current?.animateToRegion(ISTANBUL_REGION, 500);
    }, []);

    // ─── Risiko-Helpers ─────────────────────────────────────────────────────
    const getRiskColor = (risk: RiskLevel) => RiskLevelColors[risk];

    const getRiskLabel = (risk: RiskLevel) => {
        const labels: Record<string, string> = {
            [RiskLevel.LOW]: "Niedrig",
            [RiskLevel.MODERATE]: "Mittel",
            [RiskLevel.HIGH]: "Hoch",
        };
        return labels[risk] ?? risk;
    };

    // ─── Custom Cluster Renderer ────────────────────────────────────────────
    const renderCluster = useCallback((cluster: any) => {
        const { id, geometry, onPress, properties } = cluster;
        const count = properties.point_count;
        const size = count > 20 ? 56 : count > 10 ? 48 : 40;

        return (
            <Marker
                key={`cluster-${id}`}
                coordinate={{
                    latitude: geometry.coordinates[1],
                    longitude: geometry.coordinates[0],
                }}
                onPress={onPress}
                tracksViewChanges={false}
            >
                <View
                    style={{
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                        backgroundColor: "#f59e0b",
                        alignItems: "center",
                        justifyContent: "center",
                        borderWidth: 3,
                        borderColor: "rgba(245, 158, 11, 0.35)",
                        shadowColor: "#f59e0b",
                        shadowOffset: { width: 0, height: 3 },
                        shadowOpacity: 0.4,
                        shadowRadius: 6,
                        elevation: 8,
                    }}
                >
                    <Text size="sm" className="font-bold" style={{ color: "#fff" }}>
                        {count}
                    </Text>
                </View>
            </Marker>
        );
    }, []);

    // ─── Card-Item für FlatList ──────────────────────────────────────────────
    const renderCard = useCallback(
        ({ item, index }: { item: FraudReportMock; index: number }) => {
            const isFocused = index === focusedIndex;
            const riskColor = getRiskColor(item.riskLevel);

            return (
                <View
                    style={{
                        width: CARD_WIDTH,
                        marginLeft: index === 0 ? 20 : CARD_GAP / 2,
                        marginRight:
                            index === filteredReports.length - 1
                                ? 20
                                : CARD_GAP / 2,
                    }}
                >
                    <Box
                        className="bg-gray-200 rounded-xl border border-gray-300"
                        style={{
                            padding: 14,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: isFocused ? 4 : 2 },
                            shadowOpacity: isFocused ? 0.15 : 0.08,
                            shadowRadius: isFocused ? 8 : 4,
                            elevation: isFocused ? 6 : 2,
                            // Fokussierte Card leicht größer skaliert
                            transform: [{ scale: isFocused ? 1 : 0.97 }],
                            borderWidth: isFocused ? 2 : 1,
                            borderColor: isFocused
                                ? FraudCategoryColors[item.category]
                                : "#D1D5DB",
                        }}
                    >
                        <VStack space="sm">
                            {/* Titel-Zeile */}
                            <HStack className="items-start justify-between">
                                <HStack
                                    className="items-center flex-1 mr-2"
                                    space="xs"
                                >
                                    <Text style={{ fontSize: 18 }}>
                                        {FraudCategoryIcons[item.category]}
                                    </Text>
                                    <Heading
                                        size="sm"
                                        className="text-gray-900 flex-1"
                                        numberOfLines={1}
                                    >
                                        {item.title}
                                    </Heading>
                                </HStack>

                                {/* Risk Badge */}
                                <Box
                                    className="px-2 py-1 rounded-lg"
                                    style={{
                                        backgroundColor: riskColor + "15",
                                        borderWidth: 1,
                                        borderColor: riskColor + "40",
                                    }}
                                >
                                    <HStack className="items-center" space="xs">
                                        <AlertTriangle
                                            color={riskColor}
                                            size={12}
                                        />
                                        <Text
                                            size="xs"
                                            className="font-bold"
                                            style={{ color: riskColor }}
                                        >
                                            {getRiskLabel(item.riskLevel)}
                                        </Text>
                                    </HStack>
                                </Box>
                            </HStack>

                            {/* Ort */}
                            <HStack className="items-center" space="xs">
                                <MapPin color="#6b7280" size={13} />
                                <Text size="sm" className="text-gray-500">
                                    {item.location}, Istanbul
                                </Text>
                            </HStack>

                            {/* Beschreibung */}
                            <Text
                                size="sm"
                                className="text-gray-600"
                                numberOfLines={2}
                            >
                                {item.description}
                            </Text>

                            {/* Stats */}
                            <HStack space="sm" className="mt-1">
                                <Box
                                    className="flex-1 rounded-xl"
                                    style={{
                                        padding: 10,
                                        backgroundColor: "rgba(245,158,11,0.1)",
                                        borderWidth: 1,
                                        borderColor: "rgba(245,158,11,0.25)",
                                    }}
                                >
                                    <Text
                                        size="xs"
                                        className="text-gray-500 font-bold"
                                    >
                                        BESTÄTIGUNGEN
                                    </Text>
                                    <HStack className="items-center mt-1" space="xs">
                                        <Heading
                                            size="md"
                                            style={{ color: "#f59e0b" }}
                                        >
                                            {item.confirmCount}
                                        </Heading>
                                        {item.confirmCount > 10 && (
                                            <Text>🔥</Text>
                                        )}
                                    </HStack>
                                </Box>

                                <Box
                                    className="flex-1 rounded-xl bg-white border border-gray-200"
                                    style={{ padding: 10 }}
                                >
                                    <Text
                                        size="xs"
                                        className="text-gray-500 font-bold"
                                    >
                                        KATEGORIE
                                    </Text>
                                    <Text
                                        size="sm"
                                        className="font-bold text-gray-900 mt-1"
                                        numberOfLines={1}
                                    >
                                        {FraudCategoryLabels[item.category].de}
                                    </Text>
                                </Box>

                                <Box
                                    className="flex-1 rounded-xl bg-white border border-gray-200"
                                    style={{ padding: 10 }}
                                >
                                    <Text
                                        size="xs"
                                        className="text-gray-500 font-bold"
                                    >
                                        ZULETZT
                                    </Text>
                                    <Text
                                        size="sm"
                                        className="font-bold text-gray-900 mt-1"
                                    >
                                        {formatRelativeTime(item.createdAt)}
                                    </Text>
                                </Box>
                            </HStack>
                        </VStack>
                    </Box>
                </View>
            );
        },
        [focusedIndex, filteredReports.length]
    );

    const keyExtractor = useCallback(
        (item: FraudReportMock) => item.id,
        []
    );

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/(tabs)");
        }
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
                {/* ═══ Header ═══ */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between mb-2">
                        <Pressable onPress={handleBack} hitSlop={8}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <HStack className="items-center" space="xs">
                            <Shield color="#f59e0b" size={22} />
                            <Heading size="xl" className="text-white">
                                Betrugswarnung
                            </Heading>
                        </HStack>
                        <Box className="w-7" />
                    </HStack>

                    {/* Suchfeld */}
                    <Box className="relative">
                        <Box className="absolute left-3 top-3 z-10">
                            <Search color="#9ca3af" size={20} />
                        </Box>
                        <Input
                            variant="outline"
                            className="border-0"
                            style={{
                                backgroundColor: "#374151",
                                borderRadius: 12,
                                paddingHorizontal: 44,
                                paddingVertical: 12,
                            }}
                        >
                            <InputField
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                placeholder="Ort oder Betrugsart suchen..."
                                placeholderTextColor="#9ca3af"
                                className="text-white"
                            />
                        </Input>
                        {searchQuery.length > 0 && (
                            <Pressable
                                onPress={() => setSearchQuery("")}
                                className="absolute right-3 top-3"
                            >
                                <X color="#6b7280" size={20} />
                            </Pressable>
                        )}
                    </Box>
                </Box>

                {/* ═══ Kategorie-Filter ═══ */}
                <Box className="px-4 py-2 bg-white border-b border-gray-200">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingRight: 16 }}
                    >
                        <HStack space="sm">
                            {FILTERABLE_CATEGORIES.map((category) => {
                                const isActive = selectedCategory === category;
                                return (
                                    <Pressable
                                        key={category}
                                        onPress={() =>
                                            setSelectedCategory(category)
                                        }
                                    >
                                        <Box
                                            className="rounded-full px-4 py-2"
                                            style={{
                                                backgroundColor: isActive
                                                    ? FraudCategoryColors[
                                                          category
                                                      ]
                                                    : "#f3f4f6",
                                            }}
                                        >
                                            <HStack
                                                space="xs"
                                                className="items-center"
                                            >
                                                <Text>
                                                    {FraudCategoryIcons[category]}
                                                </Text>
                                                <Text
                                                    size="sm"
                                                    className="font-bold"
                                                    style={{
                                                        color: isActive
                                                            ? "#ffffff"
                                                            : "#6b7280",
                                                    }}
                                                >
                                                    {
                                                        FraudCategoryLabels[
                                                            category
                                                        ].de
                                                    }
                                                </Text>
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                );
                            })}
                        </HStack>
                    </ScrollView>
                </Box>

                {/* ═══ Map ═══ */}
                <View style={{ flex: 1, position: "relative" }}>
                    <ClusteredMapView
                        ref={mapRef as any}
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                        }}
                        initialRegion={ISTANBUL_REGION}
                        provider={
                            Platform.OS === "android"
                                ? PROVIDER_GOOGLE
                                : undefined
                        }
                        customMapStyle={
                            Platform.OS === "android"
                                ? MAP_STYLE_DARK
                                : undefined
                        }
                        showsUserLocation
                        showsMyLocationButton={false}
                        showsCompass={false}
                        showsScale={false}
                        rotateEnabled={false}
                        pitchEnabled={false}
                        // Karussell oben → Karte bekommt bottom padding
                        mapPadding={{
                            top: 0,
                            right: 0,
                            bottom:
                                filteredReports.length > 0 ? 200 : 0,
                            left: 0,
                        }}
                        clusteringEnabled={true}
                        radius={45}
                        minPoints={3}
                        maxZoom={16}
                        clusterColor="#f59e0b"
                        clusterTextColor="#ffffff"
                        renderCluster={renderCluster}
                        animationEnabled={false}
                    >
                        {filteredReports.map((report, idx) => {
                            const isFocused = idx === focusedIndex;
                            // Fokussierter Marker: größer + weißer Ring
                            const size = isFocused ? 52 : 38;

                            return (
                                <Marker
                                    key={report.id}
                                    coordinate={report.coordinates}
                                    onPress={() => handleMarkerPress(report)}
                                    tracksViewChanges={false}
                                    zIndex={isFocused ? 10 : 1}
                                >
                                    <View
                                        style={{
                                            width: size,
                                            height: size,
                                            borderRadius: size / 2,
                                            backgroundColor:
                                                FraudCategoryColors[
                                                    report.category
                                                ],
                                            alignItems: "center",
                                            justifyContent: "center",
                                            // Fokussiert: dicker weißer Ring
                                            borderWidth: isFocused ? 3 : 2,
                                            borderColor: isFocused
                                                ? "#ffffff"
                                                : "rgba(255,255,255,0.5)",
                                            shadowColor: isFocused
                                                ? FraudCategoryColors[
                                                      report.category
                                                  ]
                                                : "#000",
                                            shadowOffset: {
                                                width: 0,
                                                height: isFocused ? 5 : 2,
                                            },
                                            shadowOpacity: isFocused
                                                ? 0.5
                                                : 0.25,
                                            shadowRadius: isFocused ? 8 : 4,
                                            elevation: isFocused ? 10 : 4,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: isFocused ? 22 : 16,
                                            }}
                                        >
                                            {FraudCategoryIcons[report.category]}
                                        </Text>
                                    </View>

                                    {/* Bestätigungs-Badge */}
                                    {report.confirmCount > 5 && (
                                        <View
                                            style={{
                                                position: "absolute",
                                                top: -6,
                                                right: -6,
                                                backgroundColor: "#ef4444",
                                                borderRadius: 10,
                                                paddingHorizontal: 5,
                                                paddingVertical: 1,
                                                minWidth: 20,
                                                alignItems: "center",
                                                borderWidth: 1.5,
                                                borderColor: "#ffffff",
                                            }}
                                        >
                                            <Text
                                                size="2xs"
                                                className="font-bold"
                                                style={{ color: "#fff" }}
                                            >
                                                {report.confirmCount}
                                            </Text>
                                        </View>
                                    )}
                                </Marker>
                            );
                        })}
                    </ClusteredMapView>

                    {/* ═══ Info-Pill (oben mittig) ═══ */}
                    <View
                        style={{
                            position: "absolute",
                            top: 12,
                            alignSelf: "center",
                            left: 60,
                            right: 60,
                            alignItems: "center",
                        }}
                    >
                        {isLoading ? (
                            <Box
                                className="rounded-full px-4 py-2 shadow-sm"
                                style={{
                                    backgroundColor: "rgba(255,255,255,0.92)",
                                    borderWidth: 1,
                                    borderColor: "#E5E7EB",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 6,
                                }}
                            >
                                <ActivityIndicator
                                    size="small"
                                    color="#f59e0b"
                                />
                                <Text size="xs" className="font-semibold text-gray-500">
                                    Meldungen laden…
                                </Text>
                            </Box>
                        ) : filteredReports.length === 0 ? (
                            <Box
                                className="rounded-full px-4 py-2 shadow-sm"
                                style={{
                                    backgroundColor: "rgba(255,255,255,0.92)",
                                    borderWidth: 1,
                                    borderColor: "#E5E7EB",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    gap: 6,
                                }}
                            >
                                <Text size="sm">🔍</Text>
                                <Text size="xs" className="font-semibold text-gray-500">
                                    {searchQuery
                                        ? `Keine Treffer`
                                        : "Keine Meldungen"}
                                </Text>
                            </Box>
                        ) : (
                            <Box
                                className="rounded-full px-4 py-2 shadow-sm"
                                style={{
                                    backgroundColor: "rgba(255,255,255,0.92)",
                                    borderWidth: 1,
                                    borderColor: "#E5E7EB",
                                }}
                            >
                                <Text size="xs" className="font-semibold text-gray-600">
                                    {focusedIndex + 1} / {filteredReports.length} Meldungen
                                </Text>
                            </Box>
                        )}
                    </View>

                    {/* ═══ Re-Center Button ═══ */}
                    <Pressable
                        onPress={handleRecenter}
                        style={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            backgroundColor: "#ffffff",
                            borderRadius: 20,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.15,
                            shadowRadius: 4,
                            elevation: 4,
                        }}
                        className="w-10 h-10 items-center justify-center"
                    >
                        <Navigation color="#374151" size={20} />
                    </Pressable>

                    {/* ═══ FAB ═══ */}
                    <Pressable
                        onPress={handleReportPress}
                        style={{
                            position: "absolute",
                            right: 12,
                            bottom:
                                filteredReports.length > 0 ? 224 : 24,
                        }}
                    >
                        <Box
                            className="rounded-full items-center justify-center"
                            style={{
                                width: 56,
                                height: 56,
                                backgroundColor: isLoggedIn
                                    ? "#f59e0b"
                                    : "#9ca3af",
                                shadowColor: isLoggedIn
                                    ? "#f59e0b"
                                    : "#000",
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: isLoggedIn ? 0.4 : 0.2,
                                shadowRadius: 8,
                                elevation: 6,
                            }}
                        >
                            {isLoggedIn ? (
                                <Plus color="#FFFFFF" size={26} />
                            ) : (
                                <Lock color="#FFFFFF" size={22} />
                            )}
                        </Box>
                    </Pressable>
                </View>

                {/* ═══ Horizontales Card-Karussell ═══ */}
                {filteredReports.length > 0 && (
                    <View
                        style={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            paddingBottom: 16,
                            paddingTop: 8,
                        }}
                    >
                        {/* Paginierungs-Dots */}
                        {filteredReports.length > 1 &&
                            filteredReports.length <= 12 && (
                                <HStack
                                    className="justify-center mb-2"
                                    space="xs"
                                >
                                    {filteredReports.map((_, i) => (
                                        <Box
                                            key={i}
                                            className="rounded-full"
                                            style={{
                                                width: i === focusedIndex ? 16 : 6,
                                                height: 6,
                                                backgroundColor:
                                                    i === focusedIndex
                                                        ? "#f59e0b"
                                                        : "#D1D5DB",
                                            }}
                                        />
                                    ))}
                                </HStack>
                            )}

                        <FlatList
                            ref={flatListRef}
                            data={filteredReports}
                            renderItem={renderCard}
                            keyExtractor={keyExtractor}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            snapToInterval={SNAP_INTERVAL}
                            snapToAlignment="start"
                            decelerationRate="fast"
                            onMomentumScrollEnd={handleScrollEnd}
                            getItemLayout={(_, index) => ({
                                length: SNAP_INTERVAL,
                                offset: SNAP_INTERVAL * index,
                                index,
                            })}
                            contentContainerStyle={{ paddingRight: 20 }}
                            // Performance
                            removeClippedSubviews={true}
                            maxToRenderPerBatch={4}
                            windowSize={5}
                        />
                    </View>
                )}

                {/* Auth Modal */}
                <AuthModal
                    visible={showAuthModal}
                    onClose={() => setShowAuthModal(false)}
                    actionLabel="um Vorfälle zu melden"
                />
            </SafeAreaView>
        </Box>
    );
}
