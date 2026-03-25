import { useState, useEffect, useCallback } from 'react';
import * as SecureStore from 'expo-secure-store';

const STORAGE_KEY = 'market_search_history';
const MAX_ITEMS = 8;

export const useSearchHistory = () => {
    const [history, setHistory] = useState<string[]>([]);

    useEffect(() => {
        SecureStore.getItemAsync(STORAGE_KEY).then((raw) => {
            if (raw) setHistory(JSON.parse(raw));
        });
    }, []);

    const addToHistory = useCallback(async (term: string) => {
        const trimmed = term.trim();
        if (!trimmed) return;

        const updated = [trimmed, ...history.filter((h) => h !== trimmed)].slice(0, MAX_ITEMS);
        setHistory(updated);
        await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(updated));
    }, [history]);

    const removeFromHistory = useCallback(async (term: string) => {
        const updated = history.filter((h) => h !== term);
        setHistory(updated);
        await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(updated));
    }, [history]);

    const clearHistory = useCallback(async () => {
        setHistory([]);
        await SecureStore.deleteItemAsync(STORAGE_KEY);
    }, []);

    return { history, addToHistory, removeFromHistory, clearHistory };
};
