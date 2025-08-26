export function parseRoutePath(path) {
  const routeParseRoutePath = /:([a-zA-Z]+)/g;

  const params = path.replaceAll(routeParseRoutePath, "(?<$1>[a-z0-9-_]+)");

  const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`);

  return pathRegex;
}
