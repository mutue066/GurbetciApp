import { useState, useEffect } from "react";
import { Currency, ExchangeRateResponse } from "@/src/types/currency";
import { getHomeCurrency } from "@/src/hooks/useOnboarding";

export function useCurrencyConverter() {
    const [fromCurrency, setFromCurrency] = useState<Currency>("EUR");

    useEffect(() => {
        getHomeCurrency().then((saved) => setFromCurrency(saved as Currency));
    }, []);
    const [toCurrency, setToCurrency] = useState<Currency>("TRY");
    const [exchangeRate, setExchangeRate] = useState<number | null>(null);
    const [isLoadingRate, setIsLoadingRate] = useState(false);
    const [pricePerItem, setPricePerItem] = useState("1");
    const [quantity, setQuantity] = useState(1);

    const totalInOriginal = parseFloat((pricePerItem || "0").replace(",", ".")) * quantity;
    const totalConverted =
        exchangeRate !== null ? totalInOriginal * exchangeRate : 0;

    const fetchExchangeRate = async () => {
        setIsLoadingRate(true);
        try {
            const apiKey = process.env.EXPO_PUBLIC_EXCHANGE_RATE_KEY;
            const response = await fetch(
                `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${fromCurrency}`
            );
            const data: ExchangeRateResponse = await response.json();
            if (data.result === "success") {
                setExchangeRate(data.conversion_rates[toCurrency]);
            }
        } catch (error) {
            console.error("Failed to fetch exchange rate:", error);
        } finally {
            setIsLoadingRate(false);
        }
    };

    useEffect(() => {
        fetchExchangeRate();
    }, [fromCurrency, toCurrency]);

    const swapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const selectFromCurrency = (currency: Currency) => {
        if (currency === toCurrency) setToCurrency(fromCurrency);
        setFromCurrency(currency);
    };

    const selectToCurrency = (currency: Currency) => {
        if (currency === fromCurrency) setFromCurrency(toCurrency);
        setToCurrency(currency);
    };

    const incrementQuantity = () => setQuantity((q) => q + 1);
    const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

    return {
        fromCurrency,
        toCurrency,
        exchangeRate,
        isLoadingRate,
        pricePerItem,
        setPricePerItem,
        quantity,
        incrementQuantity,
        decrementQuantity,
        totalInOriginal,
        totalConverted,
        swapCurrencies,
        selectFromCurrency,
        selectToCurrency,
        refreshRate: fetchExchangeRate,
    };
}
