import { PixooClient } from '../pixoo/pixoo.client.js';
import { PixooCanvas } from '../pixoo/pixoo.canvas.js';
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
        canvas.horizontalLine(3, 20, 58, [20, 25, 30]);
        canvas.horizontalLine(3, 45, 58, [20, 25, 30]);

        // Weather icon
        canvas.drawSprite(3, 25, CLOUD_ICON, {
            W: [197, 221, 237],
            G: [129, 154, 175],
        });

        // Humidity icon
        canvas.drawSprite(5, 38, HUMIDITY_ICON, {
            B: [57, 185, 255],
            L: [197, 237, 255],
        });

        // Rain icon
        canvas.drawSprite(34, 38, RAIN_ICON, {
            W: [197, 221, 237],
            G: [129, 154, 175],
            B: [57, 185, 255],
        });

        canvas.horizontalLine(3, 20, 58, [40, 50, 60]);
        canvas.horizontalLine(3, 45, 58, [40, 50, 60]);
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
        addText('', 0, 0, 64, 12,
            PixooFont.Medium, '#FFFFFF');

        items[0]!.type = 5;

        // Date
        addText('DI 15.12', 0, 12, 64, 7,
            PixooFont.Tiny, '#AAAAAA');

        // Current temperature
        addText('10c', 26, 22, 38, 17,
            PixooFont.Large, '#65CFFF');

        // // Humidity and precipitation
        // addText('H85% R20%', 0, 39, 64, 7,
        //     PixooFont.Tiny, '#BBBBBB');

        // Humidity
        addText('85%', 13, 39, 19, 7,
            PixooFont.Tiny, '#BBBBBB');

        // Precipitation probability
        addText('20%', 42, 39, 19, 7,
            PixooFont.Tiny, '#BBBBBB');

        // Forecast
        const forecast = [
            { day: 'MI', max: 11, min: 7 },
            { day: 'DO', max: 9, min: 6 },
            { day: 'FR', max: 8, min: 5 },
            { day: 'SA', max: 7, min: -3 },
        ];

        forecast.forEach((day, index) => {
            const x = index * 16;

            addText(day.day, x, 47, 16, 5,
                PixooFont.Tiny, '#FFFFFF');

            addText(`${day.max}`, x, 53, 16, 5,
                PixooFont.Tiny, '#FFC15B');

            addText(`${day.min}`, x, 59, 16, 5,
                PixooFont.Tiny, '#65CFFF');
        });

        await this.pixoo.sendImage(canvas.getBuffer());

        await new Promise(resolve => setTimeout(resolve, 1000));

        canvas.drawSprite(3, 25, CLOUD_ICON, {
            W: [197, 221, 237],
            G: [129, 154, 175],
        });

        await this.pixoo.sendImage(canvas.getBuffer());

        await new Promise(resolve => setTimeout(resolve, 1000));

        await this.pixoo.sendItems(items);

        // console.log('Image:', await this.pixoo.sendImage(canvas.getBuffer()));
        //
        // await new Promise(resolve => setTimeout(resolve, 1000));
        //
        // console.log('Items:', await this.pixoo.sendItems(items));
    }
}