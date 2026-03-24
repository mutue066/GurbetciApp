import { Currency, CurrencyInfo } from "@/src/types/currency";

export const CURRENCIES: Record<Currency, CurrencyInfo> = {
    EUR: { label: "Euro",          region: "EU", color: "#457FCA" },
    TRY: { label: "Türk Lirası",   region: "TR", color: "#e11d48" },
    CHF: { label: "Schweizer Fr.", region: "CH", color: "#c0392b" },
    USD: { label: "US-Dollar",     region: "US", color: "#16a34a" },
    AED: { label: "Dirham",        region: "AE", color: "#009B4E" },
    QAR: { label: "Riyal",         region: "QA", color: "#8B1A4A" },
};

export const CURRENCY_LIST = Object.entries(CURRENCIES) as [Currency, CurrencyInfo][];
