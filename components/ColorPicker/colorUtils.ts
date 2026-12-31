export type HSVA = { h: number; s: number; v: number; a: number };
export type RGBA = { r: number; g: number; b: number; a: number };

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function normalizeHex(value: string) {
  const v = value.trim();
  const m6 = v.match(/^#?([0-9A-Fa-f]{6})$/);
  if (m6) return `#${m6[1].toLowerCase()}`;
  const m3 = v.match(/^#?([0-9A-Fa-f]{3})$/);
  if (m3) {
    const [r, g, b] = m3[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  const m8 = v.match(/^#?([0-9A-Fa-f]{8})$/);
  if (m8) return `#${m8[1].toLowerCase()}`;
  return null;
}

export function hexToRgba(hex: string): RGBA | null {
  const n = normalizeHex(hex);
  if (!n) return null;
  const raw = n.slice(1);
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  const a = raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

export function rgbaToHex({ r, g, b, a = 1 }: RGBA) {
  const to = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  const base = `#${to(r)}${to(g)}${to(b)}`;
  if (a >= 1) return base;
  return `${base}${to(a * 255)}`;
}

export function rgbaToHsva({ r, g, b, a = 1 }: RGBA): HSVA {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max, a };
}

export function hsvaToRgba({ h, s, v, a }: HSVA): RGBA {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let rn = 0, gn = 0, bn = 0;
  if (h >= 0 && h < 60) [rn, gn, bn] = [c, x, 0];
  else if (h < 120) [rn, gn, bn] = [x, c, 0];
  else if (h < 180) [rn, gn, bn] = [0, c, x];
  else if (h < 240) [rn, gn, bn] = [0, x, c];
  else if (h < 300) [rn, gn, bn] = [x, 0, c];
  else [rn, gn, bn] = [c, 0, x];
  return { r: (rn + m) * 255, g: (gn + m) * 255, b: (bn + m) * 255, a };
}

export function hsvaToHex(hsva: HSVA) {
  return rgbaToHex(hsvaToRgba(hsva));
}

export function hexToHsva(hex: string): HSVA | null {
  const rgba = hexToRgba(hex);
  return rgba ? rgbaToHsva(rgba) : null;
}

export function formatRgba({ r, g, b, a }: RGBA) {
  const alpha = Math.round(a * 100) / 100;
  return `${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha}`;
}


export function rgbToHex(input: string) {
  const match = input.match(/(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*(\d*\.?\d+))?/);
  if (!match) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const a = match[4] !== undefined ? Number(match[4]) : 1;
  if ([r, g, b].some((n) => n < 0 || n > 255) || a < 0 || a > 1) return null;
  return rgbaToHex({ r, g, b, a });
}


export type HSL = { h: number; s: number; l: number; a: number };

export function hsvaToHsl({ h, s, v, a }: HSVA): HSL {
  const l = v * (1 - s / 2);
  const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return { h, s: sl, l, a };
}

export function hslToHsva({ h, s, l, a }: HSL): HSVA {
  const v = l + s * Math.min(l, 1 - l);
  const sv = v === 0 ? 0 : 2 * (1 - l / v);
  return { h, s: sv, v, a };
}

export function formatHsb({ h, s, v, a }: HSVA) {
  const alpha = Math.round(a * 100) / 100;
  return Math.round(h) + ", " + Math.round(s * 100) + "%, " + Math.round(v * 100) + "%, " + alpha;
}

export function formatHsl({ h, s, l, a }: HSL) {
  const alpha = Math.round(a * 100) / 100;
  return Math.round(h) + ", " + Math.round(s * 100) + "%, " + Math.round(l * 100) + "%, " + alpha;
}

export function parseHsb(input: string): HSVA | null {
  const match = input.match(/(d*.?d+)s*,s*(d*.?d+)%?s*,s*(d*.?d+)%?(?:s*,s*(d*.?d+))?/);
  if (!match) return null;
  const h = Number(match[1]);
  const s = Number(match[2]) / 100;
  const v = Number(match[3]) / 100;
  const a = match[4] !== undefined ? Number(match[4]) : 1;
  if (h < 0 || h > 360 || s < 0 || s > 1 || v < 0 || v > 1 || a < 0 || a > 1) return null;
  return { h, s, v, a };
}

export function parseHsl(input: string): HSVA | null {
  const match = input.match(/(d*.?d+)s*,s*(d*.?d+)%?s*,s*(d*.?d+)%?(?:s*,s*(d*.?d+))?/);
  if (!match) return null;
  const h = Number(match[1]);
  const s = Number(match[2]) / 100;
  const l = Number(match[3]) / 100;
  const a = match[4] !== undefined ? Number(match[4]) : 1;
  if (h < 0 || h > 360 || s < 0 || s > 1 || l < 0 || l > 1 || a < 0 || a > 1) return null;
  return hslToHsva({ h, s, l, a });
}
