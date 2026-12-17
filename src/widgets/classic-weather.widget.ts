import { PixooClient } from '../pixoo/pixoo.client.js';
import { PixooCanvas } from '../pixoo/pixoo.canvas.js';
import {
    CHRISTMAS_TREE,
    CHRISTMAS_TREE_PALETTE,
} from './seasonal.icons.js';
import {
    SMALL_SUN_ICON,
    SMALL_CLOUD_ICON,
    SMALL_RAIN_ICON,
    SMALL_SNOW_ICON,
    SMALL_WEATHER_PALETTE,
} from '../weather/weather.icons.js';
import {
    CLOUD_ICON,
    HUMIDITY_ICON,
    RAIN_ICON,
} from '../weather/weather.icons.js';
import {
    PixooFont,
    PixooItemType,
    type PixooItem,
} from '../pixoo/pixoo.types.js';

export class ClassicWeatherWidget {
    constructor(private readonly pixoo: PixooClient) {}

    public async render(): Promise<void> {
        const canvas = new PixooCanvas();

        // Separators
        canvas.horizontalLine(3, 20, 58, [40, 50, 60]);
        canvas.horizontalLine(3, 42, 58, [40, 55, 60]);

        //Season picture right top
        canvas.drawSprite(
            46,
            2,
            CHRISTMAS_TREE,
            CHRISTMAS_TREE_PALETTE,
        );

        // Weather icon
        canvas.drawSprite(3, 23, CLOUD_ICON, {
            W: [197, 221, 237],
            G: [129, 154, 175],
        });

        // Humidity icon
        canvas.drawSprite(5, 34, HUMIDITY_ICON, {
            B: [57, 185, 255],
            L: [197, 237, 255],
        });

        // Rain icon
        canvas.drawSprite(34, 34, RAIN_ICON, {
            W: [197, 221, 237],
            G: [129, 154, 175],
            B: [57, 185, 255],
        });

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
        addText('',0, 1, 44, 12,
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
        addText('10c', 26, 23, 38, 11,
            PixooFont.Medium, '#65CFFF');

        // Humidity
        addText('85%', 13, 35, 19, 7,
            PixooFont.Tiny, '#BBBBBB');

        // Precipitation probability
        addText('20%', 42, 35, 19, 7,
            PixooFont.Tiny, '#BBBBBB');

        // Forecast
        const forecast = [
            { day: 'FR', max: 11, icon: SMALL_RAIN_ICON },
            { day: 'SA', max: 9, icon: SMALL_CLOUD_ICON },
            { day: 'SO', max: 8, icon: SMALL_SUN_ICON },
            { day: 'MO', max: -3, icon: SMALL_SNOW_ICON },
        ];

        forecast.forEach((day, index) => {
            const x = index * 16;

            // Day of week
            addText(day.day, x, 44, 16, 5,
                PixooFont.Tiny, '#FFFFFF',
            );

            // Weather icon
            canvas.drawSprite(x + Math.floor((16 - day.icon[0]!.length) / 2), 50, day.icon, SMALL_WEATHER_PALETTE);

            // Maximum temperature
            addText(`${day.max}`, x, 58, 16, 5,
                PixooFont.Tiny, '#FFC15B',
            );
        });

        await this.pixoo.sendImage(canvas.getBuffer());

        await new Promise(resolve => setTimeout(resolve, 1000));

        await this.pixoo.sendItems(items);

    }
}