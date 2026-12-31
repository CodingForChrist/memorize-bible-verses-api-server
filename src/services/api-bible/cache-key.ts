export function createCacheKey(
  data: Record<string, string | string[] | number | boolean | null | undefined>,
): string {
  const sortedKeys = Object.keys(data)
    .filter((key) => data[key] !== null && data[key] !== undefined)
    .toSorted((a, b) => a.localeCompare(b));

  const serialized = sortedKeys.map((key) => {
    const value = data[key];
    const formattedValue = Array.isArray(value)
      ? JSON.stringify(value)
      : String(value);
    return `${key}:${formattedValue}`;
  });

  return `{${serialized.join(",")}}`;
}
