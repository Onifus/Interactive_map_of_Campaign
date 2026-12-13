export function hashSeed(input: string | number): number {
  const value = String(input);
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = Math.imul(state + 0x6d2b79f5, 1) >>> 0;
    let result = state;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

export function valueNoise(seed: number, x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const tx = x - x0;
  const ty = y - y0;
  const smoothX = tx * tx * (3 - 2 * tx);
  const smoothY = ty * ty * (3 - 2 * ty);
  const corner = (ix: number, iy: number): number => seededRandom(hashSeed(`${seed}:${ix}:${iy}`))();
  const top = corner(x0, y0) * (1 - smoothX) + corner(x0 + 1, y0) * smoothX;
  const bottom = corner(x0, y0 + 1) * (1 - smoothX) + corner(x0 + 1, y0 + 1) * smoothX;
  return top * (1 - smoothY) + bottom * smoothY;
}

export function fractalNoise(seed: number, x: number, y: number, octaves = 4): number {
  let amplitude = 0.5;
  let frequency = 1;
  let value = 0;
  let weight = 0;
  for (let octave = 0; octave < octaves; octave += 1) {
    value += valueNoise(seed + octave * 97, x * frequency, y * frequency) * amplitude;
    weight += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value / weight;
}
