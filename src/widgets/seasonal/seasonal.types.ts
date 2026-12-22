export type SeasonalPalette = Record<
    string,
    [number, number, number]
>;

export interface SeasonalIcon {
    sprite: string[];
    palette: SeasonalPalette;
    secondFrame?: string[];
}