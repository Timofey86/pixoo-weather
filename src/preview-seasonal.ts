import 'dotenv/config'
import {PixooClient} from "./pixoo/pixoo.client.js";
import {WeatherService} from "./weather/weather.service.js";
import {ClassicWeatherWidget} from "./widgets/classic-weather.widget.js";

async function main(): Promise<void> {
    const ip = process.env.PIXOO_IP;
    const latitude = Number(process.env.WEATHER_LATITUDE);
    const longitude = Number(process.env.WEATHER_LONGITUDE);

    if (!ip) {
        throw new Error('PIXOO_IP is not configured');
    }

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        throw new Error('Invalid weather coordinates');
    }

    const pixoo = new PixooClient(ip);

    const weatherService = new WeatherService(
        latitude,
        longitude,
        process.env.WEATHER_TIMEZONE,
    );

    const widget = new ClassicWeatherWidget(pixoo);
    const weather = await weatherService.getWeather();

    const seasons = [
        { month: 1, name: 'Christmas tree' },
        { month: 3, name: 'Tulip' },
        { month: 5, name: 'Butterfly' },
        { month: 7, name: 'Sunflower' },
        { month: 9, name: 'Mushroom' },
        { month: 11, name: 'Pumpkin' },
    ];

    for (const season of seasons) {
        console.log(`[Preview] ${season.name}`);

        const startedAt = Date.now();

        await widget.render(weather, season.month);

        console.log(
            `[Preview] Rendered in ${Date.now() - startedAt}ms`,
        );

        await sleep(20000);
    }

    console.log('[Preview] Restoring current season')

    await widget.render(weather);

    console.log('[Preview] Finished');

}
function sleep(milliseconds: number) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});