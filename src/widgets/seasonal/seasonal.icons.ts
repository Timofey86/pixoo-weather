import type { SeasonalIcon } from './seasonal.types.js';
import { CHRISTMAS_TREE } from './icons/christmas-tree.js';
import { TULIP } from './icons/tulip.js';
import { BUTTERFLY } from './icons/butterfly.js';
import { SUNFLOWER } from './icons/sunflower.js';
import { MUSHROOM } from './icons/mushroom.js';
import { PUMPKIN } from './icons/pumpkin.js';

export function getSeasonalIcon(month: number): SeasonalIcon {
    switch (month) {
        case 12:
        case 1:
        default:
            return CHRISTMAS_TREE;

        case 2:
        case 3:
            return TULIP;

        case 4:
        case 5:
            return BUTTERFLY;

        case 6:
        case 7:
            return SUNFLOWER;

        case 8:
        case 9:
            return MUSHROOM;

        case 10:
        case 11:
            return PUMPKIN;
    }
}