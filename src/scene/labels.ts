import * as THREE from 'three';
import { cssColor, palette } from '../palette';

export interface LabelStyle {
  background: string;
  ink: string;
  font: string;
  width: number;
  height: number;
}

const woodSign: LabelStyle = {
  background: cssColor(palette.wood),
  ink: cssColor(palette.ink),
  font: "700 # 'Atma', 'Hind Siliguri', sans-serif",
  width: 512,
  height: 256,
};

/** Draws lines of text onto a canvas, biggest first, for use on a sign or a sheet of paper. */
export function labelTexture(
  lines: string[],
  style: Partial<LabelStyle> = {},
): THREE.CanvasTexture {
  const { background, ink, font, width, height } = { ...woodSign, ...style };
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
    drawCentredLines(context, lines, { ink, font, width, height });
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawCentredLines(
  context: CanvasRenderingContext2D,
  lines: string[],
  { ink, font, width, height }: Omit<LabelStyle, 'background'>,
): void {
  const sizes = lines.map((_, index) => (index === 0 ? height * 0.3 : height * 0.17));
  const totalHeight = sizes.reduce((sum, size) => sum + size * 1.2, 0);
  let y = (height - totalHeight) / 2;

  context.fillStyle = ink;
  context.textAlign = 'center';
  context.textBaseline = 'top';
  lines.forEach((line, index) => {
    const size = sizes[index] ?? 0;
    context.font = font.replace('#', `${size}px`);
    context.fillText(line, width / 2, y, width * 0.9);
    y += size * 1.2;
  });
}
