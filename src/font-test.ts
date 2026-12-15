import 'dotenv/config';
import { PixooClient } from './pixoo/pixoo.client.js';
import { FontTestWidget } from './widgets/font-test.widget.js';

async function main(): Promise<void> {
    const ip = process.env.PIXOO_IP;

    if (!ip) {
        throw new Error('PIXOO_IP is not configured');
    }

    const fonts = process.argv.slice(2).map(Number);

    if (
        fonts.length === 0 ||
        fonts.length > 4 ||
        fonts.some(font => !Number.isInteger(font) || font < 0)
    ) {
        throw new Error('Provide 1 to 4 valid font IDs');
    }

    const pixoo = new PixooClient(ip);
    const widget = new FontTestWidget(pixoo);

    await widget.render(fonts);
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});