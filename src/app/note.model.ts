export interface Note {
  id: ColorName;
  content: string;
  position?: { start: number; end: number };
}

// names are used as storage keys and in css classes
export enum ColorName {
  Pink = "pink",
  Blue = "blue",
  Green = "green",
  Yellow = "yellow",
  Purple = "purple",
  Orange = "orange",
}

// this defines all valid names and their order
export const Names = [
  ColorName.Pink,
  ColorName.Blue,
  ColorName.Green,
  ColorName.Yellow,
  ColorName.Purple,
  ColorName.Orange,
]
