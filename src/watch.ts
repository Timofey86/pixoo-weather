import 'dotenv/config';
import { PixooClient } from './pixoo/pixoo.client.js';
import { WeatherService } from './weather/weather.service.js';
import { ClassicWeatherWidget } from './widgets/classic-weather.widget.js';
import { setTimeout as sleep } from 'node:timers/promises';
import { config } from './config/config.js';
import { createControlServer } from './watcher/control.server.js';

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

    let active = true;
    let forceRender = false;
    let wakeController = new AbortController();

    const wakeUp = () => {
        wakeController.abort();
    };

    const controlServer = createControlServer({
        start: () => {
            active = true;
            forceRender = true;

            console.log('[Watcher] Resumed');

            wakeUp();
        },

        stop: () => {
            active = false;

            console.log('[Watcher] Paused');

            wakeUp();
        },

        isActive: () => active,
    }, config.control.port);

    const shutdown = () => {
        console.log('[Watcher] Stopping...');
        controller.abort();
        wakeUp();
        controlServer.close(() => {
            console.log('[Control] Server stopped');
        });
    };

    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);

    while (!controller.signal.aborted) {
        const startedAt = Date.now();

        wakeController = new AbortController();

        if (active) {
            try {
                const picId = await pixoo.getGifId();

                console.log(`[Watcher] Pixoo PicId: ${picId}`);

                if (picId === 1) {
                    console.log('[Watcher] Possible Pixoo restart detected');
                    forceRender = true;
                }

                if (active && !controller.signal.aborted) {
                    console.log('[Watcher] Fetching weather...');

                    const weather = await weatherService.getWeather();

                    if (active && !controller.signal.aborted) {
                        if (forceRender) {
                            widget.invalidateCache();
                            forceRender = false;
                        }

                        await widget.render(weather);

                        console.log(
                            `[Watcher] Updated successfully at ${
                                new Date().toLocaleTimeString('de-DE')
                            }`,
                        );
                    }
                }
            } catch (error) {
                forceRender = true;

                console.error('[Watcher] Update failed:', error);
            }
        }

        if (controller.signal.aborted) break;

        const elapsed = Date.now() - startedAt;
        const remaining = Math.max(
            0,
            config.watcher.intervalMs - elapsed,
        );

        try {
            await sleep(remaining, undefined, {
                signal: wakeController.signal,
            });
        } catch (error) {
            if (!wakeController.signal.aborted) {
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