import type { SeasonalIcon } from '../seasonal.types.js';

export const BUTTERFLY: SeasonalIcon = {
    sprite: [
        '.....S....S.....',
        '......S..S......',
        '.VVV...SS...VVV.',
        'VVVVV..SS..VVVVV',
        'VVPPVV.SS.VVPPVV',
        'VVVPPVVSSVVPPVVV',
        '.VVVPPVSSVPPVVV.',
        '..VVVVVSSVVVVV..',
        '...VVVVSSVVVV...',
        '....PPPSSPPP....',
        '...PPPVSSVPPP...',
        '..PPPVVSSVVPPP..',
        '..PPVV.SS.VVPP..',
        '...PP..SS..PP...',
        '....P..SS..P....',
        '.......SS.......',
        '................',
    ],
    palette: {
        V: [170, 125, 225],
        P: [210, 145, 190],
        S: [190, 190, 195],
    },
}

BUTTERFLY.secondFrame = [
    '.....S....S.....',
    '......S..S......',
    '...VV..SS..VV...',
    '...VVV.SS.VVV...',
    '...VPPVSSVPPV...',
    '....VPVSSVPV....',
    '....VPVSSVPV....',
    '.....VVSSVV.....',
    '.....VVSSVV.....',
    '.....PPSSPP.....',
    '....PPVSSVPP....',
    '....PVVSSVVP....',
    '.....PVSSVP.....',
    '......PSSP......',
    '.......SS.......',
    '.......SS.......',
    '................',
];