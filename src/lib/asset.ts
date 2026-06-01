// Resolve image references from site.json. Accepts either a full URL or
// the filename of an uploaded asset pointer in src/assets/<file>.asset.json.
const assetModules = import.meta.glob("../assets/*.asset.json", {
  eager: true,
}) as Record<string, { default: { url: string } }>;

const byFilename = new Map<string, string>();
for (const [path, mod] of Object.entries(assetModules)) {
  const filename = path.split("/").pop()!.replace(/\.asset\.json$/, "");
  byFilename.set(filename, mod.default.url);
}

export function img(ref: string): string {
  if (/^https?:\/\//.test(ref) || ref.startsWith("/")) return ref;
  return byFilename.get(ref) ?? ref;
}
