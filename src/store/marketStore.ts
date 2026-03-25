import { MarketProduct } from '../services/priceService';

// Einfacher In-Memory Store für die aktuelle Suche
// Wird zwischen comparePrice und [id] Screen geteilt

let _results: MarketProduct[] = [];
let _keyword: string = '';

export const marketStore = {
    setResults: (keyword: string, results: MarketProduct[]) => {
        _keyword = keyword;
        _results = results;
    },
    getResults: (): MarketProduct[] => _results,
    getKeyword: (): string => _keyword,
    getProduct: (id: string): MarketProduct | undefined =>
        _results.find((p) => p.id === id),
};
