/** Reads an env var, trimming spaces and stray surrounding quotes pasted into a dashboard. */
export function envValue(name: string): string {
  return (process.env[name] ?? "").trim().replace(/^(["'])(.*)\1$/, "$2").trim();
}
