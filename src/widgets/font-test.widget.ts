import { PixooClient } from '../pixoo/pixoo.client.js';
import {
    PixooItemType,
    type PixooItem,
} from '../pixoo/pixoo.types.js';

export class FontTestWidget {
    constructor(private readonly pixoo: PixooClient) {}

    public async render(fonts: number[]): Promise<void> {
        const background = Buffer.alloc(64 * 64 * 3);

        const items: PixooItem[] = fonts.map(
            (font, index) => ({
                TextId: index + 1,
                type: PixooItemType.Text,
                x: 0,
                y: index * 16,
                dir: 0,
                font,
                TextWidth: 64,
                TextHeight: 16,
                TextString: 'MI DO FR 85%',
                speed: 100,
                color: '#FFFFFF',
                update_time: 60,
                align: 1,
            }),
        );

        await this.pixoo.sendImage(background);
        await this.pixoo.sendItems(items);
    }
}