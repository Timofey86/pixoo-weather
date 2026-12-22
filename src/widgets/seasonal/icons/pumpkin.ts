import type { SeasonalIcon } from '../seasonal.types.js';

export const PUMPKIN: SeasonalIcon = {
    sprite: [
        '.......GG.......',
        '.......GG.......',
        '.......GG.......',
        '...OOOOOOOOOO...',
        '...OOOOOOOOOO...',
        '.OOOBOOOOOOBOOO.',
        '.OOOBOOOOOOBOOO.',
        '.OOXXXOOOOXXXOO.',
        '.OOXXXOOOOXXXOO.',
        '.OOOBOOOOOOBOOO.',
        '.OOOBOOOOOOBOOO.',
        '.OOOBOOOOOOBOOO.',
        '.OOOBXXXXXXBOOO.',
        '.OOOBXXXXXXBOOO.',
        '...OBOOOOOOBO...',
        '...OOOOOOOOOO...',
        '....OOOOOOOO....',
    ],
    palette: {
        O: [210, 150, 65],
        B: [155, 95, 40],
        X: [55, 35, 20],
        G: [110, 155, 80],
    },
}

PUMPKIN.palette.L = [255, 205, 65];

PUMPKIN.secondFrame = PUMPKIN.sprite.map(
    row => row.replace(/X/g, 'L'),
);