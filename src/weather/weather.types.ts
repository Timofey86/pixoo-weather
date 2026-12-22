export interface CurrentWeather {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
}

export interface DailyWeather {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
}

export interface WeatherResponse {
    latitude: number;
    longitude: number;
    timezone: string;
    current: CurrentWeather;
    hourly: HourlyWeather;
    daily: DailyWeather;
}

export interface HourlyWeather {
    time: string[];
    precipitation_probability: (number | null)[];
}