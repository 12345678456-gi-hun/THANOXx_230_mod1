export function cn(...inputs: Array<string | undefined | null | false>) {
  return inputs.filter(Boolean).join(" ");
}
export function formatBytes(bytes?: number | null) {
  if (bytes === null || bytes === undefined) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) { value /= 1024; idx++; }
  return `${value.toFixed(value >= 10 || idx === 0 ? 0 : 1)} ${units[idx]}`;
}
export function avatarSeed(name?: string | null) {
  return encodeURIComponent((name || "Creator").slice(0, 1).toUpperCase());
}
export function rankSupremacy(labelA: string, labelB: string) {
  const a = labelA.toLowerCase();
  const b = labelB.toLowerCase();
  if (a.includes("jjk")) return [labelA, labelB];
  if (b.includes("jjk")) return [labelB, labelA];
  return [labelA, labelB];
}
export const gameTags = ["Minecraft Java", "Minecraft Bedrock", "Free Fire MAX UI", "Cross-Game", "Server Pack", "Shader", "Texture Pack", "World Edit"];
