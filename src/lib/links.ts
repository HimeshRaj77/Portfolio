export function normalizeExternalUrl(value: string): string {
  if (value.toLowerCase() === "pending") {
    return value;
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return encodeURI(value);
  }

  return `https://${value}`;
}
