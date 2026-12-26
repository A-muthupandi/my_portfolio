import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function assetExists(publicPath: string): boolean {
  const relativePath = publicPath.replace(/^\/+/, '');
  return existsSync(join(process.cwd(), 'public', relativePath));
}
