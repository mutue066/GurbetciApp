import React, { useMemo } from 'react';
import { ScrollView, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import {
    ChevronLeft,
    Share2,
    AlertTriangle,
    ExternalLink,
    Calendar,
    BookOpen,
    Lightbulb,
    Link2,
} from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { mockLegalArticles } from '@/src/mocks/legalArticles';
import { LegalCategoryLabels, LegalCategoryColors } from '@/src/enums';

export default function LegalArticleDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    // Artikel finden
    const article = useMemo(() => {
        return mockLegalArticles.find(a => a.id === id);
    }, [id]);

    // Datum formatieren
    const formatDate = (date: Date) => {
        const d = new Date(date);
        return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
    };

    // Fallback
    if (!article) {
        return (
            <Box className="flex-1 bg-gray-50 items-center justify-center">
                <Text style={{ fontSize: 48 }}>📄</Text>
                <Heading size="md" className="text-gray-600 mt-4">
                    Artikel nicht gefunden
                </Heading>
                <Pressable onPress={() => router.back()}>
                    <Text className="text-purple-600 font-bold mt-4">← Zurück</Text>
                </Pressable>
            </Box>
        );
    }

    const categoryLabel = LegalCategoryLabels[article.category];
    const categoryColor = LegalCategoryColors[article.category];

    // Inhalt in Absätze aufteilen
    const contentParagraphs = article.content.split('\n').filter(p => p.trim());

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                {/* Header */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <Heading size="lg" className="text-white" numberOfLines={1} style={{ flex: 1, textAlign: 'center' }}>
                            Artikel
                        </Heading>
                        <Pressable onPress={() => console.log('Share')}>
                            <Share2 color="#ffffff" size={22} />
                        </Pressable>
                    </HStack>
                </Box>

                <ScrollView
                    className="flex-1"
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                >
                    <VStack space="lg">
                        {/* Betrugswarnung Banner */}
                        {article.isFraudWarning && (
                            <Box
                                className="rounded-2xl p-4 border-2"
                                style={{
                                    backgroundColor: '#FEF2F2',
                                    borderColor: '#EF4444',
                                }}
                            >
                                <HStack className="items-center" space="sm">
                                    <AlertTriangle color="#EF4444" size={20} />
                                    <VStack className="flex-1">
                                        <Text className="font-bold" style={{ color: '#991B1B' }}>
                                            Betrugswarnung
                                        </Text>
                                        <Text className="text-xs" style={{ color: '#B91C1C' }}>
                                            Dieser Artikel enthält wichtige Hinweise zum Schutz vor Betrug.
                                        </Text>
                                    </VStack>
                                </HStack>
                            </Box>
                        )}

                        {/* Artikel-Header Card */}
                        <Box className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
                            <VStack space="md">
                                {/* Kategorie Badge */}
                                <HStack className="items-center justify-between">
                                    <Box
                                        className="rounded-full px-3 py-1"
                                        style={{ backgroundColor: categoryColor.bg }}
                                    >
                                        <Text className="text-xs font-bold" style={{ color: categoryColor.text }}>
                                            {categoryLabel.emoji} {categoryLabel.de}
                                        </Text>
                                    </Box>
                                </HStack>

                                {/* Titel */}
                                <Heading size="xl" className="text-gray-900">
                                    {article.title}
                                </Heading>

                                {/* Türkischer Titel */}
                                <Text className="text-gray-500 text-sm italic">
                                    {article.titleTr}
                                </Text>

                                {/* Meta-Infos */}
                                <HStack className="items-center" space="md">
                                    <HStack className="items-center" space="xs">
                                        <Calendar color="#6b7280" size={14} />
                                        <Text className="text-gray-500 text-xs">
                                            {formatDate(article.publishedAt)}
                                        </Text>
                                    </HStack>
                                    <HStack className="items-center" space="xs">
                                        <BookOpen color="#6b7280" size={14} />
                                        <Text className="text-gray-500 text-xs">
                                            {article.source.name}
                                        </Text>
                                    </HStack>
                                </HStack>

                                {/* Zusammenfassung */}
                                <Box
                                    className="rounded-xl p-4"
                                    style={{ backgroundColor: '#F9FAFB' }}
                                >
                                    <Text className="text-gray-700 text-sm leading-5 font-medium">
                                        {article.summary}
                                    </Text>
                                </Box>

                                {/* Tags */}
                                <HStack style={{ flexWrap: 'wrap', gap: 6 }}>
                                    {article.tags.map((tag, index) => (
                                        <Box
                                            key={index}
                                            className="rounded-full px-3 py-1"
                                            style={{ backgroundColor: '#F3F4F6' }}
                                        >
                                            <Text className="text-gray-600 text-xs">
                                                #{tag}
                                            </Text>
                                        </Box>
                                    ))}
                                </HStack>
                            </VStack>
                        </Box>

                        {/* Volltext-Inhalt */}
                        <Box className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
                            <VStack space="sm">
                                {contentParagraphs.map((paragraph, index) => {
                                    const trimmed = paragraph.trim();

                                    // Überschriften erkennen (fett markiert mit **)
                                    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                                        return (
                                            <Heading key={index} size="sm" className="text-gray-900 mt-2">
                                                {trimmed.replace(/\*\*/g, '')}
                                            </Heading>
                                        );
                                    }

                                    // Aufzählungspunkte
                                    if (trimmed.startsWith('- ')) {
                                        return (
                                            <HStack key={index} space="sm" className="ml-2">
                                                <Text className="text-gray-600 text-sm">•</Text>
                                                <Text className="text-gray-700 text-sm leading-5 flex-1">
                                                    {trimmed.substring(2).replace(/\*\*/g, '')}
                                                </Text>
                                            </HStack>
                                        );
                                    }

                                    // Nummerierte Listen
                                    if (/^\d+\.\s/.test(trimmed)) {
                                        return (
                                            <HStack key={index} space="sm" className="ml-2">
                                                <Text className="text-purple-600 text-sm font-bold" style={{ width: 20 }}>
                                                    {trimmed.match(/^\d+/)?.[0]}.
                                                </Text>
                                                <Text className="text-gray-700 text-sm leading-5 flex-1">
                                                    {trimmed.replace(/^\d+\.\s/, '').replace(/\*\*/g, '')}
                                                </Text>
                                            </HStack>
                                        );
                                    }

                                    // Warnungszeilen
                                    if (trimmed.startsWith('⚠️')) {
                                        return (
                                            <Box
                                                key={index}
                                                className="rounded-lg p-3 mt-1"
                                                style={{ backgroundColor: '#FEF2F2' }}
                                            >
                                                <Text className="text-sm leading-5 font-semibold" style={{ color: '#991B1B' }}>
                                                    {trimmed.replace(/\*\*/g, '')}
                                                </Text>
                                            </Box>
                                        );
                                    }

                                    // Normaler Absatz
                                    return (
                                        <Text key={index} className="text-gray-700 text-sm leading-5">
                                            {trimmed.replace(/\*\*/g, '')}
                                        </Text>
                                    );
                                })}
                            </VStack>
                        </Box>

                        {/* E-Devlet Tipp */}
                        {article.eDevletTip && (
                            <Box
                                className="rounded-2xl p-5 border-2"
                                style={{
                                    backgroundColor: '#EFF6FF',
                                    borderColor: '#3B82F6',
                                }}
                            >
                                <HStack space="sm">
                                    <Box
                                        className="rounded-xl p-2"
                                        style={{ backgroundColor: '#3B82F6' }}
                                    >
                                        <Lightbulb color="#ffffff" size={20} />
                                    </Box>
                                    <VStack className="flex-1" space="xs">
                                        <Heading size="sm" style={{ color: '#1E40AF' }}>
                                            💡 E-Devlet Tipp
                                        </Heading>
                                        <Text className="text-sm leading-5" style={{ color: '#1E3A8A' }}>
                                            {article.eDevletTip}
                                        </Text>
                                    </VStack>
                                </HStack>
                            </Box>
                        )}

                        {/* Originalquelle + Disclaimer */}
                        <VStack space="md">
                            {/* Quelle Link */}
                            <Pressable
                                onPress={() => Linking.openURL(article.sourceUrl)}
                            >
                                <Box
                                    className="rounded-2xl p-4 border"
                                    style={{
                                        backgroundColor: '#F5F3FF',
                                        borderColor: '#7C3AED',
                                    }}
                                >
                                    <HStack className="items-center justify-between">
                                        <HStack className="items-center flex-1" space="sm">
                                            <Link2 color="#7C3AED" size={18} />
                                            <VStack className="flex-1">
                                                <Text className="text-sm font-bold" style={{ color: '#7C3AED' }}>
                                                    Originalquelle aufrufen
                                                </Text>
                                                <Text className="text-xs text-gray-500" numberOfLines={1}>
                                                    {article.source.name} – {article.sourceUrl}
                                                </Text>
                                            </VStack>
                                        </HStack>
                                        <ExternalLink color="#7C3AED" size={16} />
                                    </HStack>
                                </Box>
                            </Pressable>

                            {/* Disclaimer */}
                            <Box
                                className="rounded-xl p-4 border"
                                style={{
                                    backgroundColor: 'rgba(251, 146, 60, 0.08)',
                                    borderColor: '#fb923c',
                                }}
                            >
                                <HStack space="sm">
                                    <Text style={{ fontSize: 16 }}>⚖️</Text>
                                    <VStack className="flex-1" space="xs">
                                        <Text className="text-orange-900 text-xs font-bold">
                                            Rechtlicher Hinweis
                                        </Text>
                                        <Text className="text-orange-800 text-xs leading-4">
                                            Diese Informationen dienen nur zur allgemeinen Orientierung und stellen
                                            keine Rechtsberatung dar. Für verbindliche Auskünfte wende dich an
                                            einen Rechtsanwalt oder die zuständige Behörde.
                                        </Text>
                                    </VStack>
                                </HStack>
                            </Box>
                        </VStack>

                        {/* Spacer */}
                        <Box style={{ height: 20 }} />
                    </VStack>
                </ScrollView>
            </SafeAreaView>
        </Box>
    );
}
