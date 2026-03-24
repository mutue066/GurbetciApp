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
import { useSignIn } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Mail, Lock, ChevronLeft, Eye, EyeOff } from 'lucide-react-native';

export default function LoginScreen() {
    const router = useRouter();
    const { signIn, setActive, isLoaded } = useSignIn();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (!isLoaded) return;

        if (!email.trim() || !password.trim()) {
            Alert.alert('Fehler', 'Bitte E-Mail und Passwort eingeben.');
            return;
        }

        setIsLoading(true);
        try {
            const result = await signIn.create({
                identifier: email.trim().toLowerCase(),
                password,
            });

            if (result.status === 'complete') {
                await setActive({ session: result.createdSessionId });
                router.replace('/(tabs)' as any);
            } else if (result.status === 'needs_second_factor') {
                Alert.alert(
                    '2FA aktiviert',
                    'Dein Konto hat Zwei-Faktor-Authentifizierung aktiviert. Bitte deaktiviere 2FA in deinen Konto-Einstellungen und versuche es erneut.'
                );
            } else {
                Alert.alert('Fehler', 'Anmeldung unvollständig. Bitte versuche es erneut.');
            }
        } catch (err: any) {
            const message = err.errors?.[0]?.message ?? 'Anmeldung fehlgeschlagen.';
            Alert.alert('Fehler', message);
        } finally {
            setIsLoading(false);
        }
    };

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
                        {/* Back Button */}
                        <Pressable onPress={() => router.back()} style={{ marginBottom: 32 }}>
                            <HStack space="xs" style={{ alignItems: 'center' }}>
                                <ChevronLeft size={20} color="#9ca3af" />
                                <Text style={{ color: '#9ca3af', fontSize: 14 }}>Zurück</Text>
                            </HStack>
                        </Pressable>

                        {/* Header */}
                        <VStack space="sm" style={{ marginBottom: 40 }}>
                            <Text style={{ fontSize: 40 }}>👋</Text>
                            <Heading
                                size="2xl"
                                style={{ color: '#ffffff', fontWeight: '800' }}
                            >
                                Willkommen zurück
                            </Heading>
                            <Text style={{ color: '#6b7280', fontSize: 15 }}>
                                Melde dich an um Meldungen zu erstellen und die Community zu schützen.
                            </Text>
                        </VStack>

                        {/* Form */}
                        <VStack space="md" style={{ marginBottom: 24 }}>
                            {/* E-Mail */}
                            <VStack space="xs">
                                <Text style={{ color: '#d1d5db', fontSize: 13, fontWeight: '600' }}>
                                    E-Mail oder Benutzername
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
                                        placeholder="deine@email.com oder @benutzername"
                                        placeholderTextColor="#4b5563"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        style={{
                                            flex: 1,
                                            color: '#ffffff',
                                            fontSize: 15,
                                        }}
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
                                        placeholder="••••••••"
                                        placeholderTextColor="#4b5563"
                                        secureTextEntry={!showPassword}
                                        style={{
                                            flex: 1,
                                            color: '#ffffff',
                                            fontSize: 15,
                                        }}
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

                        {/* Login Button */}
                        <Pressable
                            onPress={handleLogin}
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
                                        Wird angemeldet...
                                    </Text>
                                </HStack>
                            ) : (
                                <Text style={{
                                    color: '#ffffff',
                                    fontSize: 17,
                                    fontWeight: '700',
                                    textAlign: 'center',
                                }}>
                                    Anmelden
                                </Text>
                            )}
                        </Pressable>

                        {/* Register Link */}
                        <HStack style={{ justifyContent: 'center' }} space="xs">
                            <Text style={{ color: '#6b7280', fontSize: 14 }}>
                                Noch kein Konto?
                            </Text>
                            <Pressable onPress={() => router.replace('/(auth)/register' as any)}>
                                <Text style={{ color: '#ef4444', fontSize: 14, fontWeight: '700' }}>
                                    Registrieren
                                </Text>
                            </Pressable>
                        </HStack>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </Box>
    );
}
