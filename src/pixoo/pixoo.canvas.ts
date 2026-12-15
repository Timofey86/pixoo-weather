export class PixooCanvas {
    private readonly size = 64;
    private readonly buffer = Buffer.alloc(64 * 64 * 3);

    public setPixel(
        x: number,
        y: number,
        r: number,
        g: number,
        b: number,
    ): void {
        if (x < 0 || x >= this.size ||
            y < 0 || y >= this.size) {
            return;
        }

        const offset = (y * this.size + x) * 3;

        this.buffer[offset] = r;
        this.buffer[offset + 1] = g;
        this.buffer[offset + 2] = b;
    }

    public horizontalLine(
        x: number,
        y: number,
        width: number,
        color: [number, number, number],
    ): void {
        for (let i = 0; i < width; i++) {
            this.setPixel(x + i, y, ...color);
        }
    }

    public getBuffer(): Buffer {
        return this.buffer;
    }

    public drawSprite(
        x: number,
        y: number,
        sprite: string[],
        palette: Record<string, [number, number, number]>,
    ): void {
        sprite.forEach((row, dy) => {
            [...row].forEach((symbol, dx) => {
                const color = palette[symbol];

                if (color) {
                    this.setPixel(x + dx, y + dy, ...color);
                }
            });
        });
    }
}