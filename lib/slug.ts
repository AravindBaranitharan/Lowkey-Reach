export function createSlug(input: string) {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 48)
    .replace(/^-|-$/g, "");

  if (!base) {
    return `workspace-${Math.random().toString(36).slice(2, 8)}`;
  }

  return base;
}
