/**
 * Prefixes a public asset path with the deployment base path.
 * next/image, <video> and <img> do NOT apply basePath automatically,
 * so every hand-written /images/... or /videos/... src goes through this.
 */
export function withBase(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
