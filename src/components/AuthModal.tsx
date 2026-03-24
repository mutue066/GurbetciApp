import React from 'react';
import {
    Modal,
    Pressable,
    Alert,
} from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { X, Mail, LogIn, UserPlus } from 'lucide-react-native';

interface AuthModalProps {
    /** Ob das Modal sichtbar ist */
    visible: boolean;
    /** Callback beim Schließen */
    onClose: () => void;
    /** Optionaler Kontext-Text z.B. "um Taxis zu melden" */
    actionLabel?: string;
}

/**
 * AuthModal – Anmelde/Registrierungs-Prompt
 *
 * Erscheint wenn ein nicht-eingeloggter Nutzer eine Auth-geschützte
 * Aktion ausführen will. Zeigt Login & Registrierungs-Optionen.
 *
 * TODO: onLogin / onRegister mit Clerk-Navigation verknüpfen
 */
export function AuthModal({ visible, onClose, actionLabel }: AuthModalProps) {

    const handleLogin = () => {
        onClose();
        // TODO: router.push('/auth/login')
        Alert.alert('Coming Soon', 'Login wird in Kürze verfügbar sein.');
    };

    const handleRegister = () => {
        onClose();
        // TODO: router.push('/auth/register')
        Alert.alert('Coming Soon', 'Registrierung wird in Kürze verfügbar sein.');
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            {/* Hintergrund-Overlay */}
            <Pressable
                style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}
                onPress={onClose}
            >
                {/* Modal-Sheet (nicht pressable damit Klick nicht durchgeht) */}
                <Pressable
                    style={{ marginTop: 'auto' }}
                    onPress={(e) => e.stopPropagation()}
                >
                    <Box
                        style={{
                            backgroundColor: '#ffffff',
                            borderTopLeftRadius: 24,
                            borderTopRightRadius: 24,
                            padding: 24,
                            paddingBottom: 40,
                        }}
                    >
                        {/* Drag-Handle */}
                        <Box
                            style={{
                                width: 40,
                                height: 4,
                                backgroundColor: '#e5e7eb',
                                borderRadius: 2,
                                alignSelf: 'center',
                                marginBottom: 20,
                            }}
                        />

                        {/* Close Button */}
                        <Pressable
                            onPress={onClose}
                            style={{ position: 'absolute', top: 20, right: 20 }}
                        >
                            <Box
                                style={{
                                    backgroundColor: '#f3f4f6',
                                    borderRadius: 20,
                                    padding: 6,
                                }}
                            >
                                <X size={18} color="#6b7280" />
                            </Box>
                        </Pressable>

                        <VStack space="lg">
                            {/* Icon + Titel */}
                            <VStack space="sm" style={{ alignItems: 'center' }}>
                                <Box
                                    style={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 32,
                                        backgroundColor: '#fef2f2',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Text style={{ fontSize: 30 }}>🔒</Text>
                                </Box>
                                <Heading size="xl" style={{ textAlign: 'center', color: '#111827' }}>
                                    Anmeldung erforderlich
                                </Heading>
                                <Text
                                    style={{
                                        textAlign: 'center',
                                        color: '#6b7280',
                                        fontSize: 14,
                                        lineHeight: 20,
                                    }}
                                >
                                    {actionLabel
                                        ? `Bitte melde dich an ${actionLabel}.`
                                        : 'Bitte melde dich an um fortzufahren.'
                                    }
                                    {' '}Deine Daten helfen uns, Fake-Meldungen zu verhindern.
                                </Text>
                            </VStack>

                            {/* Vorteile */}
                            <Box
                                style={{
                                    backgroundColor: '#f9fafb',
                                    borderRadius: 12,
                                    padding: 16,
                                }}
                            >
                                <VStack space="sm">
                                    {[
                                        '✅  Meldungen erstellen & Community schützen',
                                        '📋  Deine eigenen Meldungen einsehen',
                                        '🔔  Warnungen in deiner Nähe erhalten',
                                    ].map((benefit) => (
                                        <Text
                                            key={benefit}
                                            style={{ color: '#374151', fontSize: 13 }}
                                        >
                                            {benefit}
                                        </Text>
                                    ))}
                                </VStack>
                            </Box>

                            {/* Buttons */}
                            <VStack space="sm">
                                {/* Login Button */}
                                <Pressable
                                    onPress={handleLogin}
                                    style={{
                                        backgroundColor: '#ef4444',
                                        borderRadius: 12,
                                        paddingVertical: 14,
                                        shadowColor: '#ef4444',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.3,
                                        shadowRadius: 8,
                                        elevation: 4,
                                    }}
                                >
                                    <HStack
                                        style={{ alignItems: 'center', justifyContent: 'center' }}
                                        space="sm"
                                    >
                                        <LogIn size={20} color="#ffffff" />
                                        <Text
                                            style={{
                                                color: '#ffffff',
                                                fontSize: 16,
                                                fontWeight: '700',
                                            }}
                                        >
                                            Anmelden
                                        </Text>
                                    </HStack>
                                </Pressable>

                                {/* Registrieren Button */}
                                <Pressable
                                    onPress={handleRegister}
                                    style={{
                                        backgroundColor: '#ffffff',
                                        borderRadius: 12,
                                        paddingVertical: 14,
                                        borderWidth: 2,
                                        borderColor: '#e5e7eb',
                                    }}
                                >
                                    <HStack
                                        style={{ alignItems: 'center', justifyContent: 'center' }}
                                        space="sm"
                                    >
                                        <UserPlus size={20} color="#374151" />
                                        <Text
                                            style={{
                                                color: '#374151',
                                                fontSize: 16,
                                                fontWeight: '700',
                                            }}
                                        >
                                            Neu registrieren
                                        </Text>
                                    </HStack>
                                </Pressable>

                                {/* Skip */}
                                <Pressable onPress={onClose} style={{ paddingVertical: 8 }}>
                                    <Text
                                        style={{
                                            color: '#9ca3af',
                                            fontSize: 13,
                                            textAlign: 'center',
                                        }}
                                    >
                                        Später anmelden
                                    </Text>
                                </Pressable>
                            </VStack>
                        </VStack>
                    </Box>
                </Pressable>
            </Pressable>
        </Modal>
    );
}
