import React, { useState } from 'react';
import {
    ScrollView,
    TextInput,
    Pressable,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { useSignUp } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Mail, Lock, ChevronLeft, Eye, EyeOff, CheckCircle } from 'lucide-react-native';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';

export default function RegisterScreen() {
    const router = useRouter();
    const { signUp, setActive, isLoaded } = useSignUp();
    const getOrCreateProfile = useMutation(api.profiles.getOrCreateProfile);

    const [step, setStep] = useState<'form' | 'verify'>('form');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [verificationCode, setVerificationCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Schritt 1: Registrierung starten
    const handleRegister = async () => {
        if (!isLoaded) return;

        if (!email.trim() || !password.trim() || !displayName.trim() || !username.trim()) {
            Alert.alert('Fehler', 'Bitte alle Felder ausfüllen.');
            return;
        }
        if (password.length < 8) {
            Alert.alert('Fehler', 'Das Passwort muss mindestens 8 Zeichen lang sein.');
            return;
        }
        if (!/^[a-z0-9_]{3,20}$/.test(username.trim())) {
            Alert.alert('Fehler', 'Benutzername: 3–20 Zeichen, nur Kleinbuchstaben, Zahlen und _');
            return;
        }

        setIsLoading(true);
        try {
            await signUp.create({
                emailAddress: email.trim().toLowerCase(),
                username: username.trim().toLowerCase(),
                password,
                firstName: displayName.trim(),
            });

            // E-Mail Verifizierung senden
            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
            setStep('verify');
        } catch (err: any) {
            const message = err.errors?.[0]?.message ?? 'Registrierung fehlgeschlagen.';
            Alert.alert('Fehler', message);
        } finally {
            setIsLoading(false);
        }
    };

    // Schritt 2: E-Mail verifizieren
    const handleVerify = async () => {
        if (!isLoaded) return;

        if (!verificationCode.trim()) {
            Alert.alert('Fehler', 'Bitte den Bestätigungscode eingeben.');
            return;
        }

        setIsLoading(true);
        try {
            const result = await signUp.attemptEmailAddressVerification({
                code: verificationCode.trim(),
            });

            if (result.status === 'complete') {
                await setActive({ session: result.createdSessionId });
                router.replace('/(tabs)' as any);

                // Convex Profil im Hintergrund erstellen (nicht blockierend)
                getOrCreateProfile({}).catch(() => {});
            } else {
                Alert.alert('Fehler', 'Verifizierung unvollständig. Bitte versuche es erneut.');
            }
        } catch (err: any) {
            const message = err.errors?.[0]?.message ?? 'Code ungültig oder abgelaufen.';
            Alert.alert('Fehler', message);
        } finally {
            setIsLoading(false);
        }
    };

    // ── Formular (Schritt 1) ───────────────────────────────────────────────
    if (step === 'form') {
        return (
            <Box className="flex-1" style={{ backgroundColor: '#0f0f0f' }}>
                <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                    <KeyboardAvoidingView
                        style={{ flex: 1 }}
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <ScrollView
                            contentContainerStyle={{ flexGrow: 1, padding: 24 }}
                            keyboardShouldPersistTaps="handled"
                            showsVerticalScrollIndicator={false}
                        >
                            {/* Back */}
                            <Pressable onPress={() => router.back()} style={{ marginBottom: 32 }}>
                                <HStack space="xs" style={{ alignItems: 'center' }}>
                                    <ChevronLeft size={20} color="#9ca3af" />
                                    <Text style={{ color: '#9ca3af', fontSize: 14 }}>Zurück</Text>
                                </HStack>
                            </Pressable>

                            {/* Header */}
                            <VStack space="sm" style={{ marginBottom: 40 }}>
                                <Text style={{ fontSize: 40 }}>🚀</Text>
                                <Heading size="2xl" style={{ color: '#ffffff', fontWeight: '800' }}>
                                    Konto erstellen
                                </Heading>
                                <Text style={{ color: '#6b7280', fontSize: 15 }}>
                                    Hilf der Community – melde problematische Taxis und Betrug.
                                </Text>
                            </VStack>

                            {/* Form */}
                            <VStack space="md" style={{ marginBottom: 24 }}>
                                {/* Name */}
                                <VStack space="xs">
                                    <Text style={{ color: '#d1d5db', fontSize: 13, fontWeight: '600' }}>
                                        Anzeigename
                                    </Text>
                                    <HStack
                                        space="sm"
                                        style={{
                                            alignItems: 'center',
                                            backgroundColor: '#1f1f1f',
                                            borderRadius: 12,
                                            borderWidth: 1,
                                            borderColor: displayName ? '#ef4444' : '#374151',
                                            paddingHorizontal: 16,
                                            paddingVertical: 14,
                                        }}
                                    >
                                        <Text style={{ fontSize: 16 }}>👤</Text>
                                        <TextInput
                                            value={displayName}
                                            onChangeText={setDisplayName}
                                            placeholder="Dein Name (wird angezeigt)"
                                            placeholderTextColor="#4b5563"
                                            style={{ flex: 1, color: '#ffffff', fontSize: 15 }}
                                        />
                                    </HStack>
                                </VStack>

                                {/* Benutzername */}
                                <VStack space="xs">
                                    <Text style={{ color: '#d1d5db', fontSize: 13, fontWeight: '600' }}>
                                        Benutzername
                                    </Text>
                                    <HStack
                                        space="sm"
                                        style={{
                                            alignItems: 'center',
                                            backgroundColor: '#1f1f1f',
                                            borderRadius: 12,
                                            borderWidth: 1,
                                            borderColor: username ? '#ef4444' : '#374151',
                                            paddingHorizontal: 16,
                                            paddingVertical: 14,
                                        }}
                                    >
                                        <Text style={{ color: '#6b7280', fontSize: 15 }}>@</Text>
                                        <TextInput
                                            value={username}
                                            onChangeText={(t) => setUsername(t.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                                            placeholder="dein_benutzername"
                                            placeholderTextColor="#4b5563"
                                            autoCapitalize="none"
                                            autoCorrect={false}
                                            style={{ flex: 1, color: '#ffffff', fontSize: 15 }}
                                        />
                                    </HStack>
                                    <Text style={{ color: '#4b5563', fontSize: 11 }}>
                                        3–20 Zeichen · nur a–z, 0–9 und _
                                    </Text>
                                </VStack>

                                {/* E-Mail */}
                                <VStack space="xs">
                                    <Text style={{ color: '#d1d5db', fontSize: 13, fontWeight: '600' }}>
                                        E-Mail Adresse
                                    </Text>
                                    <HStack
                                        space="sm"
                                        style={{
                                            alignItems: 'center',
                                            backgroundColor: '#1f1f1f',
                                            borderRadius: 12,
                                            borderWidth: 1,
                                            borderColor: email ? '#ef4444' : '#374151',
                                            paddingHorizontal: 16,
                                            paddingVertical: 14,
                                        }}
                                    >
                                        <Mail size={18} color="#6b7280" />
                                        <TextInput
                                            value={email}
                                            onChangeText={setEmail}
                                            placeholder="deine@email.com"
                                            placeholderTextColor="#4b5563"
                                            keyboardType="email-address"
                                            autoCapitalize="none"
                                            autoCorrect={false}
                                            style={{ flex: 1, color: '#ffffff', fontSize: 15 }}
                                        />
                                    </HStack>
                                </VStack>

                                {/* Passwort */}
                                <VStack space="xs">
                                    <Text style={{ color: '#d1d5db', fontSize: 13, fontWeight: '600' }}>
                                        Passwort
                                    </Text>
                                    <HStack
                                        space="sm"
                                        style={{
                                            alignItems: 'center',
                                            backgroundColor: '#1f1f1f',
                                            borderRadius: 12,
                                            borderWidth: 1,
                                            borderColor: password ? '#ef4444' : '#374151',
                                            paddingHorizontal: 16,
                                            paddingVertical: 14,
                                        }}
                                    >
                                        <Lock size={18} color="#6b7280" />
                                        <TextInput
                                            value={password}
                                            onChangeText={setPassword}
                                            placeholder="Mindestens 8 Zeichen"
                                            placeholderTextColor="#4b5563"
                                            secureTextEntry={!showPassword}
                                            style={{ flex: 1, color: '#ffffff', fontSize: 15 }}
                                        />
                                        <Pressable onPress={() => setShowPassword(!showPassword)}>
                                            {showPassword
                                                ? <EyeOff size={18} color="#6b7280" />
                                                : <Eye size={18} color="#6b7280" />
                                            }
                                        </Pressable>
                                    </HStack>
                                </VStack>
                            </VStack>

                            {/* Register Button */}
                            <Pressable
                                onPress={handleRegister}
                                disabled={isLoading}
                                style={{
                                    backgroundColor: isLoading ? '#7f1d1d' : '#ef4444',
                                    borderRadius: 14,
                                    paddingVertical: 16,
                                    marginBottom: 16,
                                    shadowColor: '#ef4444',
                                    shadowOffset: { width: 0, height: 6 },
                                    shadowOpacity: 0.4,
                                    shadowRadius: 12,
                                    elevation: 6,
                                }}
                            >
                                {isLoading ? (
                                    <HStack style={{ alignItems: 'center', justifyContent: 'center' }} space="sm">
                                        <ActivityIndicator color="#fff" size="small" />
                                        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                                            Wird erstellt...
                                        </Text>
                                    </HStack>
                                ) : (
                                    <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700', textAlign: 'center' }}>
                                        Konto erstellen
                                    </Text>
                                )}
                            </Pressable>

                            {/* Login Link */}
                            <HStack style={{ justifyContent: 'center' }} space="xs">
                                <Text style={{ color: '#6b7280', fontSize: 14 }}>Schon ein Konto?</Text>
                                <Pressable onPress={() => router.replace('/(auth)/login' as any)}>
                                    <Text style={{ color: '#ef4444', fontSize: 14, fontWeight: '700' }}>
                                        Anmelden
                                    </Text>
                                </Pressable>
                            </HStack>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </Box>
        );
    }

    // ── Verifizierung (Schritt 2) ──────────────────────────────────────────
    return (
        <Box className="flex-1" style={{ backgroundColor: '#0f0f0f' }}>
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: 'center' }}
                        keyboardShouldPersistTaps="handled"
                    >
                        <VStack space="xl" style={{ alignItems: 'center' }}>
                            {/* Icon */}
                            <Box
                                style={{
                                    width: 80,
                                    height: 80,
                                    borderRadius: 40,
                                    backgroundColor: '#1f2937',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <Mail size={36} color="#ef4444" />
                            </Box>

                            <VStack space="xs" style={{ alignItems: 'center' }}>
                                <Heading size="2xl" style={{ color: '#ffffff', textAlign: 'center' }}>
                                    E-Mail bestätigen
                                </Heading>
                                <Text style={{ color: '#6b7280', textAlign: 'center', fontSize: 14 }}>
                                    Wir haben einen 6-stelligen Code an{'\n'}
                                    <Text style={{ color: '#ef4444', fontWeight: '700' }}>{email}</Text>
                                    {'\n'}gesendet.
                                </Text>
                            </VStack>

                            {/* Code Input */}
                            <TextInput
                                value={verificationCode}
                                onChangeText={setVerificationCode}
                                placeholder="000000"
                                placeholderTextColor="#374151"
                                keyboardType="number-pad"
                                maxLength={6}
                                style={{
                                    backgroundColor: '#1f1f1f',
                                    borderRadius: 16,
                                    borderWidth: 2,
                                    borderColor: verificationCode.length === 6 ? '#ef4444' : '#374151',
                                    color: '#ffffff',
                                    fontSize: 32,
                                    fontWeight: '800',
                                    textAlign: 'center',
                                    letterSpacing: 8,
                                    paddingVertical: 20,
                                    paddingHorizontal: 24,
                                    width: '100%',
                                }}
                            />

                            {/* Verify Button */}
                            <Pressable
                                onPress={handleVerify}
                                disabled={isLoading}
                                style={{
                                    backgroundColor: isLoading ? '#7f1d1d' : '#ef4444',
                                    borderRadius: 14,
                                    paddingVertical: 16,
                                    width: '100%',
                                    shadowColor: '#ef4444',
                                    shadowOffset: { width: 0, height: 6 },
                                    shadowOpacity: 0.4,
                                    shadowRadius: 12,
                                    elevation: 6,
                                }}
                            >
                                {isLoading ? (
                                    <HStack style={{ alignItems: 'center', justifyContent: 'center' }} space="sm">
                                        <ActivityIndicator color="#fff" size="small" />
                                        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                                            Wird bestätigt...
                                        </Text>
                                    </HStack>
                                ) : (
                                    <HStack style={{ alignItems: 'center', justifyContent: 'center' }} space="sm">
                                        <CheckCircle size={20} color="#fff" />
                                        <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>
                                            Bestätigen
                                        </Text>
                                    </HStack>
                                )}
                            </Pressable>

                            {/* Resend */}
                            <Pressable onPress={() => signUp?.prepareEmailAddressVerification({ strategy: 'email_code' })}>
                                <Text style={{ color: '#6b7280', fontSize: 13 }}>
                                    Keinen Code erhalten?{' '}
                                    <Text style={{ color: '#ef4444' }}>Erneut senden</Text>
                                </Text>
                            </Pressable>
                        </VStack>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </Box>
    );
}
