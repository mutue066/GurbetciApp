import { MarketProduct } from '../services/priceService';

// Mock-Daten im echten API-Format (marketfiyati.org.tr / Cimri)
// Wird verwendet bis ein echter API-Zugang vorhanden ist
// Standort: Istanbul Besiktas (~41.04, 29.00)

export const MOCK_MARKET_PRODUCTS: MarketProduct[] = [
    {
        id: 'mock-ekmek-001',
        title: 'Ekmek',
        brand: 'Fırın',
        imageUrl: '',
        refinedVolumeOrWeight: '350 g',
        productDepotInfoList: [
            { depotId: 'bim-besiktas', depotName: 'BİM Beşiktaş', price: 3.50, unitPrice: '3,50 ₺/adet', marketAdi: 'bim', longitude: 29.005, latitude: 41.043 },
            { depotId: 'a101-besiktas', depotName: 'A101 Beşiktaş', price: 3.75, unitPrice: '3,75 ₺/adet', marketAdi: 'a101', longitude: 29.007, latitude: 41.044 },
            { depotId: 'sok-besiktas', depotName: 'ŞOK Beşiktaş', price: 3.60, unitPrice: '3,60 ₺/adet', marketAdi: 'sok', longitude: 29.003, latitude: 41.042 },
            { depotId: 'migros-besiktas', depotName: 'Migros Beşiktaş', price: 4.20, unitPrice: '4,20 ₺/adet', marketAdi: 'migros', longitude: 29.010, latitude: 41.045 },
        ],
    },
    {
        id: 'mock-domates-001',
        title: 'Domates',
        brand: 'Markasız',
        imageUrl: '',
        refinedVolumeOrWeight: '1 kg',
        productDepotInfoList: [
            { depotId: 'a101-besiktas', depotName: 'A101 Beşiktaş', price: 12.90, unitPrice: '12,90 ₺/kg', marketAdi: 'a101', longitude: 29.007, latitude: 41.044 },
            { depotId: 'bim-besiktas', depotName: 'BİM Beşiktaş', price: 13.50, unitPrice: '13,50 ₺/kg', marketAdi: 'bim', longitude: 29.005, latitude: 41.043 },
            { depotId: 'sok-besiktas', depotName: 'ŞOK Beşiktaş', price: 13.00, unitPrice: '13,00 ₺/kg', marketAdi: 'sok', longitude: 29.003, latitude: 41.042 },
            { depotId: 'migros-besiktas', depotName: 'Migros Beşiktaş', price: 14.90, unitPrice: '14,90 ₺/kg', marketAdi: 'migros', longitude: 29.010, latitude: 41.045 },
            { depotId: 'carrefour-besiktas', depotName: 'CarrefourSA Beşiktaş', price: 15.00, unitPrice: '15,00 ₺/kg', marketAdi: 'carrefour', longitude: 29.008, latitude: 41.041 },
        ],
    },
    {
        id: 'mock-patates-001',
        title: 'Patates',
        brand: 'Markasız',
        imageUrl: '',
        refinedVolumeOrWeight: '1 kg',
        productDepotInfoList: [
            { depotId: 'bim-besiktas', depotName: 'BİM Beşiktaş', price: 8.90, unitPrice: '8,90 ₺/kg', marketAdi: 'bim', longitude: 29.005, latitude: 41.043 },
            { depotId: 'a101-besiktas', depotName: 'A101 Beşiktaş', price: 9.50, unitPrice: '9,50 ₺/kg', marketAdi: 'a101', longitude: 29.007, latitude: 41.044 },
            { depotId: 'migros-besiktas', depotName: 'Migros Beşiktaş', price: 10.90, unitPrice: '10,90 ₺/kg', marketAdi: 'migros', longitude: 29.010, latitude: 41.045 },
            { depotId: 'carrefour-besiktas', depotName: 'CarrefourSA Beşiktaş', price: 9.90, unitPrice: '9,90 ₺/kg', marketAdi: 'carrefour', longitude: 29.008, latitude: 41.041 },
        ],
    },
    {
        id: 'mock-sut-001',
        title: 'Süt',
        brand: 'Sek',
        imageUrl: '',
        refinedVolumeOrWeight: '1 L',
        productDepotInfoList: [
            { depotId: 'migros-besiktas', depotName: 'Migros Beşiktaş', price: 22.90, unitPrice: '22,90 ₺/L', marketAdi: 'migros', longitude: 29.010, latitude: 41.045 },
            { depotId: 'a101-besiktas', depotName: 'A101 Beşiktaş', price: 21.50, unitPrice: '21,50 ₺/L', marketAdi: 'a101', longitude: 29.007, latitude: 41.044 },
            { depotId: 'bim-besiktas', depotName: 'BİM Beşiktaş', price: 20.90, unitPrice: '20,90 ₺/L', marketAdi: 'bim', longitude: 29.005, latitude: 41.043 },
            { depotId: 'carrefour-besiktas', depotName: 'CarrefourSA Beşiktaş', price: 23.50, unitPrice: '23,50 ₺/L', marketAdi: 'carrefour', longitude: 29.008, latitude: 41.041 },
        ],
    },
    {
        id: 'mock-yumurta-001',
        title: 'Yumurta',
        brand: 'Köy',
        imageUrl: '',
        refinedVolumeOrWeight: '10 adet',
        productDepotInfoList: [
            { depotId: 'bim-besiktas', depotName: 'BİM Beşiktaş', price: 32.90, unitPrice: '32,90 ₺/10 adet', marketAdi: 'bim', longitude: 29.005, latitude: 41.043 },
            { depotId: 'a101-besiktas', depotName: 'A101 Beşiktaş', price: 34.00, unitPrice: '34,00 ₺/10 adet', marketAdi: 'a101', longitude: 29.007, latitude: 41.044 },
            { depotId: 'sok-besiktas', depotName: 'ŞOK Beşiktaş', price: 33.50, unitPrice: '33,50 ₺/10 adet', marketAdi: 'sok', longitude: 29.003, latitude: 41.042 },
            { depotId: 'migros-besiktas', depotName: 'Migros Beşiktaş', price: 36.90, unitPrice: '36,90 ₺/10 adet', marketAdi: 'migros', longitude: 29.010, latitude: 41.045 },
        ],
    },
    {
        id: 'mock-zeytin-001',
        title: 'Sele Zeytin',
        brand: 'Tariş',
        imageUrl: '',
        refinedVolumeOrWeight: '500 g',
        productDepotInfoList: [
            { depotId: 'migros-besiktas', depotName: 'Migros Beşiktaş', price: 89.90, unitPrice: '89,90 ₺/500g', marketAdi: 'migros', longitude: 29.010, latitude: 41.045 },
            { depotId: 'carrefour-besiktas', depotName: 'CarrefourSA Beşiktaş', price: 84.50, unitPrice: '84,50 ₺/500g', marketAdi: 'carrefour', longitude: 29.008, latitude: 41.041 },
            { depotId: 'a101-besiktas', depotName: 'A101 Beşiktaş', price: 79.90, unitPrice: '79,90 ₺/500g', marketAdi: 'a101', longitude: 29.007, latitude: 41.044 },
        ],
    },
];

export const getMockResults = (keyword: string): MarketProduct[] => {
    const q = keyword.toLowerCase().trim();
    if (!q) return MOCK_MARKET_PRODUCTS;
    return MOCK_MARKET_PRODUCTS.filter(
        (p) =>
            p.title.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q)
    );
};
