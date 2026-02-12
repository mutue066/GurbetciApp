// Mock-Daten für Produkte und Preise
import { Product, ProductDetail, ProductCategory, MarketPrice, PriceHistoryPoint } from '../types/product';

// Helper: Generiere Preisverlauf für die letzten 30 Tage
const generatePriceHistory = (basePrice: number, volatility: number = 2): PriceHistoryPoint[] => {
    const history: PriceHistoryPoint[] = [];
    const today = new Date();

    for (let i = 30; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        // Zufällige Preisschwankung
        const randomChange = (Math.random() - 0.5) * volatility;
        const price = Math.max(basePrice + randomChange, basePrice * 0.8);

        history.push({
            date,
            price: Math.round(price * 100) / 100,
        });
    }

    return history;
};

// Mock-Produkte (Übersicht)
export const MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Kırmızı Elma',
        nameEn: 'Red Apple',
        category: ProductCategory.FRUITS,
        description: '1 KG • Organik Bahçe',
        image: '🍎',
        unit: '1 KG',
    },
    {
        id: '2',
        name: 'Domates',
        nameEn: 'Tomato',
        category: ProductCategory.VEGETABLES,
        description: '1 KG • Frisch',
        image: '🍅',
        unit: '1 KG',
    },
    {
        id: '3',
        name: 'Salatalık',
        nameEn: 'Cucumber',
        category: ProductCategory.VEGETABLES,
        description: '1 KG • Organisch',
        image: '🥒',
        unit: '1 KG',
    },
];

// Detaillierte Produktdaten mit Preisen
export const MOCK_PRODUCT_DETAILS: Record<string, ProductDetail> = {
    '1': {
        ...MOCK_PRODUCTS[0],
        prices: [
            {
                marketName: 'A101',
                price: 18.50,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 5 * 60 * 1000), // 5 min ago
            },
            {
                marketName: 'BIM',
                price: 19.00,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 10 * 60 * 1000),
            },
            {
                marketName: 'Migros',
                price: 21.90,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 15 * 60 * 1000),
            },
            {
                marketName: 'CarrefourSA',
                price: 22.50,
                inStock: false,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 30 * 60 * 1000),
            },
            {
                marketName: 'Şok',
                price: 20.00,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 20 * 60 * 1000),
            },
        ],
        priceHistory: generatePriceHistory(19.5, 2),
    },
    '2': {
        ...MOCK_PRODUCTS[1],
        prices: [
            {
                marketName: 'A101',
                price: 12.90,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 5 * 60 * 1000),
            },
            {
                marketName: 'BIM',
                price: 13.50,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 8 * 60 * 1000),
            },
            {
                marketName: 'Migros',
                price: 14.90,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 12 * 60 * 1000),
            },
            {
                marketName: 'CarrefourSA',
                price: 15.00,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 18 * 60 * 1000),
            },
            {
                marketName: 'Şok',
                price: 13.00,
                inStock: false,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 25 * 60 * 1000),
            },
        ],
        priceHistory: generatePriceHistory(13.8, 1.5),
    },
    '3': {
        ...MOCK_PRODUCTS[2],
        prices: [
            {
                marketName: 'A101',
                price: 8.90,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 5 * 60 * 1000),
            },
            {
                marketName: 'BIM',
                price: 9.50,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 10 * 60 * 1000),
            },
            {
                marketName: 'Migros',
                price: 10.90,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 15 * 60 * 1000),
            },
            {
                marketName: 'CarrefourSA',
                price: 11.00,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 20 * 60 * 1000),
            },
            {
                marketName: 'Şok',
                price: 9.00,
                inStock: true,
                location: 'İstanbul, Beşiktaş',
                lastUpdated: new Date(Date.now() - 12 * 60 * 1000),
            },
        ],
        priceHistory: generatePriceHistory(9.5, 1),
    },
};
