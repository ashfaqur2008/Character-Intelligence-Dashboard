// Extracts the trailing numeric ID from a Rick and Morty resource URL.
// e.g. "https://rickandmortyapi.com/api/location/3" -> 3
export function extractIdFromUrl(url) {
  if (!url) return null;
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : null;
}

export function extractIdsFromUrls(urls = []) {
  return urls.map(extractIdFromUrl).filter((id) => id !== null);
}
