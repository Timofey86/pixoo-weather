import 'dotenv/config';
import { createServer } from 'node:http';
import { WeatherService } from './weather/weather.service.js';

const weatherService = new WeatherService(
    Number(process.env.WEATHER_LATITUDE),
    Number(process.env.WEATHER_LONGITUDE),
    process.env.WEATHER_TIMEZONE,
);

const server = createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'GET' || req.url !== '/temperature') {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Not found' }));
        return;
    }

    try {
        const weather = await weatherService.getWeather();

        const temperature = Math.round(
            weather.current.temperature_2m,
        );

        const data = {
            DispData: `${temperature} C`,
        };

        console.log(new Date().toISOString(), data);

        res.end(JSON.stringify(data));
    } catch (error) {
        console.error(error);

        res.statusCode = 502;
        res.end(JSON.stringify({ DispData: 'N/A' }));
    }
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Weather server started on port 3000');
});