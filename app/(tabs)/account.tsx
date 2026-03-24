import React, { useState } from 'react';
import {
    ScrollView,
    TextInput,
    Pressable,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { useUser, useAuth as useClerkAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { LogOut, User, Lock, ChevronRight, Save } from 'lucide-react-native';

// ─── Sektion-Wrapper ─────────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <VStack space="sm">
            <Text style={{ fontSize: 11, fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 4 }}>
                {title}
            </Text>
            <Box style={{ backgroundColor: '#ffffff', borderRadius: 16, overflow: 'hidden' }}>
                {children}
            </Box>
        </VStack>
    );
}

// ─── Bearbeitbares Feld ───────────────────────────────────────────────────────
function EditableField({
    label,
    value,
    onChangeText,
    placeholder,
    prefix,
    secureTextEntry,
    keyboardType,
    autoCapitalize,
}: {
    label: string;
    value: string;
    onChangeText: (t: string) => void;
    placeholder?: string;
    prefix?: string;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address';
    autoCapitalize?: 'none' | 'sentences';
}) {
    return (
        <VStack space="xs" style={{ paddingHorizontal: 16, paddingVertical: 14 }}>
            <Text style={{ fontSize: 11, fontWeight: '600', color: '#9ca3af' }}>{label}</Text>
            <HStack space="xs" style={{ alignItems: 'center' }}>
                {prefix ? <Text style={{ color: '#9ca3af', fontSize: 15 }}>{prefix}</Text> : null}
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#d1d5db"
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType ?? 'default'}
                    autoCapitalize={autoCapitalize ?? 'sentences'}
                    autoCorrect={false}
                    style={{ flex: 1, fontSize: 15, color: '#111827' }}
                />
            </HStack>
        </VStack>
    );
}

function Divider() {
    return <Box style={{ height: 1, backgroundColor: '#f3f4f6', marginHorizontal: 16 }} />;
}

// ─── Nicht-eingeloggter Zustand ───────────────────────────────────────────────
function NotLoggedIn() {
    const router = useRouter();
    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }}>
                <VStack style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 }} space="lg">
                    <Box style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={36} color="#9ca3af" />
                    </Box>
                    <VStack space="xs" style={{ alignItems: 'center' }}>
                        <Heading size="xl" style={{ color: '#111827' }}>Kein Konto</Heading>
                        <Text style={{ color: '#6b7280', textAlign: 'center', fontSize: 14 }}>
                            Melde dich an um dein Profil zu verwalten.
                        </Text>
                    </VStack>
                    <Pressable
                        onPress={() => router.push('/(auth)/login' as any)}
                        style={{ backgroundColor: '#ef4444', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32 }}
                    >
                        <Text style={{ color: '#ffffff', fontWeight: '700', fontSize: 16 }}>Anmelden</Text>
                    </Pressable>
                </VStack>
            </SafeAreaView>
        </Box>
    );
}

