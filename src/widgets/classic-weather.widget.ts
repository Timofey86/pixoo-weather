import {PixooClient} from '../pixoo/pixoo.client.js';
import {PixooCanvas} from '../pixoo/pixoo.canvas.js';
import { getSeasonalIcon } from './seasonal/seasonal.icons.js';
import {
    getLargeWeatherIcon, getWeatherSecondFrame,
    LARGE_WEATHER_PALETTE,
} from '../weather/weather.icons.js';
import {
    getSmallWeatherIcon,
    HUMIDITY_ICON,
    RAIN_ICON,
    SMALL_WEATHER_PALETTE,
} from '../weather/weather.icons.js';
import {PixooFont, type PixooItem, PixooItemType,} from '../pixoo/pixoo.types.js';
import {WeatherResponse} from "../weather/weather.types.js";

export class ClassicWeatherWidget {
    private lastFrames: Buffer[] | null = null;
    private lastItems: string | null = null;

    constructor(private readonly pixoo: PixooClient) {
    }

    public async render(weather: WeatherResponse, monthOverride?: number): Promise<void> {
        const canvas = new PixooCanvas();
        const secondCanvas = new PixooCanvas();

        const isFullRender = this.lastFrames === null;

        // Separators
        for (const frame of [canvas, secondCanvas]) {
            frame.horizontalLine(3, 20, 58, [40, 50, 60]);
            frame.horizontalLine(3, 42, 58, [40, 55, 60]);
        }

        //Seasonal icon right top
        const month = monthOverride ?? Number(weather.current.time.slice(5, 7));
        const seasonalIcon = getSeasonalIcon(month);

        canvas.drawSprite(46,2, seasonalIcon.sprite, seasonalIcon.palette);

        // Weather icon
        const currentIcon = getLargeWeatherIcon(
            weather.current.weather_code,
            weather.current.is_day === 1,
        );

        secondCanvas.drawSprite(
            46,
            2,
            seasonalIcon.secondFrame ?? seasonalIcon.sprite,
            seasonalIcon.palette,
        );

        const iconWidth = currentIcon[0]!.length;
        const iconX = 3 + Math.floor((18 - iconWidth) / 2);

        canvas.drawSprite(
            iconX,
            23,
            currentIcon,
            LARGE_WEATHER_PALETTE,
        );

        secondCanvas.drawSprite(
            iconX,
            23,
            getWeatherSecondFrame(currentIcon),
            LARGE_WEATHER_PALETTE,
        );

        // Humidity icon and Rain icon
        for (const frame of [canvas, secondCanvas]) {
            frame.drawSprite(5, 34, HUMIDITY_ICON, {
                B: [57, 185, 255],
                L: [197, 237, 255],
            });

            frame.drawSprite(34, 34, RAIN_ICON, {
                W: [197, 221, 237],
                G: [129, 154, 175],
                B: [57, 185, 255],
            });
        }

        const items: PixooItem[] = [];

        const addText = (
            text: string,
            x: number,
            y: number,
            width: number,
            height: number,
            font: PixooFont,
            color: string,
        ): void => {
            items.push({
                TextId: items.length + 1,
                type: PixooItemType.Text,
                x,
                y,
                dir: 0,
                font,
                TextWidth: width,
                TextHeight: height,
                TextString: text,
                speed: 100,
                color,
                update_time: 60,
                align: 2,
            });
        };

        // Clock
        addText('', 0, 1, 44, 12,
            PixooFont.Medium,
            '#FFFFFF',
        );

        items[0]!.type = PixooItemType.HourMinute;

        // Weekday
        addText('', 5, 13, 10, 7,
            PixooFont.Tiny, '#AAAAAA');

        items[items.length - 1]!.type = PixooItemType.Weekday;

        // Day
        addText('', 18, 13, 10, 7,
            PixooFont.Tiny, '#AAAAAA');

        items[items.length - 1]!.type = PixooItemType.Day;

        // Separator
        addText('.', 28, 13, 2, 7,
            PixooFont.Tiny, '#AAAAAA');

        // Month
        addText('', 30, 13, 10, 7,
            PixooFont.Tiny, '#AAAAAA');

        items[items.length - 1]!.type = PixooItemType.Month;

        // Current temperature
        const temperature = Math.round(weather.current.temperature_2m);

        addText(`${temperature}c`, 26, 23, 38, 11, PixooFont.Medium, '#65CFFF')

        // Humidity
        const humidity = Math.round(weather.current.relative_humidity_2m);
        addText(`${humidity}%`, 13, 35, 19, 7, PixooFont.Tiny, '#BBBBBB')

        // Precipitation probability
        const hourlyIndex = weather.hourly.time.findIndex(
            time => time > weather.current.time,
        );

        const precipitationProbability =
            weather.hourly.precipitation_probability[hourlyIndex];

        addText(
            precipitationProbability != null
                ? `${Math.round(precipitationProbability)}%`
                : '--%',
            42, 35, 19, 7,
            PixooFont.Tiny,
            '#BBBBBB',
        );

        const weekdayNames = [
            'SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA',
        ];

        const forecast = weather.daily.time
            .slice(1, 5)
            .map((date, index) => {
                const dayIndex = index + 1;

                const weekday = new Date(
                    `${date}T12:00:00Z`,
                ).getUTCDay();

                return {
                    day: weekdayNames[weekday]!,
                    max: Math.round(
                        weather.daily.temperature_2m_max[dayIndex]!,
                    ),
                    icon: getSmallWeatherIcon(
                        weather.daily.weather_code[dayIndex]!,
                    ),
                };
            });

        forecast.forEach((day, index) => {
            const x = index * 16;

            // Day of week
            addText(day.day, x, 44, 16, 5,
                PixooFont.Tiny, '#FFFFFF',
            );

            // Weather icon
            canvas.drawSprite(x + Math.floor((16 - day.icon[0]!.length) / 2), 50, day.icon, SMALL_WEATHER_PALETTE);

            secondCanvas.drawSprite(
                x + Math.floor((16 - day.icon[0]!.length) / 2),
                50,
                getWeatherSecondFrame(day.icon),
                SMALL_WEATHER_PALETTE,
            );

            // Maximum temperature
            addText(`${day.max}`, x, 58, 16, 5,
                PixooFont.Tiny, '#FFC15B',
            );
        });

        const image = canvas.getBuffer();
        const frames = [
            image,
            secondCanvas.getBuffer(),
        ];

        const serializedItems = JSON.stringify(items);

        const imageChanged =
            this.lastFrames === null ||
            this.lastFrames.length !== frames.length ||
            frames.some((frame, index) =>
                !frame.equals(this.lastFrames![index]!),
            );

        const itemsChanged = this.lastItems !== serializedItems;

        if (imageChanged) {
            console.log('[Widget] Updating background');
            await this.pixoo.sendAnimation(frames, 600);

            await new Promise(resolve => setTimeout(resolve, isFullRender ? 3000 : 1000));
        }

        if (imageChanged || itemsChanged) {
            console.log('[Widget] Updating items');

            await this.pixoo.sendItems(items);

            this.lastFrames = frames.map(frame => Buffer.from(frame));
            this.lastItems = serializedItems;
        } else {
            console.log('[Widget] Nothing changed');
        }
    }

    public invalidateCache(): void {
        this.lastFrames = null;
        this.lastItems = null;

        console.log('[Widget] Cache invalidated');
    }
}