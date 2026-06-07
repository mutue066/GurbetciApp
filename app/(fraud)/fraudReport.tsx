import React, { useState, useEffect, useRef, useCallback } from "react";
import {
    ScrollView,
    Pressable,
    TextInput,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Box } from "@/components/ui/box";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Heading } from "@/components/ui/heading";
import {
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    MapPin,
    CheckCircle,
    Loader,
    X,
    Shield,
    Info,
    Send,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    FraudCategory,
    FraudCategoryLabels,
    FraudCategoryIcons,
    FraudCategoryColors,
    REPORTABLE_CATEGORIES,
    FRAUD_ISSUE_TAGS,
    RiskLevel,
    RiskLevelColors,
    RiskLevelLabels,
} from "@/src/enums";
import type { FraudIssueTagId } from "@/src/enums";

// ─── Constants ────────────────────────────────────────────────────────────────

const STEPS = ["category", "tags", "location", "details"] as const;
type Step = (typeof STEPS)[number];

const STEP_LABELS: Record<Step, string> = {
    category: "Kategorie",
    tags: "Probleme",
    location: "Standort",
    details: "Details",
};

type GpsStatus = "loading" | "verified" | "denied" | "error";

// ─── Risk-Level-Optionen ────────────────────────────────────────────────────

const RISK_LEVELS = [
    {
        value: RiskLevel.LOW as "low" | "moderate" | "high",
        label: "Niedrig",
        description: "Ärgerlich, aber kein großer Schaden",
        color: RiskLevelColors[RiskLevel.LOW],
        emoji: "🟡",
    },
    {
        value: RiskLevel.MODERATE as "low" | "moderate" | "high",
        label: "Mittel",
        description: "Deutlicher finanzieller Schaden möglich",
        color: RiskLevelColors[RiskLevel.MODERATE],
        emoji: "🟠",
    },
    {
        value: RiskLevel.HIGH as "low" | "moderate" | "high",
        label: "Hoch",
        description: "Aggressive oder gefährliche Situation",
        color: RiskLevelColors[RiskLevel.HIGH],
        emoji: "🔴",
    },
] as const;

// ─── Hauptkomponente ──────────────────────────────────────────────────────────

