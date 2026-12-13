import { Skia } from '@shopify/react-native-skia';

import type { PostLean } from './postKinds';

export type BuiltPostPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

export function postPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltPostPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

function leanShift(lean: PostLean, rise: number): number {
  if (lean === 'east') {
    return rise * 0.28;
  }
  if (lean === 'west') {
    return -rise * 0.28;
  }
  return 0;
}

export function letterPPath(x: number, y: number, size: number): BuiltPostPath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  return postPath((b) => {
    b.moveTo(sx(18), sy(92));
    b.lineTo(sx(18), sy(8));
    b.lineTo(sx(62), sy(8));
    b.quadTo(sx(88), sy(8), sx(88), sy(32));
    b.quadTo(sx(88), sy(56), sx(62), sy(56));
    b.lineTo(sx(38), sy(56));
    b.lineTo(sx(38), sy(92));
    b.close();
    b.moveTo(sx(38), sy(22));
    b.lineTo(sx(58), sy(22));
    b.quadTo(sx(70), sy(22), sx(70), sy(32));
    b.quadTo(sx(70), sy(42), sx(58), sy(42));
    b.lineTo(sx(38), sy(42));
    b.close();
  });
}

export function surveySheetPath(x: number, y: number, w: number, h: number): BuiltPostPath {
  return postPath((b) => {
    b.moveTo(x + 8, y);
    b.lineTo(x + w - 8, y);
    b.lineTo(x + w, y + 8);
    b.lineTo(x + w, y + h - 8);
    b.lineTo(x + w - 8, y + h);
    b.lineTo(x + 8, y + h);
    b.lineTo(x, y + h - 8);
    b.lineTo(x, y + 8);
    b.close();
  });
}

export function stakePath(baseX: number, baseY: number, height: number, lean: PostLean): BuiltPostPath {
  const half = Math.max(7, height * 0.08);
  const topY = baseY - height;
  const midY = baseY - height * 0.18;
  const topShift = leanShift(lean, height);
  const midShift = leanShift(lean, height * 0.18);
  return postPath((b) => {
    b.moveTo(baseX - half, baseY);
    b.lineTo(baseX - half + midShift, midY);
    b.lineTo(baseX + topShift, topY);
    b.lineTo(baseX + half + midShift, midY);
    b.lineTo(baseX + half, baseY);
    b.close();
  });
}

export function plumbLinePath(x: number, topY: number, bottomY: number): BuiltPostPath {
  return postPath((b) => {
    b.moveTo(x, topY);
    b.lineTo(x, bottomY);
  });
}

export function plumbBobPath(cx: number, cy: number, size: number): BuiltPostPath {
  const half = size / 2;
  return postPath((b) => {
    b.moveTo(cx, cy - half);
    b.lineTo(cx + half * 0.7, cy);
    b.lineTo(cx, cy + half * 1.15);
    b.lineTo(cx - half * 0.7, cy);
    b.close();
  });
}

export function groundBandPath(x: number, y: number, w: number, h: number): BuiltPostPath {
  return postPath((b) => {
    b.moveTo(x, y);
    b.lineTo(x + w, y);
    b.lineTo(x + w, y + h);
    b.lineTo(x, y + h);
    b.close();
  });
}
