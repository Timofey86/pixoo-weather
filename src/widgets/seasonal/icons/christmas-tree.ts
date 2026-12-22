import type { SeasonalIcon } from '../seasonal.types.js';

export const CHRISTMAS_TREE: SeasonalIcon = {
    sprite: [
        '.......Y........',
        '......YYY.......',
        '.......Y........',
        '......GGG.......',
        '.....GGGGG......',
        '....GGRGGGG.....',
        '......GGY.......',
        '.....GGGGG......',
        '....GGGGGGG.....',
        '...GGYGGGGRG....',
        '......GGGG......',
        '.....GGGGGG.....',
        '....GGGGGGGG....',
        '...RGGGGYGGGG...',
        '..GGGGGGGGGGGG..',
        '......TTT.......',
        '......TTT.......',
    ],
    palette: {
        G: [34, 160, 80],
        R: [255, 75, 75],
        Y: [225, 220, 80],
        T: [145, 95, 55],
    },
}

CHRISTMAS_TREE.secondFrame = CHRISTMAS_TREE.sprite.map(
    (row, index) => {
        if (index < 3) {
            return row;
        }

        return row.replace(/[RY]/g, symbol =>
            symbol === 'R' ? 'Y' : 'R',
        );
    },
);