import 'dotenv/config';
import { PixooClient } from './pixoo/pixoo.client.js';
import { WeatherService } from './weather/weather.service.js';
import { ClassicWeatherWidget } from './widgets/classic-weather.widget.js';
import { setTimeout as sleep } from 'node:timers/promises';
import { config } from './config/config.js';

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

    console.log(`[Watcher] Started (interval: ${config.watcher.intervalMs / 1000}s)`);

    const controller = new AbortController();

    const shutdown = () => {
        console.log('[Watcher] Stopping...');
        controller.abort();
    };

    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);

    while (!controller.signal.aborted) {
        const startedAt = Date.now();

        try {
            const picId = await pixoo.getGifId();

            console.log(`[Watcher] Pixoo PicId: ${picId}`);

            if (picId === 1) {
                console.log('[Watcher] Possible Pixoo restart detected');
                widget.invalidateCache();
            }

            console.log('[Watcher] Fetching weather...');
            const weather = await weatherService.getWeather();

            if (controller.signal.aborted) break;

            await widget.render(weather);

            console.log(
                `[Watcher] Updated successfully at ${new Date().toLocaleTimeString('de-DE')}`,
            );
        } catch (error) {
            widget.invalidateCache();
            console.error('[Watcher] Update failed:', error);
        }

        if (controller.signal.aborted) break;

        const elapsed = Date.now() - startedAt;
        const remaining = Math.max(0,config.watcher.intervalMs - elapsed);

        try {
            await sleep(remaining, undefined, {
                signal: controller.signal,
            });
        } catch (error) {
            if (!controller.signal.aborted) {
                throw error;
            }
        }
    }

    console.log('[Watcher] Stopped');
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});