import { PixooClient } from '../pixoo/pixoo.client.js';
import {
    PixooItemType,
    type PixooItem,
} from '../pixoo/pixoo.types.js';

export class WeatherWidget {
    constructor(private readonly pixoo: PixooClient) {}

    public async render(serverUrl: string): Promise<void> {
        const background = Buffer.alloc(64 * 64 * 3);

        const items: PixooItem[] = [
            {
                TextId: 1,
                type: PixooItemType.HourMinute,
                x: 0,
                y: 2,
                dir: 0,
                font: 42,
                TextWidth: 64,
                TextHeight: 16,
                TextString: '',
                speed: 100,
                color: '#FFFFFF',
                update_time: 60,
                align: 2,
            },
            {
                TextId: 2,
                type: PixooItemType.Text,
                x: 0,
                y: 24,
                dir: 0,
                font: 42,
                TextWidth: 64,
                TextHeight: 16,
                TextString: 'VELBERT',
                speed: 100,
                color: '#AAAAAA',
                update_time: 60,
                align: 2,
            },
            {
                TextId: 3,
                type: PixooItemType.Url,
                x: 0,
                y: 44,
                dir: 0,
                font: 42,
                TextWidth: 64,
                TextHeight: 16,
                TextString: `${serverUrl}/temperature`,
                speed: 100,
                color: '#00BFFF',
                update_time: 60,
                align: 2,
            },
        ];

        await this.pixoo.sendImage(background);
        await this.pixoo.sendItems(items);
    }
}