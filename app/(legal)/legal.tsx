import React, { useState, useMemo } from 'react';
import { ScrollView, Pressable, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ChevronLeft, Search, AlertTriangle, ExternalLink, Calendar, BookOpen } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { mockLegalArticles } from '@/src/mocks/legalArticles';
import { LegalCategory, LegalCategoryLabels, LegalCategoryColors } from '@/src/enums';
import { LegalArticle } from '@/src/types/legalArticle';

const ALL_CATEGORIES = Object.values(LegalCategory);

export default function LegalOverviewScreen() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState<LegalCategory>(LegalCategory.ALL);
    const [searchQuery, setSearchQuery] = useState('');

    // Filtern & Suchen
    const filteredArticles = useMemo(() => {
        let articles = mockLegalArticles;

        // Kategorie-Filter
        if (selectedCategory !== LegalCategory.ALL) {
            articles = articles.filter(a => a.category === selectedCategory);
        }

        // Suchfilter
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            articles = articles.filter(a =>
                a.title.toLowerCase().includes(q) ||
                a.summary.toLowerCase().includes(q) ||
                a.tags.some(tag => tag.toLowerCase().includes(q))
            );
        }

        // Betrugs-Warnungen zuerst
        return articles.sort((a, b) => {
            if (a.isFraudWarning && !b.isFraudWarning) return -1;
            if (!a.isFraudWarning && b.isFraudWarning) return 1;
            return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        });
    }, [selectedCategory, searchQuery]);

    // Datum formatieren
    const formatDate = (date: Date) => {
        const d = new Date(date);
        return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
    };

    // Artikel-Card rendern
    const renderArticleCard = ({ item }: { item: LegalArticle }) => {
        const categoryLabel = LegalCategoryLabels[item.category];
        const categoryColor = LegalCategoryColors[item.category];

        return (
            <Pressable onPress={() => router.push(`/(legal)/${item.id}`)}>
                <Box
                    className="rounded-2xl p-4 mb-3 border"
                    style={{
                        backgroundColor: '#ffffff',
                        borderColor: item.isFraudWarning ? '#EF4444' : '#e5e7eb',
                        borderWidth: item.isFraudWarning ? 2 : 1,
                        borderLeftWidth: item.isFraudWarning ? 4 : 1,
                        borderLeftColor: item.isFraudWarning ? '#EF4444' : '#e5e7eb',
                    }}
                >
                    <VStack space="sm">
                        {/* Betrugswarnung Badge */}
                        {item.isFraudWarning && (
                            <HStack className="items-center" space="xs">
                                <AlertTriangle color="#EF4444" size={14} />
                                <Text className="text-xs font-bold" style={{ color: '#EF4444' }}>
                                    BETRUGSWARNUNG
                                </Text>
                            </HStack>
                        )}

                        {/* Kategorie Badge + Datum */}
                        <HStack className="items-center justify-between">
                            <Box
                                className="rounded-full px-3 py-1"
                                style={{ backgroundColor: categoryColor.bg }}
                            >
                                <Text className="text-xs font-bold" style={{ color: categoryColor.text }}>
                                    {categoryLabel.emoji} {categoryLabel.de}
                                </Text>
                            </Box>
                            <HStack className="items-center" space="xs">
                                <Calendar color="#9ca3af" size={12} />
                                <Text className="text-xs text-gray-400">
                                    {formatDate(item.publishedAt)}
                                </Text>
                            </HStack>
                        </HStack>

                        {/* Titel */}
                        <Heading size="sm" className="text-gray-900">
                            {item.title}
                        </Heading>

                        {/* Zusammenfassung */}
                        <Text className="text-gray-600 text-sm" numberOfLines={3}>
                            {item.summary}
                        </Text>

                        {/* Quelle */}
                        <HStack className="items-center justify-between mt-1">
                            <HStack className="items-center" space="xs">
                                <BookOpen color="#9ca3af" size={12} />
                                <Text className="text-xs text-gray-400">
                                    {item.source.name}
                                </Text>
                            </HStack>
                            <HStack className="items-center" space="xs">
                                <ExternalLink color="#7c3aed" size={12} />
                                <Text className="text-xs font-semibold" style={{ color: '#7c3aed' }}>
                                    Weiterlesen
                                </Text>
                            </HStack>
                        </HStack>

                        {/* E-Devlet Tipp Indikator */}
                        {item.eDevletTip && (
                            <Box
                                className="rounded-lg px-3 py-2 mt-1"
                                style={{ backgroundColor: '#EFF6FF' }}
                            >
                                <HStack className="items-center" space="xs">
                                    <Text style={{ fontSize: 12 }}>💡</Text>
                                    <Text className="text-xs font-semibold" style={{ color: '#1D4ED8' }}>
                                        E-Devlet Tipp verfügbar
                                    </Text>
                                </HStack>
                            </Box>
                        )}
                    </VStack>
                </Box>
            </Pressable>
        );
    };

    return (
        <Box className="flex-1 bg-gray-50">
            <SafeAreaView style={{ flex: 1 }} edges={['top']}>
                {/* Header */}
                <Box className="bg-gray-900 px-4 py-4">
                    <HStack className="items-center justify-between">
                        <Pressable onPress={() => router.back()}>
                            <ChevronLeft color="#ffffff" size={28} />
                        </Pressable>
                        <VStack className="items-center">
                            <Heading size="xl" className="text-white">
                                Rechts-Radar
                            </Heading>
                            <Text className="text-gray-400 text-xs">
                                Offizielle Infos & Warnungen
                            </Text>
                        </VStack>
                        <Box style={{ width: 28 }} />
                    </HStack>
                </Box>

                {/* Suchleiste */}
                <Box className="px-4 py-3 bg-white border-b border-gray-200">
                    <HStack
                        className="items-center rounded-xl px-4"
                        style={{ backgroundColor: '#f3f4f6', height: 44 }}
                    >
                        <Search color="#9ca3af" size={18} />
                        <TextInput
                            placeholder="Suche nach Themen, z.B. Zoll, Tapu..."
                            placeholderTextColor="#9ca3af"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            style={{
                                flex: 1,
                                marginLeft: 10,
                                fontSize: 14,
                                color: '#111827',
                            }}
                        />
                    </HStack>
                </Box>

                {/* Kategorie Chips */}
                <Box className="bg-white border-b border-gray-200">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 8 }}
                    >
                        {ALL_CATEGORIES.map((cat) => {
                            const isSelected = selectedCategory === cat;
                            const label = LegalCategoryLabels[cat];
                            const colors = LegalCategoryColors[cat];

                            return (
                                <Pressable key={cat} onPress={() => setSelectedCategory(cat)}>
                                    <Box
                                        className="rounded-full px-4 py-2 border"
                                        style={{
                                            backgroundColor: isSelected ? colors.bg : '#ffffff',
                                            borderColor: isSelected ? colors.bg : '#d1d5db',
                                        }}
                                    >
                                        <Text
                                            className="text-sm font-semibold"
                                            style={{
                                                color: isSelected ? colors.text : '#6b7280',
                                            }}
                                        >
                                            {label.emoji} {label.de}
                                        </Text>
                                    </Box>
                                </Pressable>
                            );
                        })}
                    </ScrollView>
                </Box>

                {/* Artikel-Anzahl */}
                <Box className="px-4 pt-3 pb-1">
                    <HStack className="items-center justify-between">
                        <Text className="text-gray-500 text-sm">
                            {filteredArticles.length} {filteredArticles.length === 1 ? 'Artikel' : 'Artikel'} gefunden
                        </Text>
                        {filteredArticles.filter(a => a.isFraudWarning).length > 0 && (
                            <HStack className="items-center" space="xs">
                                <AlertTriangle color="#EF4444" size={14} />
                                <Text className="text-xs font-bold" style={{ color: '#EF4444' }}>
                                    {filteredArticles.filter(a => a.isFraudWarning).length} Warnungen
                                </Text>
                            </HStack>
                        )}
                    </HStack>
                </Box>

                {/* Artikel-Liste */}
                <FlatList
                    data={filteredArticles}
                    keyExtractor={(item) => item.id}
                    renderItem={renderArticleCard}
                    contentContainerStyle={{ padding: 16, paddingTop: 8 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Box className="items-center justify-center py-12">
                            <Text style={{ fontSize: 48 }}>🔍</Text>
                            <Heading size="md" className="text-gray-600 mt-4">
                                Keine Artikel gefunden
                            </Heading>
                            <Text className="text-gray-400 text-sm mt-2 text-center">
                                Versuche einen anderen Suchbegriff oder wähle eine andere Kategorie.
                            </Text>
                        </Box>
                    }
                />
            </SafeAreaView>
        </Box>
    );
}
