const MARKET_API = 'https://api.marketfiyati.org.tr/api/v2';

export interface DepotInfo {
    depotId: string;
    depotName: string;
    price: number;
    unitPrice: string;
    marketAdi: string;
    longitude: number;
    latitude: number;
}

export interface MarketProduct {
    id: string;
    title: string;
    brand: string;
    imageUrl: string;
    refinedVolumeOrWeight: string;
    productDepotInfoList: DepotInfo[];
}

export interface SearchResult {
    numberOfFound: number;
    searchResultType: number;
    content: MarketProduct[];
}

export const searchPrices = async ({
    keywords,
    latitude,
    longitude,
    distance = 5,
    size = 20,
}: {
    keywords: string;
    latitude: number;
    longitude: number;
    distance?: number;
    size?: number;
}): Promise<SearchResult> => {
    const response = await fetch(`${MARKET_API}/search-by-categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json, text/plain, */*',
            'Accept-Language': 'tr-TR,tr;q=0.9',
            'Origin': 'https://marketfiyati.org.tr',
            'Referer': 'https://marketfiyati.org.tr/',
        },
        body: JSON.stringify({ keywords, latitude, longitude, distance, size }),
    });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
};
