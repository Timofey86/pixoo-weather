import type { WeatherResponse } from './weather.types.js';
import { config } from '../config/config.js';

export class WeatherService {
    private readonly baseUrl =
        'https://api.open-meteo.com/v1/forecast';
    private cache: WeatherResponse | null = null;
    private cacheExpiresAt = 0;
    private readonly cacheTtl = config.weather.cacheTtlMs;

    constructor(
        private readonly latitude: number,
        private readonly longitude: number,
        private readonly timezone: string = 'Europe/Berlin',
    ) {}

    private async fetchWeather(): Promise<WeatherResponse> {
        const params = new URLSearchParams({
            latitude: String(this.latitude),
            longitude: String(this.longitude),
            timezone: this.timezone,
            current: [
                'temperature_2m',
                'relative_humidity_2m',
                'apparent_temperature',
                'weather_code',
                'wind_speed_10m',
                'is_day',
            ].join(','),
            hourly: [
                'precipitation_probability',
            ].join(','),
            daily: [
                'weather_code',
                'temperature_2m_max',
                'temperature_2m_min',
            ].join(','),
            forecast_days: '5',
        });

        const response = await fetch(
            `${this.baseUrl}?${params}`,
            {
                signal: AbortSignal.timeout(10000),
            },
        );

        if (!response.ok) {
            throw new Error(
                `Weather API error: ${response.status}`,
            );
        }

        return await response.json() as WeatherResponse;
    }

    public async getWeather(): Promise<WeatherResponse> {
        if (this.cache && Date.now() < this.cacheExpiresAt) {
            console.log('[WeatherService] Cache HIT');

            return this.cache;
        }

        console.log('[WeatherService] Cache MISS');

        const weather = await this.fetchWeather();

        this.cache = weather;
        this.cacheExpiresAt = Date.now() + this.cacheTtl;

        return weather;
    }
}