export const CLOUD_ICON = [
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