export default function FraudReportScreen() {
    const router = useRouter();

    // ─── Step-State ─────────────────────────────────────────────────────────
    const [currentStep, setCurrentStep] = useState<Step>("category");
    const progressAnim = useRef(new Animated.Value(0)).current;

    // ─── Formular-State ─────────────────────────────────────────────────────
    const [selectedCategory, setSelectedCategory] =
        useState<FraudCategory | null>(null);
    const [selectedTags, setSelectedTags] = useState<FraudIssueTagId[]>([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [businessName, setBusinessName] = useState("");
    const [address, setAddress] = useState("");
    const [riskLevel, setRiskLevel] = useState<"low" | "moderate" | "high">(
        "moderate"
    );

    // ─── GPS-State ──────────────────────────────────────────────────────────
    const [gpsStatus, setGpsStatus] = useState<GpsStatus>("loading");
    const [coords, setCoords] = useState<{
        lat: number;
        lng: number;
    } | null>(null);
    const [locationName, setLocationName] = useState("");

    // ─── Submit-State ───────────────────────────────────────────────────────
    const [isSubmitting, setIsSubmitting] = useState(false);

    // ─── Convex ─────────────────────────────────────────────────────────────
    const createFraudReport = useMutation(api.fraudReports.create);

    // ─── Aktuellen Step-Index berechnen ─────────────────────────────────────
    const currentStepIndex = STEPS.indexOf(currentStep);
    const isLastStep = currentStepIndex === STEPS.length - 1;
    const isFirstStep = currentStepIndex === 0;

    // ─── Progress-Animation ─────────────────────────────────────────────────
    useEffect(() => {
        Animated.spring(progressAnim, {
            toValue: (currentStepIndex + 1) / STEPS.length,
            useNativeDriver: false,
            tension: 50,
            friction: 10,
        }).start();
    }, [currentStepIndex]);

    // ─── GPS automatisch beim Location-Step ─────────────────────────────────
    useEffect(() => {
        if (currentStep !== "location") return;
        if (gpsStatus === "verified") return;

        let cancelled = false;

        const fetchLocation = async () => {
            setGpsStatus("loading");

            const { status } =
                await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                if (!cancelled) setGpsStatus("denied");
                return;
            }

            try {
                const loc = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });
                if (cancelled) return;

                setCoords({
                    lat: loc.coords.latitude,
                    lng: loc.coords.longitude,
                });
                setGpsStatus("verified");

                // Reverse Geocoding
                const [place] = await Location.reverseGeocodeAsync({
                    latitude: loc.coords.latitude,
                    longitude: loc.coords.longitude,
                });
                if (!cancelled && place) {
                    const parts = [place.district, place.city].filter(
                        Boolean
                    );
                    setLocationName(parts.join(", "));
                }
            } catch {
                if (!cancelled) setGpsStatus("error");
            }
        };

        fetchLocation();
        return () => {
            cancelled = true;
        };
    }, [currentStep]);

    // ─── Navigation ─────────────────────────────────────────────────────────
    const goNext = () => {
        if (!canProceed()) return;
        if (isLastStep) {
            handleSubmit();
            return;
        }
        setCurrentStep(STEPS[currentStepIndex + 1]);
    };

    const goBack = () => {
        if (isFirstStep) {
            if (router.canGoBack()) {
                router.back();
            } else {
                router.replace("/(tabs)/fraudReport");
            }
        } else {
            setCurrentStep(STEPS[currentStepIndex - 1]);
        }
    };

    // ─── Validierung ────────────────────────────────────────────────────────
    const canProceed = useCallback((): boolean => {
        switch (currentStep) {
            case "category":
                return selectedCategory !== null;
            case "tags":
                return selectedTags.length > 0;
            case "location":
                return gpsStatus === "verified" || gpsStatus === "error";
            case "details":
                return title.trim().length > 0 && description.trim().length > 0;
        }
    }, [
        currentStep,
        selectedCategory,
        selectedTags,
        gpsStatus,
        title,
        description,
    ]);

    // ─── Tag Toggle ─────────────────────────────────────────────────────────
    const toggleTag = (id: FraudIssueTagId) => {
        setSelectedTags((prev) =>
            prev.includes(id)
                ? prev.filter((t) => t !== id)
                : [...prev, id]
        );
    };

    // ─── Taxi-Kategorie Handler ─────────────────────────────────────────────
    const handleCategorySelect = (category: FraudCategory) => {
        if (category === FraudCategory.TAXI) {
            Alert.alert(
                "🚕 Taxi-Meldung",
                "Für Taxi-Meldungen haben wir einen eigenen Bereich mit spezialisierten Feldern (Kennzeichen, Taximeter, etc.).",
                [
                    { text: "Abbrechen", style: "cancel" },
                    {
                        text: "Taxi hier melden →",
                        onPress: () => router.replace("/(taxi)/taxiReport"),
                    },
                ]
            );
            return;
        }
        setSelectedCategory(category);
    };

    // ─── Formular absenden ──────────────────────────────────────────────────
    const handleSubmit = async () => {
        if (!selectedCategory || !title.trim() || !description.trim()) {
            Alert.alert("Fehler", "Bitte fülle alle Pflichtfelder aus.");
            return;
        }

        if (selectedTags.length === 0) {
            Alert.alert(
                "Fehler",
                "Bitte wähle mindestens ein Problem aus."
            );
            return;
        }

        setIsSubmitting(true);
        try {
            // Convex category type (ohne "all" und "taxi")
            const category = selectedCategory as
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
                | "other";

            await createFraudReport({
                category,
                title: title.trim(),
                description: description.trim(),
                tags: selectedTags,
                latitude: coords?.lat ?? 41.0182,
                longitude: coords?.lng ?? 28.9784,
                locationName: locationName || undefined,
                businessName: businessName.trim() || undefined,
                address: address.trim() || undefined,
                riskLevel,
            });

            Alert.alert(
                "Meldung gesendet ✅",
                "Vielen Dank! Deine Meldung wird jetzt geprüft und ist nach Freigabe für andere Reisende sichtbar.",
                [{
                    text: "OK",
                    onPress: () => {
                        if (router.canGoBack()) {
                            router.back();
                        } else {
                            router.replace("/(tabs)/fraudReport");
                        }
                    }
                }]
            );
        } catch (err: any) {
            const message =
                err?.message || "Die Meldung konnte nicht gesendet werden.";
            Alert.alert("Fehler", message);
        } finally {
            setIsSubmitting(false);
        }
    };

    // ─── GPS-Badge ──────────────────────────────────────────────────────────
    const GpsBadge = () => {
        const config = {
            loading: {
                color: "#f59e0b",
                icon: <Loader size={14} color="#f59e0b" />,
                text: "GPS wird ermittelt...",
            },
            verified: {
                color: "#10b981",
                icon: <CheckCircle size={14} color="#10b981" />,
                text: locationName || "Standort verifiziert",
            },
            denied: {
                color: "#ef4444",
                icon: <MapPin size={14} color="#ef4444" />,
                text: "GPS verweigert – bitte aktivieren",
            },
            error: {
                color: "#f59e0b",
                icon: <AlertCircle size={14} color="#f59e0b" />,
                text: "GPS nicht verfügbar – manuelle Eingabe",
            },
        };
        const c = config[gpsStatus];

        return (
            <Box
                className="px-4 py-3 rounded-xl"
                style={{
                    backgroundColor: c.color + "12",
                    borderWidth: 1,
                    borderColor: c.color + "30",
                }}
            >
                <HStack className="items-center" space="sm">
                    {c.icon}
                    <Text
                        className="text-sm font-semibold"
                        style={{ color: c.color }}
                    >
                        {c.text}
                    </Text>
                </HStack>
            </Box>
        );
    };

    // ═════════════════════════════════════════════════════════════════════════
    // RENDER
    // ═════════════════════════════════════════════════════════════════════════

    return (
        <Box className="flex-1 bg-gray-900">
            <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
                {/* ═══ Header ═══ */}
                <Box className="px-4 py-3">
                    <HStack className="items-center justify-between mb-3">
                        <Pressable onPress={goBack} hitSlop={8}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <HStack className="items-center" space="xs">
                            <Shield color="#f59e0b" size={20} />
                            <Heading size="lg" className="text-white">
                                Vorfall melden
                            </Heading>
                        </HStack>
                        <Pressable
                            onPress={() => {
                                if (router.canGoBack()) {
                                    router.back();
                                } else {
                                    router.replace("/(tabs)/fraudReport");
                                }
                            }}
                            hitSlop={8}
                        >
                            <X color="#6b7280" size={24} />
                        </Pressable>
                    </HStack>

                    {/* Progress Bar */}
                    <Box style={{ position: "relative" }}>
                        {/* Step Labels */}
                        <HStack
                            className="justify-between mb-2"
                            style={{ paddingHorizontal: 4 }}
                        >
                            {STEPS.map((step, i) => (
                                <Text
                                    key={step}
                                    className="text-xs font-semibold"
                                    style={{
                                        color:
                                            i <= currentStepIndex
                                                ? "#f59e0b"
                                                : "#4b5563",
                                    }}
                                >
                                    {STEP_LABELS[step]}
                                </Text>
                            ))}
                        </HStack>

                        {/* Bar Background */}
                        <Box
                            style={{
                                height: 4,
                                borderRadius: 2,
                                backgroundColor: "#374151",
                            }}
                        >
                            <Animated.View
                                style={{
                                    height: 4,
                                    borderRadius: 2,
                                    backgroundColor: "#f59e0b",
                                    width: progressAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ["0%", "100%"],
                                    }),
                                }}
                            />
                        </Box>
                    </Box>
                </Box>

                {/* ═══ Step Content ═══ */}
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={
                        Platform.OS === "ios" ? "padding" : undefined
                    }
                >
                    <ScrollView
                        className="flex-1 px-4"
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 120 }}
                    >
                        {/* ─── Step 1: Kategorie ─────────────────────── */}
                        {currentStep === "category" && (
                            <VStack space="md" style={{ marginTop: 16 }}>
                                <Heading
                                    size="xl"
                                    className="text-white"
                                >
                                    Was ist passiert?
                                </Heading>
                                <Text className="text-gray-400 text-sm">
                                    Wähle die Kategorie die am besten
                                    passt.
                                </Text>

                                <VStack space="sm" style={{ marginTop: 8 }}>
                                    {/* Reguläre Kategorien */}
                                    {REPORTABLE_CATEGORIES.map(
                                        (category) => {
                                            const isSelected =
                                                selectedCategory ===
                                                category;
                                            return (
                                                <Pressable
                                                    key={category}
                                                    onPress={() =>
                                                        handleCategorySelect(
                                                            category
                                                        )
                                                    }
                                                >
                                                    <Box
                                                        className="px-4 py-4 rounded-xl"
                                                        style={{
                                                            backgroundColor:
                                                                isSelected
                                                                    ? FraudCategoryColors[
                                                                          category
                                                                      ] +
                                                                      "20"
                                                                    : "#1f2937",
                                                            borderWidth: 2,
                                                            borderColor:
                                                                isSelected
                                                                    ? FraudCategoryColors[
                                                                          category
                                                                      ]
                                                                    : "#374151",
                                                        }}
                                                    >
                                                        <HStack
                                                            className="items-center"
                                                            space="md"
                                                        >
                                                            <Text
                                                                style={{
                                                                    fontSize: 24,
                                                                }}
                                                            >
                                                                {
                                                                    FraudCategoryIcons[
                                                                        category
                                                                    ]
                                                                }
                                                            </Text>
                                                            <VStack className="flex-1">
                                                                <Text
                                                                    className="font-bold"
                                                                    style={{
                                                                        color: isSelected
                                                                            ? "#ffffff"
                                                                            : "#d1d5db",
                                                                    }}
                                                                >
                                                                    {
                                                                        FraudCategoryLabels[
                                                                            category
                                                                        ]
                                                                            .de
                                                                    }
                                                                </Text>
                                                                <Text
                                                                    className="text-xs"
                                                                    style={{
                                                                        color: "#9ca3af",
                                                                    }}
                                                                >
                                                                    {
                                                                        FraudCategoryLabels[
                                                                            category
                                                                        ]
                                                                            .tr
                                                                    }
                                                                </Text>
                                                            </VStack>
                                                            {isSelected && (
                                                                <CheckCircle
                                                                    color={
                                                                        FraudCategoryColors[
                                                                            category
                                                                        ]
                                                                    }
                                                                    size={
                                                                        22
                                                                    }
                                                                />
                                                            )}
                                                        </HStack>
                                                    </Box>
                                                </Pressable>
                                            );
                                        }
                                    )}

                                    {/* Taxi-Hinweis */}
                                    <Pressable
                                        onPress={() =>
                                            handleCategorySelect(
                                                FraudCategory.TAXI
                                            )
                                        }
                                    >
                                        <Box
                                            className="px-4 py-4 rounded-xl"
                                            style={{
                                                backgroundColor:
                                                    "rgba(234, 179, 8, 0.08)",
                                                borderWidth: 1,
                                                borderColor:
                                                    "rgba(234, 179, 8, 0.2)",
                                                borderStyle: "dashed",
                                            }}
                                        >
                                            <HStack
                                                className="items-center"
                                                space="md"
                                            >
                                                <Text
                                                    style={{ fontSize: 24 }}
                                                >
                                                    🚕
                                                </Text>
                                                <VStack className="flex-1">
                                                    <Text className="font-bold text-yellow-500">
                                                        Taxi
                                                    </Text>
                                                    <Text className="text-xs text-gray-500">
                                                        Eigener Bereich
                                                        mit Kennzeichen
                                                        & Taximeter
                                                    </Text>
                                                </VStack>
                                                <ChevronRight
                                                    color="#eab308"
                                                    size={20}
                                                />
                                            </HStack>
                                        </Box>
                                    </Pressable>
                                </VStack>
                            </VStack>
                        )}

                        {/* ─── Step 2: Problem-Tags ──────────────────── */}
                        {currentStep === "tags" && (
                            <VStack space="md" style={{ marginTop: 16 }}>
                                <Heading
                                    size="xl"
                                    className="text-white"
                                >
                                    Was genau war das Problem?
                                </Heading>
                                <Text className="text-gray-400 text-sm">
                                    Wähle alle zutreffenden Probleme aus.
                                    Mehrfachauswahl möglich.
                                </Text>

                                <Box
                                    style={{
                                        flexDirection: "row",
                                        flexWrap: "wrap",
                                        gap: 8,
                                        marginTop: 8,
                                    }}
                                >
                                    {FRAUD_ISSUE_TAGS.map((tag) => {
                                        const isSelected =
                                            selectedTags.includes(
                                                tag.id as FraudIssueTagId
                                            );
                                        return (
                                            <Pressable
                                                key={tag.id}
                                                onPress={() =>
                                                    toggleTag(
                                                        tag.id as FraudIssueTagId
                                                    )
                                                }
                                            >
                                                <Box
                                                    className="px-4 py-3 rounded-xl"
                                                    style={{
                                                        backgroundColor:
                                                            isSelected
                                                                ? tag.color +
                                                                  "20"
                                                                : "#1f2937",
                                                        borderWidth: 2,
                                                        borderColor:
                                                            isSelected
                                                                ? tag.color
                                                                : "#374151",
                                                    }}
                                                >
                                                    <Text
                                                        className="text-sm font-semibold"
                                                        style={{
                                                            color: isSelected
                                                                ? "#ffffff"
                                                                : "#d1d5db",
                                                        }}
                                                    >
                                                        {tag.label.de}
                                                    </Text>
                                                </Box>
                                            </Pressable>
                                        );
                                    })}
                                </Box>

                                {selectedTags.length > 0 && (
                                    <Box
                                        className="rounded-xl px-4 py-3"
                                        style={{
                                            backgroundColor:
                                                "rgba(245, 158, 11, 0.1)",
                                            borderWidth: 1,
                                            borderColor:
                                                "rgba(245, 158, 11, 0.2)",
                                        }}
                                    >
                                        <Text className="text-amber-500 text-xs font-semibold">
                                            {selectedTags.length}{" "}
                                            {selectedTags.length === 1
                                                ? "Problem"
                                                : "Probleme"}{" "}
                                            ausgewählt
                                        </Text>
                                    </Box>
                                )}
                            </VStack>
                        )}

                        {/* ─── Step 3: Standort ──────────────────────── */}
                        {currentStep === "location" && (
                            <VStack space="md" style={{ marginTop: 16 }}>
                                <Heading
                                    size="xl"
                                    className="text-white"
                                >
                                    Wo ist es passiert?
                                </Heading>
                                <Text className="text-gray-400 text-sm">
                                    Dein GPS-Standort wird automatisch
                                    ermittelt. Du kannst zusätzlich Name
                                    und Adresse eingeben.
                                </Text>

                                {/* GPS Badge */}
                                <GpsBadge />

                                {/* Geschäftsname */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        GESCHÄFTSNAME (optional)
                                    </Text>
                                    <TextInput
                                        value={businessName}
                                        onChangeText={setBusinessName}
                                        placeholder="z.B. Restaurant am Sultanahmet"
                                        placeholderTextColor="#4b5563"
                                        style={{
                                            backgroundColor: "#1f2937",
                                            borderWidth: 1,
                                            borderColor: "#374151",
                                            borderRadius: 12,
                                            padding: 16,
                                            color: "#e5e7eb",
                                            fontSize: 15,
                                        }}
                                    />
                                </VStack>

                                {/* Adresse */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        ADRESSE / STRASSE (optional)
                                    </Text>
                                    <TextInput
                                        value={address}
                                        onChangeText={setAddress}
                                        placeholder="z.B. İstiklal Cad. 42, Beyoğlu"
                                        placeholderTextColor="#4b5563"
                                        style={{
                                            backgroundColor: "#1f2937",
                                            borderWidth: 1,
                                            borderColor: "#374151",
                                            borderRadius: 12,
                                            padding: 16,
                                            color: "#e5e7eb",
                                            fontSize: 15,
                                        }}
                                    />
                                </VStack>

                                {/* Info-Hinweis */}
                                <Box
                                    className="rounded-xl px-4 py-3"
                                    style={{
                                        backgroundColor:
                                            "rgba(59, 130, 246, 0.08)",
                                        borderWidth: 1,
                                        borderColor:
                                            "rgba(59, 130, 246, 0.15)",
                                    }}
                                >
                                    <HStack
                                        className="items-start"
                                        space="sm"
                                    >
                                        <Info
                                            color="#3b82f6"
                                            size={16}
                                            style={{ marginTop: 1 }}
                                        />
                                        <Text className="text-blue-400 text-xs flex-1">
                                            Dein genauer Standort hilft
                                            anderen Reisenden, das Geschäft
                                            zu identifizieren. Deine
                                            Meldung ist anonym – nur du
                                            siehst deinen Namen.
                                        </Text>
                                    </HStack>
                                </Box>
                            </VStack>
                        )}

                        {/* ─── Step 4: Details ───────────────────────── */}
                        {currentStep === "details" && (
                            <VStack space="md" style={{ marginTop: 16 }}>
                                <Heading
                                    size="xl"
                                    className="text-white"
                                >
                                    Beschreibe den Vorfall
                                </Heading>
                                <Text className="text-gray-400 text-sm">
                                    Eine klare Beschreibung hilft anderen
                                    Reisenden, die Situation zu erkennen.
                                </Text>

                                {/* Titel */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        KURZTITEL *
                                    </Text>
                                    <TextInput
                                        value={title}
                                        onChangeText={setTitle}
                                        placeholder="z.B. Überhöhte Rechnung"
                                        placeholderTextColor="#4b5563"
                                        maxLength={80}
                                        style={{
                                            backgroundColor: "#1f2937",
                                            borderWidth: 1,
                                            borderColor: title.trim()
                                                ? "#f59e0b"
                                                : "#374151",
                                            borderRadius: 12,
                                            padding: 16,
                                            color: "#e5e7eb",
                                            fontSize: 15,
                                        }}
                                    />
                                    <Text className="text-gray-600 text-xs text-right">
                                        {title.length}/80
                                    </Text>
                                </VStack>

                                {/* Beschreibung */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        BESCHREIBUNG *
                                    </Text>
                                    <TextInput
                                        value={description}
                                        onChangeText={setDescription}
                                        placeholder="Was genau ist passiert? Was sollten andere beachten?"
                                        placeholderTextColor="#4b5563"
                                        multiline
                                        numberOfLines={5}
                                        maxLength={500}
                                        textAlignVertical="top"
                                        style={{
                                            backgroundColor: "#1f2937",
                                            borderWidth: 1,
                                            borderColor:
                                                description.trim()
                                                    ? "#f59e0b"
                                                    : "#374151",
                                            borderRadius: 12,
                                            padding: 16,
                                            color: "#e5e7eb",
                                            fontSize: 15,
                                            minHeight: 120,
                                        }}
                                    />
                                    <Text className="text-gray-600 text-xs text-right">
                                        {description.length}/500
                                    </Text>
                                </VStack>

                                {/* Risiko-Level */}
                                <VStack space="xs">
                                    <Text className="text-gray-400 text-xs font-semibold">
                                        RISIKO-EINSCHÄTZUNG
                                    </Text>
                                    <VStack space="sm">
                                        {RISK_LEVELS.map((level) => {
                                            const isSelected =
                                                riskLevel === level.value;
                                            return (
                                                <Pressable
                                                    key={level.value}
                                                    onPress={() =>
                                                        setRiskLevel(
                                                            level.value
                                                        )
                                                    }
                                                >
                                                    <Box
                                                        className="px-4 py-3 rounded-xl"
                                                        style={{
                                                            backgroundColor:
                                                                isSelected
                                                                    ? level.color +
                                                                      "15"
                                                                    : "#1f2937",
                                                            borderWidth: 2,
                                                            borderColor:
                                                                isSelected
                                                                    ? level.color
                                                                    : "#374151",
                                                        }}
                                                    >
                                                        <HStack
                                                            className="items-center"
                                                            space="md"
                                                        >
                                                            <Text
                                                                style={{
                                                                    fontSize: 20,
                                                                }}
                                                            >
                                                                {
                                                                    level.emoji
                                                                }
                                                            </Text>
                                                            <VStack className="flex-1">
                                                                <Text
                                                                    className="font-bold"
                                                                    style={{
                                                                        color: isSelected
                                                                            ? "#ffffff"
                                                                            : "#d1d5db",
                                                                    }}
                                                                >
                                                                    {
                                                                        level.label
                                                                    }
                                                                </Text>
                                                                <Text
                                                                    className="text-xs"
                                                                    style={{
                                                                        color: "#9ca3af",
                                                                    }}
                                                                >
                                                                    {
                                                                        level.description
                                                                    }
                                                                </Text>
                                                            </VStack>
                                                            {isSelected && (
                                                                <CheckCircle
                                                                    color={
                                                                        level.color
                                                                    }
                                                                    size={
                                                                        20
                                                                    }
                                                                />
                                                            )}
                                                        </HStack>
                                                    </Box>
                                                </Pressable>
                                            );
                                        })}
                                    </VStack>
                                </VStack>

                                {/* Zusammenfassung */}
                                <Box
                                    className="rounded-xl px-4 py-4"
                                    style={{
                                        backgroundColor: "#1f2937",
                                        borderWidth: 1,
                                        borderColor:
                                            "rgba(245, 158, 11, 0.2)",
                                    }}
                                >
                                    <Text className="text-gray-400 text-xs font-semibold mb-2">
                                        ZUSAMMENFASSUNG
                                    </Text>
                                    <VStack space="xs">
                                        <HStack space="sm">
                                            <Text className="text-gray-500 text-xs w-20">
                                                Kategorie:
                                            </Text>
                                            <Text className="text-white text-xs font-bold">
                                                {selectedCategory
                                                    ? `${FraudCategoryIcons[selectedCategory]} ${FraudCategoryLabels[selectedCategory].de}`
                                                    : "—"}
                                            </Text>
                                        </HStack>
                                        <HStack space="sm">
                                            <Text className="text-gray-500 text-xs w-20">
                                                Probleme:
                                            </Text>
                                            <Text className="text-white text-xs font-bold flex-1">
                                                {selectedTags.length}{" "}
                                                ausgewählt
                                            </Text>
                                        </HStack>
                                        <HStack space="sm">
                                            <Text className="text-gray-500 text-xs w-20">
                                                Standort:
                                            </Text>
                                            <Text className="text-white text-xs font-bold flex-1">
                                                {locationName || "—"}
                                            </Text>
                                        </HStack>
                                        {businessName.trim() && (
                                            <HStack space="sm">
                                                <Text className="text-gray-500 text-xs w-20">
                                                    Geschäft:
                                                </Text>
                                                <Text className="text-white text-xs font-bold flex-1">
                                                    {businessName}
                                                </Text>
                                            </HStack>
                                        )}
                                    </VStack>
                                </Box>
                            </VStack>
                        )}
                    </ScrollView>
                </KeyboardAvoidingView>

                {/* ═══ Bottom Navigation Bar ═══ */}
                <Box
                    className="px-4 py-4"
                    style={{
                        backgroundColor: "#111827",
                        borderTopWidth: 1,
                        borderTopColor: "rgba(255,255,255,0.06)",
                    }}
                >
                    <HStack space="md">
                        {/* Zurück */}
                        {!isFirstStep && (
                            <Pressable
                                onPress={goBack}
                                style={{
                                    paddingHorizontal: 20,
                                    paddingVertical: 14,
                                    borderRadius: 12,
                                    backgroundColor: "#1f2937",
                                    borderWidth: 1,
                                    borderColor: "#374151",
                                }}
                            >
                                <Text className="text-white font-bold">
                                    Zurück
                                </Text>
                            </Pressable>
                        )}

                        {/* Weiter / Absenden */}
                        <Pressable
                            onPress={goNext}
                            disabled={!canProceed() || isSubmitting}
                            style={{
                                flex: 1,
                                paddingVertical: 14,
                                borderRadius: 12,
                                backgroundColor:
                                    canProceed() && !isSubmitting
                                        ? "#f59e0b"
                                        : "#374151",
                                alignItems: "center",
                                flexDirection: "row",
                                justifyContent: "center",
                                gap: 8,
                            }}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator
                                    size="small"
                                    color="#ffffff"
                                />
                            ) : (
                                <>
                                    <Text
                                        className="font-bold"
                                        style={{
                                            color:
                                                canProceed()
                                                    ? "#111827"
                                                    : "#6b7280",
                                            fontSize: 16,
                                        }}
                                    >
                                        {isLastStep
                                            ? "Meldung senden"
                                            : "Weiter"}
                                    </Text>
                                    {isLastStep ? (
                                        <Send
                                            color={
                                                canProceed()
                                                    ? "#111827"
                                                    : "#6b7280"
                                            }
                                            size={18}
                                        />
                                    ) : (
                                        <ChevronRight
                                            color={
                                                canProceed()
                                                    ? "#111827"
                                                    : "#6b7280"
                                            }
                                            size={20}
                                        />
                                    )}
                                </>
                            )}
                        </Pressable>
                    </HStack>
                </Box>
            </SafeAreaView>
        </Box>
    );
}
