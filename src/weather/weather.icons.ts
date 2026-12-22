export const LARGE_CLOUD_ICON = [
    '......WWWWWW......',
    '....WWWWWWWWWW....',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '.WWWWWWWWWWWWWWWW.',
    'WWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWW',
    '.WWWWWWWWWWWWWWWW.',
    '..GGGGGGGGGGGGGG..',
];

export const LARGE_SUN_ICON = [
    '........Y.........',
    '....Y...Y...Y.....',
    '.....YYYYYYY......',
    '....YYYYYYYYY.....',
    '..YYYYYYYYYYYYY...',
    'YYYYYYYYYYYYYYYYY.',
    '..YYYYYYYYYYYYY...',
    '....YYYYYYYYY.....',
    '.....YYYYYYY......',
    '....Y...Y...Y.....',
];

export const LARGE_MOON_ICON = [
    '.......MMMM.......',
    '.....MMMMMMM......',
    '....MMMM..........',
    '...MMMM...........',
    '..MMMM............',
    '..MMMM............',
    '...MMMM...........',
    '....MMMM..........',
    '.....MMMMMMM......',
    '.......MMMM.......',
];

export const LARGE_RAIN_ICON = [
    '......WWWWWW......',
    '....WWWWWWWWWW....',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '.WWWWWWWWWWWWWWWW.',
    '.GGGGGGGGGGGGGGGG.',
    '...B...B...B......',
    '..B...B...B.......',
    '...B...B...B......',
];

export const LARGE_SNOW_ICON = [
    '......WWWWWW......',
    '....WWWWWWWWWW....',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '.WWWWWWWWWWWWWWWW.',
    '.GGGGGGGGGGGGGGGG.',
    '...S...S...S......',
    '..SSS.SSS.SSS.....',
    '...S...S...S......',
];

export const LARGE_PARTLY_CLOUDY_ICON = [
    '.....Y...Y........',
    '......YYY.........',
    '....YYYYYYY.......',
    '.....YYYYY........',
    '.......WWWWWW.....',
    '.....WWWWWWWWWW...',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '....GGGGGGGGGG....',
];

export const LARGE_CLOUDY_NIGHT_ICON = [
    '.....MMMMM........',
    '....MMMM..........',
    '...MMMM...........',
    '...MMM..WWWWW.....',
    '....M.WWWWWWWW....',
    '.....WWWWWWWWWW...',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '....GGGGGGGGGG....',
];

export const LARGE_FOG_ICON = [
    '......WWWWWW......',
    '....WWWWWWWWWW....',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '.WWWWWWWWWWWWWWWW.',
    '..................',
    '..GGGGGGGGGGGG....',
    '..................',
    '....GGGGGGGGGG....',
];

export const LARGE_THUNDER_ICON = [
    '......WWWWWW......',
    '....WWWWWWWWWW....',
    '...WWWWWWWWWWWW...',
    '..WWWWWWWWWWWWWW..',
    '.WWWWWWWWWWWWWWWW.',
    '..GGGGGYYGGGGGG...',
    '.....YYY...YYY....',
    '....YYY...YYY.....',
    '.....Y.....Y......',
];

export const LARGE_WEATHER_PALETTE:
    Record<string, [number, number, number]> = {
    W: [197, 221, 237],
    G: [129, 154, 175],
    B: [57, 185, 255],
    Y: [255, 220, 80],
    M: [220, 225, 255],
    S: [255, 255, 255],
};

export function getLargeWeatherIcon(code: number, isDay: boolean): string[] {
    if (code === 0) {
        return isDay ? LARGE_SUN_ICON : LARGE_MOON_ICON;
    }

    if (code === 1 || code === 2) {
        return isDay ? LARGE_PARTLY_CLOUDY_ICON : LARGE_CLOUDY_NIGHT_ICON;
    }

    if (code === 3) {
        return LARGE_CLOUD_ICON
    }

    if (code === 45 || code === 48) {
        return LARGE_FOG_ICON
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return LARGE_SNOW_ICON;
    }

    if ([95, 96, 99].includes(code)) {
        return LARGE_THUNDER_ICON
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return LARGE_RAIN_ICON;
    }

    return LARGE_CLOUD_ICON
}


export const SNOWFLAKE = [
    'W.W.W',
    '.WWW.',
    'WWWWW',
    '.WWW.',
    'W.W.W',
];

export const HUMIDITY_ICON = [
    '...B...',
    '..BBB..',
    '..BBB..',
    '.BLBBB.',
    '.BLBBB.',
    '.BBBBB.',
    '..BBB..',
];

