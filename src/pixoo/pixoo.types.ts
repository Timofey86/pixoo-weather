export interface PixooCommand {
    Command: string;
}

export interface PixooResponse {
    error_code: number;
}

export interface PixooGifIdResponse extends PixooResponse {
    PicId: number;
}

export interface PixooConfig extends PixooResponse {
    Brightness: number;
    RotationFlag: number;
    ClockTime: number;
    GalleryTime: number;
    SingleGalleyTime: number;
    PowerOnChannelId: number;
    GalleryShowTimeFlag: number;
    CurClockId: number;
    Time24Flag: number;
    TemperatureMode: number;
    GyrateAngle: number;
    MirrorFlag: number;
    LightSwitch: number;
}

export interface SetBrightnessCommand extends PixooCommand {
    Command: 'Channel/SetBrightness';
    Brightness: number;
}

export interface SetScreenCommand extends PixooCommand {
    Command: 'Channel/OnOffScreen';
    OnOff: 0 | 1;
}

export interface SendImageCommand extends PixooCommand {
    Command: 'Draw/SendHttpGif';
    PicNum: number;
    PicWidth: number;
    PicOffset: number;
    PicID: number;
    PicSpeed: number;
    PicData: string;
}

export enum PixooItemType {
    Second = 1,
    Minute = 2,
    Hour = 3,
    HourMinute = 5,
    HourMinuteSecond = 6,
    Day = 8,
    Month = 9,
    MonthDay = 11,
    Date = 12,
    Weekday = 13,
    Text = 22,
    Url = 23,
}

export interface PixooItem {
    TextId: number;
    type: PixooItemType;
    x: number;
    y: number;
    dir: number;
    font: number;
    TextWidth: number;
    TextHeight: number;
    TextString: string;
    speed: number;
    color: string;
    update_time: number;
    align: 1 | 2 | 3;
}

export interface SendItemsCommand extends PixooCommand {
    Command: 'Draw/SendHttpItemList';
    ItemList: PixooItem[];
}

export enum PixooFont {
    Large = 20,
    Small = 26,
    Tiny = 34,
    Medium = 42,
}