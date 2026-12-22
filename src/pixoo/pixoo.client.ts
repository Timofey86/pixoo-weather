import type {
    PixooCommand,
    PixooResponse,
    PixooConfig,
    SetBrightnessCommand,
    SetScreenCommand,
    SendImageCommand,
    PixooItem,
    SendItemsCommand, PixooGifIdResponse,
} from './pixoo.types.js';

export class PixooClient {
    private readonly baseUrl: string;

    constructor(ip: string) {
        this.baseUrl = `http://${ip}/post`;
    }

    private async send<T extends PixooResponse = PixooResponse>(command: PixooCommand): Promise<T> {
        // console.log('[PixooClient] Sending:', command.Command);
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(command),
            signal: AbortSignal.timeout(5000),
        });

        if (!response.ok) {
            throw new Error(
                `HTTP error: ${response.status}`
            );
        }
        // console.log('[PixooClient] Response:', command.Command, response);

        const data = await response.json() as T;

        if (data.error_code !== 0) {
            throw new Error(
                `Pixoo error: ${data.error_code}`
            );
        }

        return data;
    }

    public async getConfig(): Promise<PixooConfig> {
        return this.send<PixooConfig>({
            Command: 'Channel/GetAllConf',
        });
    }

    public async setBrightness(brightness: number): Promise<void> {
        if (
            !Number.isInteger(brightness) ||
            brightness < 0 ||
            brightness > 100
        ) {
            throw new RangeError(
                'Brightness must be an integer between 0 and 100'
            );
        }

        const command: SetBrightnessCommand = {
            Command: 'Channel/SetBrightness',
            Brightness: brightness,
        };

        await this.send(command);
    }

    public async setScreen(enabled: boolean): Promise<void> {
        const command: SetScreenCommand = {
            Command: 'Channel/OnOffScreen',
            OnOff: enabled ? 1 : 0,
        };

        await this.send(command);
    }

    public async resetGifId(): Promise<void> {
        await this.send({
            Command: 'Draw/ResetHttpGifId',
        });
    }

    public async sendImage(pixels: Buffer): Promise<void> {
        const expectedSize = 64 * 64 * 3;

        if (pixels.length !== expectedSize) {
            throw new RangeError(
                `Image must contain ${expectedSize} RGB bytes`
            );
        }

        await this.resetGifId();

        const command: SendImageCommand = {
            Command: 'Draw/SendHttpGif',
            PicNum: 1,
            PicWidth: 64,
            PicOffset: 0,
            PicID: 1,
            PicSpeed: 100,
            PicData: pixels.toString('base64'),
        };

        await this.send(command);
    }

    public async sendItems(items: PixooItem[]): Promise<void> {
        const command: SendItemsCommand = {
            Command: 'Draw/SendHttpItemList',
            ItemList: items,
        };

        await this.send(command);
    }

    public async getGifId(): Promise<number> {
        const response = await this.send<PixooGifIdResponse>({
            Command: 'Draw/GetHttpGifId',
        });

        return response.PicId;
    }

    public async sendAnimation(frames: Buffer[], speed: number = 600): Promise<void> {
        const expectedSize = 64 * 64 * 3;

        if (frames.length === 0 || frames.some(frame => frame.length !== expectedSize)) {
            throw new RangeError('Invalid animation frames')
        }

        await this.resetGifId();

        for (let index = 0; index < frames.length; index++) {
            const command: SendImageCommand = {
                Command: 'Draw/SendHttpGif',
                PicNum: frames.length,
                PicWidth: 64,
                PicOffset: index,
                PicID: 1,
                PicSpeed: speed,
                PicData: frames[index]!.toString('base64')
            }

            await this.send(command);
        }
    }
}