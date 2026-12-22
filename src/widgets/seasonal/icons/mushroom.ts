import type { SeasonalIcon } from '../seasonal.types.js';

export const MUSHROOM: SeasonalIcon = {
    sprite: [
        '.....RRRRRR.....',
        '.....RRRRRR.....',
        '...RRRRRRRRRR...',
        '...RRWWRRRRRR...',
        '..RRRWWRRRRRRR..',
        '..RRRRRRRRRRRR..',
        '.RRRRRRRRRWWRRR.',
        '.RRRRRRRRRWWRRR.',
        '.RRWWRRRRRRRRRR.',
        '.RRWWRRRRRRRRRR.',
        '......TTTT......',
        '......TTTT......',
        '......TTTT......',
        '......TTTT......',
        '......TTTT......',
        '.....TTTTTT.....',
        '....TTTTTTTT....',
    ],
    palette: {
        R: [190, 85, 65],
        W: [255, 245, 215],
        T: [225, 215, 185],
    },
}

MUSHROOM.palette.L = [190, 180, 155];

MUSHROOM.secondFrame = MUSHROOM.sprite.map(
    row => row.replace(/W/g, 'L'),
);