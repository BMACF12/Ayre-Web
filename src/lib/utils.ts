import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() — Utility para combinar clases de Tailwind de forma segura.
 * Combina clsx (manejo de condicionales) y twMerge (resolución de conflictos Tailwind).
 *
 * @example
 * cn("px-4 py-2", isActive && "bg-ayre-500", "p-8") // Result: "px-4 py-2 bg-ayre-500 p-8" -> twMerge -> "bg-ayre-500 p-8"
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/**
 * Formatea un número como moneda local (ej. para precios de servicios).
 */
export function formatCurrency(
    amount: number,
    locale = "es-PE",
    currency = "PEN"
): string {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 0,
    }).format(amount);
}

/**
 * Capitaliza la primera letra de un string.
 */
export function capitalize(str: string): string {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Trunca un texto a una longitud máxima con elipsis.
 */
export function truncate(str: string, maxLength: number): string {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength).trim() + "…";
}
