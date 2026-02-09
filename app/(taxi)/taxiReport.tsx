import React, { useState } from 'react';
import { ScrollView, Pressable, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ChevronLeft, AlertCircle, MapPin, FileText } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function TaxiReportScreen() {
    const router = useRouter();
    const [licensePlate, setLicensePlate] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

    // Verfügbare Problem-Kategorien
    const issueCategories = [
        { id: 'overcharge', label: '💰 Überhöhter Preis', color: '#ef4444' },
        { id: 'route', label: '🗺️ Unnötiger Umweg', color: '#f59e0b' },
        { id: 'aggressive', label: '😠 Aggressives Verhalten', color: '#dc2626' },
        { id: 'unsafe', label: '⚠️ Unsichere Fahrweise', color: '#ea580c' },
        { id: 'scam', label: '🚨 Betrugsversuch', color: '#b91c1c' },
        { id: 'dirty', label: '🧹 Unsauberkeit', color: '#78716c' },
        { id: 'rude', label: '😤 Unhöflich', color: '#92400e' },
        { id: 'other', label: '📝 Sonstiges', color: '#6b7280' },
    ];

    // Toggle für Problemkategorien
    const toggleIssue = (id: string) => {
        if (selectedIssues.includes(id)) {
            setSelectedIssues(selectedIssues.filter((issue) => issue !== id));
        } else {
            setSelectedIssues([...selectedIssues, id]);
        }
    };

    // Kennzeichen-Handler (automatisch Großbuchstaben)
    const handleLicensePlateChange = (text: string) => {
        setLicensePlate(text.toUpperCase());
    };

    // Absenden der Meldung
    const handleSubmit = () => {
        // Validierung
        if (!licensePlate.trim()) {
            Alert.alert('Fehler', 'Bitte gib ein Kennzeichen ein.');
            return;
        }

        if (selectedIssues.length === 0) {
            Alert.alert('Fehler', 'Bitte wähle mindestens ein Problem aus.');
            return;
        }

        // Hier würde die API-Call stattfinden
        console.log('Meldung absenden:', {
            licensePlate,
            location,
            description,
            issues: selectedIssues,
        });

        Alert.alert(
            'Meldung gesendet',
            `Vielen Dank für deine Meldung zu ${licensePlate}. Deine Informationen helfen anderen Reisenden.`,
            [
                {
                    text: 'OK',
                    onPress: () => router.back(),
                },
            ]
        );
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                {/* Header */}
                <Box className="bg-red-600 px-4 py-4">
                    <HStack className="items-center justify-between mb-2">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">
                            Taxi Melden
                        </Heading>
                        <Box style={{ width: 28 }} />
                    </HStack>
                    <Text className="text-white text-sm text-center opacity-90">
                        Hilf anderen Reisenden, indem du problematische Taxis meldest
                    </Text>
                </Box>

                <ScrollView
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="lg">
                        {/* Kennzeichen Eingabe */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <AlertCircle color="#ef4444" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Kennzeichen *
                                    </Heading>
                                </HStack>

                                <Box
                                    className="rounded-lg border-2 px-4 py-3"
                                    style={{
                                        backgroundColor: '#f9fafb',
                                        borderColor: licensePlate ? '#ef4444' : '#d1d5db',
                                    }}
                                >
                                    <TextInput
                                        value={licensePlate}
                                        onChangeText={handleLicensePlateChange}
                                        placeholder="z.B. 34 TAZ 99"
                                        placeholderTextColor="#9ca3af"
                                        autoCapitalize="characters"
                                        autoCorrect={false}
                                        style={{
                                            fontSize: 18,
                                            fontWeight: '700',
                                            color: '#111827',
                                            letterSpacing: 1.5,
                                        }}
                                    />
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Gib das vollständige Kennzeichen ein
                                </Text>
                            </VStack>
                        </Box>

                        {/* Standort Eingabe */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <MapPin color="#f59e0b" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Standort
                                    </Heading>
                                </HStack>

                                <Box
                                    className="rounded-lg border-2 px-4 py-3"
                                    style={{
                                        backgroundColor: '#f9fafb',
                                        borderColor: '#d1d5db',
                                    }}
                                >
                                    <TextInput
                                        value={location}
                                        onChangeText={setLocation}
                                        placeholder="z.B. Istanbul Flughafen"
                                        placeholderTextColor="#9ca3af"
                                        style={{
                                            fontSize: 16,
                                            color: '#111827',
                                        }}
                                    />
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Optional: Wo ist der Vorfall passiert?
                                </Text>
                            </VStack>
                        </Box>

                        {/* Problem-Kategorien */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <Heading size="md" className="text-gray-900">
                                    Was ist passiert? *
                                </Heading>

                                <Box className="flex-row flex-wrap" style={{ gap: 8 }}>
                                    {issueCategories.map((issue) => {
                                        const isSelected = selectedIssues.includes(issue.id);
                                        return (
                                            <Pressable
                                                key={issue.id}
                                                onPress={() => toggleIssue(issue.id)}
                                            >
                                                <Box
                                                    className="rounded-full px-4 py-2.5"
                                                    style={{
                                                        backgroundColor: isSelected ? issue.color : '#f3f4f6',
                                                        borderWidth: 2,
                                                        borderColor: isSelected ? issue.color : 'transparent',
                                                    }}
                                                >
                                                    <Text
                                                        className="text-sm font-bold"
                                                        style={{
                                                            color: isSelected ? '#ffffff' : '#6b7280',
                                                        }}
                                                    >
                                                        {issue.label}
                                                    </Text>
                                                </Box>
                                            </Pressable>
                                        );
                                    })}
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Wähle mindestens eine Kategorie aus
                                </Text>
                            </VStack>
                        </Box>

                        {/* Zusätzliche Beschreibung */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <FileText color="#10b981" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Beschreibung
                                    </Heading>
                                </HStack>

                                <Box
                                    className="rounded-lg border-2 p-4"
                                    style={{
                                        backgroundColor: '#f9fafb',
                                        borderColor: '#d1d5db',
                                    }}
                                >
                                    <TextInput
                                        value={description}
                                        onChangeText={setDescription}
                                        placeholder="Schildere kurz, was vorgefallen ist..."
                                        placeholderTextColor="#9ca3af"
                                        multiline
                                        numberOfLines={5}
                                        textAlignVertical="top"
                                        style={{
                                            fontSize: 14,
                                            color: '#111827',
                                            minHeight: 100,
                                        }}
                                    />
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Optional: Weitere Details zum Vorfall
                                </Text>
                            </VStack>
                        </Box>

                        {/* Info-Box */}
                        <Box
                            className="rounded-xl p-4"
                            style={{
                                backgroundColor: '#fef3c7',
                                borderWidth: 1,
                                borderColor: '#fbbf24',
                            }}
                        >
                            <HStack space="sm">
                                <Text style={{ fontSize: 16 }}>ℹ️</Text>
                                <VStack className="flex-1" space="xs">
                                    <Text className="text-amber-900 text-sm font-bold">
                                        Anonyme Meldung
                                    </Text>
                                    <Text className="text-amber-800 text-xs">
                                        Deine Meldung wird anonym gespeichert und hilft der Community,
                                        problematische Taxis zu identifizieren.
                                    </Text>
                                </VStack>
                            </HStack>
                        </Box>

                        {/* Absenden Button */}
                        <Pressable
                            onPress={handleSubmit}
                            style={{
                                backgroundColor: '#ef4444',
                                borderRadius: 12,
                                paddingVertical: 16,
                                shadowColor: '#ef4444',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.3,
                                shadowRadius: 8,
                                elevation: 6,
                            }}
                        >
                            <Text
                                style={{
                                    color: '#ffffff',
                                    fontSize: 18,
                                    fontWeight: '700',
                                    textAlign: 'center',
                                    letterSpacing: 0.5,
                                }}
                            >
                                Meldung Absenden
                            </Text>
                        </Pressable>

                        {/* Abstand am Ende */}
                        <Box style={{ height: 20 }} />
                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
