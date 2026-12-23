import 'dotenv/config'

function readPositiveInteger(name: string, fallback: number) {
    const raw = process.env[name];

    if (raw === undefined) {
        return fallback;
    }

    const value = Number(raw)

    if (!Number.isSafeInteger(value) || value <= 0) {
        throw new Error(`${name} must be a positive integer`)
    }

    return value;
}

export const config = {
    watcher: {
        intervalMs: readPositiveInteger('WATCHER_INTERVAL_SECONDS', 60) * 1000,
    },

    weather: {
        cacheTtlMs: readPositiveInteger('WEATHER_CACHE_TTL_SECONDS', 900) * 1000,
    },

    control: {
        port: readPositiveInteger('CONTROL_PORT', 3001),
    },
} as const