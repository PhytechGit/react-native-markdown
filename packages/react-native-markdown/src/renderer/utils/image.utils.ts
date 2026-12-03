export const isImageAllowed = (url: string, allowedPrefixes: readonly string[] | undefined) => {
  if (!allowedPrefixes) {
    return true;
  }
  const normalizedUrl = url.trim().toLowerCase();
  return allowedPrefixes.some((prefix) => normalizedUrl.startsWith(prefix.toLowerCase()));
};
