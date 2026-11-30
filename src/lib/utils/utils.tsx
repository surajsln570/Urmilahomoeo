import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function formatDate(date: Date | string | number): string {
    const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;

    return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export function formatTime(date: Date | string | number): string {
    if (typeof date === "string" && /^\d{2}:\d{2}(:\d{2})?$/.test(date)) {
        date = `1970-01-01T${date}`;
    }
    const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;
    return d.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}

export function weekdayFromDate(date: Date | string | number): string {
    const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;

    return d.toLocaleDateString("en-US", {
        weekday: "long",
    });
}



export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}