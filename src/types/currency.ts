export type Currency = "EUR" | "TRY" | "CHF" | "USD" | "AED" | "QAR";

export interface CurrencyInfo {
    label: string;
    region: string;
    color: string;
}

export interface ExchangeRateResponse {
    result: "success" | "error";
    conversion_rates: Record<string, number>;
}
