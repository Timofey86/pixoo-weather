import type { SeasonalIcon } from '../seasonal.types.js';

export const SUNFLOWER: SeasonalIcon = {
    sprite: [
        '......YYYY......',
        '......YYYY......',
        '...YYYYYYYYYY...',
        '...YYYYYYYYYY...',
        '.YYYBBBBBBBBYYY.',
        'YYYYBBBBBBBBYYYY',
        'YYYYBBTTTTBBYYYY',
        'YYYYBBTTTTBBYYYY',
        'YYYYBBTTTTBBYYYY',
        'YYYYBBBBBBBBYYYY',
        '.YYYBBBBBBBBYYY.',
        '...YYYYYYYYYY...',
        '..GGYYYYYYYYGG..',
        '..GGGYYYYYYGGG..',
        '....GGGGGGGG....',
        '.......GG.......',
        '.......GG.......',
    ],
    palette: {
        Y: [235, 210, 85],
        B: [150, 115, 55],
        T: [85, 65, 40],
        G: [100, 155, 75],
    },
}

SUNFLOWER.secondFrame = SUNFLOWER.sprite.map(
    (row, index) =>
        index < 12 ? '.' + row.slice(0, -1) : row,
);