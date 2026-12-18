import 'dotenv/config';
import { PixooClient } from './pixoo/pixoo.client.js';
import {WeatherWidget} from "./widgets/weather.widgets.js";
import { WeatherService } from './weather/weather.service.js';
import { ClassicWeatherWidget } from './widgets/classic-weather.widget.js';

async function main(): Promise<void> {
    const ip = process.env.PIXOO_IP;
    const serverUrl = process.env.WEATHER_SERVER_URL;

    if (!ip || !serverUrl) {
        throw new Error('PIXOO_IP is not configured');
    }

    const pixoo = new PixooClient(ip);
    const weatherService = new WeatherService(
        Number(process.env.WEATHER_LATITUDE),
        Number(process.env.WEATHER_LONGITUDE),
        process.env.WEATHER_TIMEZONE,
    );

    const weather = await weatherService.getWeather();

    console.log(weather.current);
    console.log(weather.daily);

    // const widget = new WeatherWidget(pixoo);
    //
    // await widget.render(serverUrl);

    const widget = new ClassicWeatherWidget(pixoo);
    console.log(
        '[Pixoo Config]',
        await pixoo.getConfig(),
    );
    await widget.render(weather);

    console.log('Weather widget rendered successfully');

}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});