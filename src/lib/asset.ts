const assetModules = import.meta.glob("@/assets/*.asset.json", {
  eager: true,
}) as Record<string, { default: { url: string } }>;


const byFilename = new Map<string, string>();
for (const [path, mod] of Object.entries(assetModules)) {
  const filename = path.split("/").pop()!.replace(/\.asset\.json$/, "");
  byFilename.set(filename, mod.default.url);
}

const imageModules = import.meta.glob<{ default: string }>(
  "@/assets/*.{png,jpg,jpeg,gif,svg,webp,avif,ico,mp4}",
  { eager: true }
);

const byDirectFilename = new Map<string, string>();
for (const [path, mod] of Object.entries(imageModules)) {
  const filename = path.split("/").pop()!;
  byDirectFilename.set(filename, mod.default);
}

export function img(ref: string): string {
  if (/^https?:\/\//.test(ref)) return ref;

  if (ref && ref.startsWith("/")) ref = ref.slice(1);

  return byDirectFilename.get(ref) || byFilename.get(ref) || ref;
}
