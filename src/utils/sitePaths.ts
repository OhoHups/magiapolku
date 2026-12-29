const baseUrl = import.meta.env.BASE_URL;

export function sitePath(path: string): string {
  const relativePath = path.replace(/^\/+/, "");
  return relativePath ? `${baseUrl}${relativePath}` : baseUrl;
}

export function sitePathname(pathname: string): string {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const basePath = baseUrl === "/" ? "" : baseUrl.replace(/\/+$/, "");

  if (
    basePath &&
    (normalizedPath === basePath || normalizedPath.startsWith(`${basePath}/`))
  ) {
    return normalizedPath.slice(basePath.length) || "/";
  }

  return normalizedPath;
}