export const RAIN_ICON = [
    '..WWW..',
    '.WWWWW.',
    'WWWWWWW',
    '.GGGGG.',
    '.......',
    '.B.B.B.',
    '.B.B.B.',
];

//Weather icons small

export const SMALL_SUN_ICON = [
    '..Y..Y..Y..',
    '...YYYYY...',
    '..YYYYYYY..',
    'YYYYYYYYYYY',
    '..YYYYYYY..',
    '...YYYYY...',
    '..Y..Y..Y..',
];

export const SMALL_PARTLY_CLOUDY_ICON = [
    '.Y.Y.Y.....',
    '..YYY......',
    'YYYYYYY....',
    '..YYWWWW...',
    '..WWWWWWW..',
    '.WWWWWWWWW.',
    '..GGGGGGG..',
];

export const SMALL_CLOUD_ICON = [
    '....WWW....',
    '...WWWWW...',
    '..WWWWWWW..',
    '.WWWWWWWWW.',
    'WWWWWWWWWWW',
    'WWWWWWWWWWW',
    '.GGGGGGGGG.',
];

export const SMALL_RAIN_ICON = [
    '....WWW....',
    '..WWWWWWW..',
    '.WWWWWWWWW.',
    '..GGGGGGG..',
    '...........',
    '..B..B..B..',
    '.B..B..B...',
];

export const SMALL_SNOW_ICON = [
    '....WWW....',
    '..WWWWWWW..',
    '.WWWWWWWWW.',
    '..GGGGGGG..',
    '.S.S...S.S.',
    '..S.....S..',
    '.S.S...S.S.',
];

export const SMALL_THUNDER_ICON = [
    '....WWW....',
    '..WWWWWWW..',
    '.WWWWWWWWW.',
    '..GGYYGGG..',
    '...YYY.....',
    '....YYY....',
    '....Y......',
];

export const SMALL_FOG_ICON = [
    '....WWW....',
    '..WWWWWWW..',
    '.WWWWWWWWW.',
    '...........',
    '.GGGGGGGGG.',
    '...........',
    '..GGGGGGG..',
];

export const SMALL_WEATHER_PALETTE:
    Record<string, [number, number, number]> = {
    W: [197, 221, 237],
    G: [129, 154, 175],
    B: [57, 185, 255],
    Y: [255, 220, 80],
    S: [255, 255, 255],
};

export function getSmallWeatherIcon(code: number): string[] {

    if (code === 0) return SMALL_SUN_ICON;

    if (code === 1 || code === 2) {
        return SMALL_PARTLY_CLOUDY_ICON
    }

    if (code === 3) return  SMALL_CLOUD_ICON

    if (code === 45 || code === 48) {
        return SMALL_FOG_ICON
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return SMALL_SNOW_ICON
    }

    if ([95, 96, 97, 99].includes(code)) {
        return SMALL_THUNDER_ICON
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return SMALL_RAIN_ICON
    }

    return SMALL_CLOUD_ICON
}

export function getWeatherSecondFrame(
    sprite: string[],
): string[] {
    const shiftRight = (row: string): string =>
        row.slice(-1) + row.slice(0, -1);

    // Rain
    if (sprite.some(row => row.includes('B'))) {
        return sprite.map(row =>
            row.includes('B') ? shiftRight(row) : row,
        );
    }

    // Snow
    if (sprite.some(row => row.includes('S'))) {
        return sprite.map(row =>
            row.includes('S') ? shiftRight(row) : row,
        );
    }

    // Thunderstorm
    if (
        sprite.some(row => row.includes('W')) &&
        sprite.some(row => row.includes('Y')) &&
        sprite.slice(-3).some(row => row.includes('Y'))
    ) {
        return sprite.map(row => row.replace(/Y/g, '.'));
    }

    // Moon
    if (
        sprite.some(row => row.includes('M')) &&
        !sprite.some(row => row.includes('W'))
    ) {
        return sprite.map((row, index) =>
            index === 1 || index === 7
                ? row.slice(0, -3) + 'Y..'
                : row,
        );
    }

    // Sun
    if (!sprite.some(row => row.includes('W'))) {
        return sprite.map((row, index) =>
            index === 0 ||
            index === 1 ||
            index >= sprite.length - 2
                ? shiftRight(row)
                : row,
        );
    }

    // Clouds and fog
    return sprite.map(row =>
        row.includes('W') || row.includes('G')
            ? shiftRight(row)
            : row,
    );
}