// ─── Haupt-Screen ─────────────────────────────────────────────────────────────
export default function AccountScreen() {
    const { user, isLoaded } = useUser();
    const { signOut } = useClerkAuth();

    // Profil-State
    const [displayName, setDisplayName] = useState('');
    const [username, setUsername] = useState('');
    const [profileSaving, setProfileSaving] = useState(false);

    // Passwort-State
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordSaving, setPasswordSaving] = useState(false);

    // Initialisierung: Felder mit aktuellen Werten befüllen
    React.useEffect(() => {
        if (user) {
            setDisplayName(user.firstName ?? '');
            setUsername(user.username ?? '');
        }
    }, [user]);

    if (!isLoaded) return null;
    if (!user) return <NotLoggedIn />;

    // Avatar-Initial aus Anzeigename
    const initial = (user.firstName ?? user.username ?? '?')[0].toUpperCase();
    const email = user.primaryEmailAddress?.emailAddress ?? '';

    // ── Profil speichern ────────────────────────────────────────────────────
    const handleSaveProfile = async () => {
        if (!displayName.trim()) {
            Alert.alert('Fehler', 'Anzeigename darf nicht leer sein.');
            return;
        }
        if (username.trim() && !/^[a-z0-9_]{3,20}$/.test(username.trim())) {
            Alert.alert('Fehler', 'Benutzername: 3–20 Zeichen, nur a–z, 0–9 und _');
            return;
        }

        setProfileSaving(true);
        try {
            await user.update({
                firstName: displayName.trim(),
                username: username.trim().toLowerCase() || undefined,
            });
            Alert.alert('Gespeichert', 'Dein Profil wurde aktualisiert.');
        } catch (err: any) {
            const message = err.errors?.[0]?.message ?? 'Profil konnte nicht gespeichert werden.';
            Alert.alert('Fehler', message);
        } finally {
            setProfileSaving(false);
        }
    };

    // ── Passwort ändern ──────────────────────────────────────────────────────
    const handleChangePassword = async () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            Alert.alert('Fehler', 'Bitte alle Passwort-Felder ausfüllen.');
            return;
        }
        if (newPassword.length < 8) {
            Alert.alert('Fehler', 'Neues Passwort muss mindestens 8 Zeichen haben.');
            return;
        }
        if (newPassword !== confirmPassword) {
            Alert.alert('Fehler', 'Passwörter stimmen nicht überein.');
            return;
        }

        setPasswordSaving(true);
        try {
            await user.updatePassword({ currentPassword, newPassword });
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            Alert.alert('Gespeichert', 'Dein Passwort wurde geändert.');
        } catch (err: any) {
            const message = err.errors?.[0]?.message ?? 'Passwort konnte nicht geändert werden.';
            Alert.alert('Fehler', message);
        } finally {
            setPasswordSaving(false);
        }
    };

    // ── Abmelden ─────────────────────────────────────────────────────────────
    const handleSignOut = () => {
        Alert.alert('Abmelden', 'Möchtest du dich wirklich abmelden?', [
            { text: 'Abbrechen', style: 'cancel' },
            {
                text: 'Abmelden',
                style: 'destructive',
                onPress: () => signOut(),
            },
        ]);
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView
                    contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="xl">

                        {/* Avatar + User-Info */}
                        <VStack space="sm" style={{ alignItems: 'center', paddingVertical: 24 }}>
                            <Box style={{
                                width: 80, height: 80, borderRadius: 40,
                                backgroundColor: '#ef4444',
                                alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Text style={{ color: '#ffffff', fontSize: 32, fontWeight: '800' }}>
                                    {initial}
                                </Text>
                            </Box>
                            <VStack space="xs" style={{ alignItems: 'center' }}>
                                <Heading size="xl" style={{ color: '#111827' }}>
                                    {user.firstName ?? user.username ?? 'Anonym'}
                                </Heading>
                                {user.username ? (
                                    <Text style={{ color: '#6b7280', fontSize: 14 }}>@{user.username}</Text>
                                ) : null}
                                <Text style={{ color: '#9ca3af', fontSize: 13 }}>{email}</Text>
                            </VStack>
                        </VStack>

                        {/* Profil bearbeiten */}
                        <Section title="Profil">
                            <EditableField
                                label="Anzeigename"
                                value={displayName}
                                onChangeText={setDisplayName}
                                placeholder="Dein Name"
                            />
                            <Divider />
                            <EditableField
                                label="Benutzername"
                                value={username}
                                onChangeText={(t) => setUsername(t.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                                placeholder="dein_benutzername"
                                prefix="@"
                                autoCapitalize="none"
                            />
                            <Divider />
                            <Pressable
                                onPress={handleSaveProfile}
                                disabled={profileSaving}
                                style={{ paddingHorizontal: 16, paddingVertical: 14 }}
                            >
                                <HStack style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    <HStack space="sm" style={{ alignItems: 'center' }}>
                                        {profileSaving
                                            ? <ActivityIndicator size="small" color="#ef4444" />
                                            : <Save size={18} color="#ef4444" />
                                        }
                                        <Text style={{ color: '#ef4444', fontSize: 15, fontWeight: '600' }}>
                                            {profileSaving ? 'Wird gespeichert...' : 'Profil speichern'}
                                        </Text>
                                    </HStack>
                                    <ChevronRight size={16} color="#d1d5db" />
                                </HStack>
                            </Pressable>
                        </Section>

                        {/* Passwort ändern */}
                        <Section title="Sicherheit">
                            <EditableField
                                label="Aktuelles Passwort"
                                value={currentPassword}
                                onChangeText={setCurrentPassword}
                                placeholder="••••••••"
                                secureTextEntry
                                autoCapitalize="none"
                            />
                            <Divider />
                            <EditableField
                                label="Neues Passwort"
                                value={newPassword}
                                onChangeText={setNewPassword}
                                placeholder="Mindestens 8 Zeichen"
                                secureTextEntry
                                autoCapitalize="none"
                            />
                            <Divider />
                            <EditableField
                                label="Neues Passwort bestätigen"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                placeholder="Passwort wiederholen"
                                secureTextEntry
                                autoCapitalize="none"
                            />
                            <Divider />
                            <Pressable
                                onPress={handleChangePassword}
                                disabled={passwordSaving}
                                style={{ paddingHorizontal: 16, paddingVertical: 14 }}
                            >
                                <HStack style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    <HStack space="sm" style={{ alignItems: 'center' }}>
                                        {passwordSaving
                                            ? <ActivityIndicator size="small" color="#ef4444" />
                                            : <Lock size={18} color="#ef4444" />
                                        }
                                        <Text style={{ color: '#ef4444', fontSize: 15, fontWeight: '600' }}>
                                            {passwordSaving ? 'Wird gespeichert...' : 'Passwort ändern'}
                                        </Text>
                                    </HStack>
                                    <ChevronRight size={16} color="#d1d5db" />
                                </HStack>
                            </Pressable>
                        </Section>

                        {/* Abmelden */}
                        <Section title="Konto">
                            <Pressable onPress={handleSignOut} style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
                                <HStack space="sm" style={{ alignItems: 'center' }}>
                                    <LogOut size={18} color="#ef4444" />
                                    <Text style={{ color: '#ef4444', fontSize: 15, fontWeight: '600' }}>
                                        Abmelden
                                    </Text>
                                </HStack>
                            </Pressable>
                        </Section>

                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
