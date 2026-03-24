import React, { useState, useEffect } from 'react';
import {
    ScrollView,
    Pressable,
    TextInput,
    Alert,
    Image,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import {
    ChevronLeft,
    AlertCircle,
    MapPin,
    FileText,
    Camera,
    BadgeEuro,
    CheckCircle,
    Loader,
    X,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';

// ─── Tag-System (IDs stimmen mit dem Convex Schema überein) ──────────────────
const ISSUE_CATEGORIES = [
    { id: 'overcharge',     label: '💰 Überhöhter Preis',      color: '#ef4444' },
    { id: 'no_meter',       label: '🔴 Taximeter nicht an',     color: '#dc2626' },
    { id: 'wrong_route',    label: '🗺️ Unnötiger Umweg',        color: '#f59e0b' },
    { id: 'aggressive',     label: '😠 Aggressiv',              color: '#b91c1c' },
    { id: 'unsafe_driving', label: '⚠️ Unsichere Fahrweise',    color: '#ea580c' },
    { id: 'rude',           label: '😤 Unhöflich',              color: '#92400e' },
    { id: 'scam_attempt',   label: '🚨 Betrugsversuch',         color: '#7f1d1d' },
    { id: 'dirty_vehicle',  label: '🧹 Unsauberkeit',           color: '#78716c' },
    { id: 'refused_service',label: '🚫 Fahrt verweigert',       color: '#4b5563' },
    { id: 'other',          label: '📝 Sonstiges',              color: '#6b7280' },
] as const;

type IssueId = (typeof ISSUE_CATEGORIES)[number]['id'];

// ─── GPS-Status Typ ───────────────────────────────────────────────────────────
type GpsStatus = 'loading' | 'verified' | 'denied' | 'error';

// ─── Hauptkomponente ──────────────────────────────────────────────────────────
export default function TaxiReportScreen() {
    const router = useRouter();

    // Formular-State
    const [licensePlate, setLicensePlate]   = useState('');
    const [description, setDescription]     = useState('');
    const [selectedIssues, setSelectedIssues] = useState<IssueId[]>([]);
    const [pricePaid, setPricePaid]         = useState('');
    const [photoUri, setPhotoUri]           = useState<string | null>(null);

    // GPS-State
    const [gpsStatus, setGpsStatus]         = useState<GpsStatus>('loading');
    const [coords, setCoords]               = useState<{ lat: number; lng: number } | null>(null);
    const [locationName, setLocationName]   = useState('');

    // Submit-State
    const [isSubmitting, setIsSubmitting]   = useState(false);

    // ─── GPS automatisch beim Öffnen erfassen ──────────────────────────────
    useEffect(() => {
        let cancelled = false;

        const fetchLocation = async () => {
            setGpsStatus('loading');

            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                if (!cancelled) setGpsStatus('denied');
                return;
            }

            try {
                const loc = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });
                if (cancelled) return;

                setCoords({ lat: loc.coords.latitude, lng: loc.coords.longitude });
                setGpsStatus('verified');

                // Reverse Geocoding für lesbaren Ortsnamen
                const [place] = await Location.reverseGeocodeAsync({
                    latitude: loc.coords.latitude,
                    longitude: loc.coords.longitude,
                });
                if (!cancelled && place) {
                    const parts = [place.district, place.city].filter(Boolean);
                    setLocationName(parts.join(', '));
                }
            } catch {
                if (!cancelled) setGpsStatus('error');
            }
        };

        fetchLocation();
        return () => { cancelled = true; };
    }, []);

    // ─── Tag Toggle ────────────────────────────────────────────────────────
    const toggleIssue = (id: IssueId) => {
        setSelectedIssues((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    // ─── Kennzeichen normalisieren ─────────────────────────────────────────
    const handleLicensePlateChange = (text: string) => {
        setLicensePlate(text.toUpperCase());
    };

    // ─── Foto aufnehmen ────────────────────────────────────────────────────
    const handlePickPhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Kamera benötigt', 'Bitte erlaube den Kamerazugriff in den Einstellungen.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 0.8,
            allowsEditing: false,
        });

        if (!result.canceled && result.assets[0]) {
            setPhotoUri(result.assets[0].uri);
        }
    };

    // ─── Formular absenden ─────────────────────────────────────────────────
    const handleSubmit = async () => {
        // Validierung
        if (!licensePlate.trim()) {
            Alert.alert('Fehler', 'Bitte gib ein Kennzeichen ein.');
            return;
        }
        if (selectedIssues.length === 0) {
            Alert.alert('Fehler', 'Bitte wähle mindestens ein Problem aus.');
            return;
        }
        if (!coords) {
            Alert.alert(
                'Standort fehlt',
                'Dein GPS-Standort konnte nicht ermittelt werden. Bitte GPS aktivieren und erneut versuchen.',
            );
            return;
        }

        setIsSubmitting(true);
        try {
            // TODO Sprint 2: Convex Mutation hier aufrufen
            // await createTaxiReport({
            //   licensePlate,
            //   issueTags: selectedIssues,
            //   description: description || undefined,
            //   pricePaid: pricePaid ? parseFloat(pricePaid) : undefined,
            //   latitude: coords.lat,
            //   longitude: coords.lng,
            //   locationName: locationName || undefined,
            //   photoId: uploadedPhotoId,
            // });

            console.log('Meldung absenden:', {
                licensePlate,
                issueTags: selectedIssues,
                description,
                pricePaid: pricePaid ? parseFloat(pricePaid) : null,
                coords,
                locationName,
                hasPhoto: !!photoUri,
            });

            Alert.alert(
                'Meldung gesendet ✅',
                `Vielen Dank für deine Meldung zu ${licensePlate}. Sie wird jetzt geprüft und hilft anderen Reisenden.`,
                [{ text: 'OK', onPress: () => router.back() }]
            );
        } catch (err) {
            Alert.alert('Fehler', 'Die Meldung konnte nicht gesendet werden. Bitte versuche es erneut.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // ─── GPS-Badge ─────────────────────────────────────────────────────────
    const GpsBadge = () => {
        const config = {
            loading:  { color: '#f59e0b', icon: <Loader size={14} color="#f59e0b" />,       text: 'GPS wird ermittelt...' },
            verified: { color: '#10b981', icon: <CheckCircle size={14} color="#10b981" />,  text: locationName || 'Standort verifiziert' },
            denied:   { color: '#ef4444', icon: <MapPin size={14} color="#ef4444" />,        text: 'GPS verweigert – bitte aktivieren' },
            error:    { color: '#ef4444', icon: <MapPin size={14} color="#ef4444" />,        text: 'GPS-Fehler' },
        }[gpsStatus];

        return (
            <HStack
                space="xs"
                className="items-center px-3 py-2 rounded-lg"
                style={{ backgroundColor: config.color + '15', borderWidth: 1, borderColor: config.color + '40' }}
            >
                {config.icon}
                <Text className="text-xs font-medium" style={{ color: config.color }} numberOfLines={1}>
                    {config.text}
                </Text>
            </HStack>
        );
    };

    // ─── Render ────────────────────────────────────────────────────────────
    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>

                {/* Header */}
                <Box className="bg-red-600 px-4 py-4">
                    <HStack className="items-center justify-between mb-2">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="xl" className="text-white">Taxi Melden</Heading>
                        <Box style={{ width: 28 }} />
                    </HStack>
                    <Text className="text-white text-sm text-center opacity-90">
                        Hilf anderen Reisenden, indem du problematische Taxis meldest
                    </Text>
                </Box>

                <ScrollView
                    contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="lg">

                        {/* GPS Status */}
                        <GpsBadge />

                        {/* ── Kennzeichen ─────────────────────────────────── */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <AlertCircle color="#ef4444" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Kennzeichen <Text className="text-red-500">*</Text>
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
                                            fontSize: 20,
                                            fontWeight: '700',
                                            color: '#111827',
                                            letterSpacing: 2,
                                        }}
                                    />
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Gib das vollständige türkische Kennzeichen ein (z.B. 34 T 1234)
                                </Text>
                            </VStack>
                        </Box>

                        {/* ── Kennzeichen-Foto ─────────────────────────────── */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <Camera color="#6366f1" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Kennzeichen Foto
                                    </Heading>
                                    <Box
                                        className="ml-auto px-2 py-0.5 rounded-full"
                                        style={{ backgroundColor: '#f3f4f6' }}
                                    >
                                        <Text className="text-gray-500 text-xs">Optional</Text>
                                    </Box>
                                </HStack>

                                {photoUri ? (
                                    <Box style={{ position: 'relative' }}>
                                        <Image
                                            source={{ uri: photoUri }}
                                            style={{
                                                width: '100%',
                                                height: 160,
                                                borderRadius: 10,
                                                backgroundColor: '#f3f4f6',
                                            }}
                                            resizeMode="cover"
                                        />
                                        <Pressable
                                            onPress={() => setPhotoUri(null)}
                                            style={{
                                                position: 'absolute',
                                                top: 8,
                                                right: 8,
                                                backgroundColor: 'rgba(0,0,0,0.6)',
                                                borderRadius: 20,
                                                padding: 4,
                                            }}
                                        >
                                            <X size={16} color="#fff" />
                                        </Pressable>
                                    </Box>
                                ) : (
                                    <Pressable onPress={handlePickPhoto}>
                                        <Box
                                            className="rounded-xl items-center justify-center"
                                            style={{
                                                height: 120,
                                                borderWidth: 2,
                                                borderStyle: 'dashed',
                                                borderColor: '#c7d2fe',
                                                backgroundColor: '#eef2ff',
                                            }}
                                        >
                                            <Camera color="#6366f1" size={28} />
                                            <Text className="text-indigo-600 font-semibold mt-2">
                                                Foto aufnehmen
                                            </Text>
                                            <Text className="text-gray-400 text-xs mt-1">
                                                Kennzeichen fotografieren
                                            </Text>
                                        </Box>
                                    </Pressable>
                                )}
                            </VStack>
                        </Box>

                        {/* ── Was ist passiert? (Tags) ──────────────────────── */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <AlertCircle color="#f59e0b" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Was ist passiert? <Text className="text-red-500">*</Text>
                                    </Heading>
                                </HStack>

                                <Box className="flex-row flex-wrap" style={{ gap: 8 }}>
                                    {ISSUE_CATEGORIES.map((issue) => {
                                        const isSelected = selectedIssues.includes(issue.id);
                                        return (
                                            <Pressable key={issue.id} onPress={() => toggleIssue(issue.id)}>
                                                <Box
                                                    className="rounded-full px-4 py-2"
                                                    style={{
                                                        backgroundColor: isSelected ? issue.color : '#f3f4f6',
                                                        borderWidth: 2,
                                                        borderColor: isSelected ? issue.color : 'transparent',
                                                    }}
                                                >
                                                    <Text
                                                        className="text-sm font-bold"
                                                        style={{ color: isSelected ? '#ffffff' : '#6b7280' }}
                                                    >
                                                        {issue.label}
                                                    </Text>
                                                </Box>
                                            </Pressable>
                                        );
                                    })}
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Wähle alles aus, was auf deinen Vorfall zutrifft
                                </Text>
                            </VStack>
                        </Box>

                        {/* ── Bezahlter Preis ───────────────────────────────── */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <BadgeEuro color="#10b981" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Bezahlter Preis
                                    </Heading>
                                    <Box
                                        className="ml-auto px-2 py-0.5 rounded-full"
                                        style={{ backgroundColor: '#f3f4f6' }}
                                    >
                                        <Text className="text-gray-500 text-xs">Optional</Text>
                                    </Box>
                                </HStack>

                                <Box
                                    className="rounded-lg border-2 px-4 py-3"
                                    style={{
                                        backgroundColor: '#f9fafb',
                                        borderColor: pricePaid ? '#10b981' : '#d1d5db',
                                    }}
                                >
                                    <HStack className="items-center" space="sm">
                                        <TextInput
                                            value={pricePaid}
                                            onChangeText={(t) => setPricePaid(t.replace(',', '.'))}
                                            placeholder="z.B. 150"
                                            placeholderTextColor="#9ca3af"
                                            keyboardType="decimal-pad"
                                            style={{
                                                flex: 1,
                                                fontSize: 18,
                                                fontWeight: '600',
                                                color: '#111827',
                                            }}
                                        />
                                        <Text className="text-gray-400 text-lg font-bold">₺</Text>
                                    </HStack>
                                </Box>
                                <Text className="text-gray-500 text-xs">
                                    Wie viel hast du bezahlt? (hilft anderen beim Vergleich)
                                </Text>
                            </VStack>
                        </Box>

                        {/* ── Beschreibung ──────────────────────────────────── */}
                        <Box className="bg-white rounded-xl p-4 shadow-sm">
                            <VStack space="md">
                                <HStack className="items-center" space="sm">
                                    <FileText color="#8b5cf6" size={20} />
                                    <Heading size="md" className="text-gray-900">
                                        Beschreibung
                                    </Heading>
                                    <Box
                                        className="ml-auto px-2 py-0.5 rounded-full"
                                        style={{ backgroundColor: '#f3f4f6' }}
                                    >
                                        <Text className="text-gray-500 text-xs">Optional</Text>
                                    </Box>
                                </HStack>
                                <Box
                                    className="rounded-lg border-2 p-4"
                                    style={{ backgroundColor: '#f9fafb', borderColor: '#d1d5db' }}
                                >
                                    <TextInput
                                        value={description}
                                        onChangeText={setDescription}
                                        placeholder="Schildere kurz, was vorgefallen ist..."
                                        placeholderTextColor="#9ca3af"
                                        multiline
                                        numberOfLines={4}
                                        textAlignVertical="top"
                                        style={{ fontSize: 14, color: '#111827', minHeight: 90 }}
                                    />
                                </Box>
                            </VStack>
                        </Box>

                        {/* ── Info-Box ───────────────────────────────────────── */}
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
                                        Meldung wird geprüft
                                    </Text>
                                    <Text className="text-amber-800 text-xs">
                                        Deine Meldung wird von unserem Team überprüft, bevor sie sichtbar wird.
                                        Dein GPS-Standort hilft uns die Echtheit zu bestätigen.
                                    </Text>
                                </VStack>
                            </HStack>
                        </Box>

                        {/* ── Absenden Button ────────────────────────────────── */}
                        <Pressable
                            onPress={handleSubmit}
                            disabled={isSubmitting}
                            style={{
                                backgroundColor: isSubmitting ? '#fca5a5' : '#ef4444',
                                borderRadius: 12,
                                paddingVertical: 16,
                                shadowColor: '#ef4444',
                                shadowOffset: { width: 0, height: 4 },
                                shadowOpacity: 0.3,
                                shadowRadius: 8,
                                elevation: 6,
                            }}
                        >
                            {isSubmitting ? (
                                <HStack className="items-center justify-center" space="sm">
                                    <ActivityIndicator color="#fff" size="small" />
                                    <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                                        Wird gesendet...
                                    </Text>
                                </HStack>
                            ) : (
                                <Text style={{
                                    color: '#ffffff',
                                    fontSize: 18,
                                    fontWeight: '700',
                                    textAlign: 'center',
                                    letterSpacing: 0.5,
                                }}>
                                    Meldung Absenden
                                </Text>
                            )}
                        </Pressable>

                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
