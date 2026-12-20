export const palette = {
  sky: 0xcfe8f3,
  grassLow: 0x86c26f,
  grassHigh: 0x5e9e56,
  dirt: 0xc9a46b,
  rock: 0xa6a39c,
  trunk: 0x7a5a3a,
  pine: 0x3f7d4f,
  leaves: 0x63ae5c,
  wood: 0xe2c08a,
  ink: 0x2b2b2b,
  shirt: 0xf5f4ee,
  skirt: 0x2f5fb3,
  hair: 0x222222,
  ribbon: 0xe5484d,
  backpack: 0xb5653a,
  skin: 0xc68b62,
  wall: 0xf4efe3,
  tinRoof: 0x8d9ca8,
  flagGreen: 0x006a4e,
  flagRed: 0xf42a41,
  paper: 0xfbfaf3,
} as const;

export function cssColor(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}
