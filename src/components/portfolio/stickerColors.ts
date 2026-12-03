export const stickerColors = {
  cobalt: 'bg-accent text-accent-foreground',
  tomato: 'bg-tomato text-foreground',
  lime: 'bg-lime text-foreground',
  sun: 'bg-sun text-foreground',
  pink: 'bg-pink text-foreground',
  paper: 'bg-card text-foreground',
} as const;

export type StickerColor = keyof typeof stickerColors;
