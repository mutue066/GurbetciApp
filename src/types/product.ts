// Product Types für Market Preise Feature

export interface Product {
    id: string;
    name: string;
    nameEn: string; // Für spätere Internationalisierung
    category: ProductCategory;
    description: string;
    image: string; // URL oder Asset Path
    unit: string; // z.B. "1 KG", "500 G", "1 Stück"
}

export interface MarketPrice {
    marketName: string;
    marketLogo?: string;
    price: number; // in TL
    inStock: boolean;
    location: string; // z.B. "İstanbul, Beşiktaş"
    lastUpdated: Date;
}

export interface ProductDetail extends Product {
    prices: MarketPrice[];
    priceHistory: PriceHistoryPoint[];
}

export interface PriceHistoryPoint {
    date: Date;
    price: number;
}

export enum ProductCategory {
    FRUITS = 'fruits',
    VEGETABLES = 'vegetables',
    DAIRY = 'dairy',
    MEAT = 'meat',
    BAKERY = 'bakery',
    BEVERAGES = 'beverages',
    OTHER = 'other',
}

export const ProductCategoryLabels: Record<ProductCategory, { de: string; tr: string; emoji: string }> = {
    [ProductCategory.FRUITS]: { de: 'Obst', tr: 'Meyve', emoji: '🍎' },
    [ProductCategory.VEGETABLES]: { de: 'Gemüse', tr: 'Sebze', emoji: '🥬' },
    [ProductCategory.DAIRY]: { de: 'Milchprodukte', tr: 'Süt Ürünleri', emoji: '🥛' },
    [ProductCategory.MEAT]: { de: 'Fleisch', tr: 'Et', emoji: '🥩' },
    [ProductCategory.BAKERY]: { de: 'Backwaren', tr: 'Ekmek', emoji: '🥖' },
    [ProductCategory.BEVERAGES]: { de: 'Getränke', tr: 'İçecekler', emoji: '🧃' },
    [ProductCategory.OTHER]: { de: 'Sonstiges', tr: 'Diğer', emoji: '📦' },
};
