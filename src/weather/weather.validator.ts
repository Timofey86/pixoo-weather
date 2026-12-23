import type {
    WeatherResponse,
    CurrentWeather,
    HourlyWeather,
    DailyWeather,
} from './weather.types.js';

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
}

function isNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
}

function isNumberArray(value: unknown): value is number[] {
    return Array.isArray(value) && value.every(isNumber);
}

function isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) &&
        value.every(item => typeof item === 'string');
}

function isCurrentWeather(data: unknown): data is CurrentWeather {
    return (
        isRecord(data) &&
        typeof data.time === 'string' &&
        isNumber(data.temperature_2m) &&
        isNumber(data.relative_humidity_2m) &&
        isNumber(data.apparent_temperature) &&
        isNumber(data.weather_code) &&
        isNumber(data.wind_speed_10m) &&
        (data.is_day === 0 || data.is_day === 1)
    );
}

function isHourlyWeather(data: unknown): data is HourlyWeather {
    return (
        isRecord(data) &&
        isStringArray(data.time) &&
        Array.isArray(data.precipitation_probability) &&
        data.precipitation_probability.every(
            value => value === null || isNumber(value),
        ) &&
        data.time.length > 0 &&
        data.time.length === data.precipitation_probability.length
    );
}

function isDailyWeather(data: unknown): data is DailyWeather {
    return (
        isRecord(data) &&
        isStringArray(data.time) &&
        isNumberArray(data.weather_code) &&
        isNumberArray(data.temperature_2m_max) &&
        isNumberArray(data.temperature_2m_min) &&
        data.time.length >= 5 &&
        data.time.length === data.weather_code.length &&
        data.time.length === data.temperature_2m_max.length &&
        data.time.length === data.temperature_2m_min.length
    );
}


export function isWeatherResponse(
    data: unknown,
): data is WeatherResponse {
    return (
        isRecord(data) &&
        isNumber(data.latitude) &&
        isNumber(data.longitude) &&
        typeof data.timezone === 'string' &&
        isCurrentWeather(data.current) &&
        isHourlyWeather(data.hourly) &&
        isDailyWeather(data.daily)
    );
}