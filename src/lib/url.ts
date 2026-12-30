export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [route, hash] = path.split('#');
  const end = route.endsWith('/') || route.split('/').pop()?.includes('.') ? '' : '/';
  return base + route + end + (hash ? '#' + hash : '');
}
