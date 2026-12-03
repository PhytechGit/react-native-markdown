import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { cpus, platform, release, totalmem } from 'node:os';
import { dirname, join } from 'node:path';

const PACKAGES = [
  '@phytech/react-native-markdown',
  'react-native-markdown-display',
  'react-native-marked',
  'react-native-markdown-renderer',
  'react',
  'react-native',
  'test-renderer',
  'jest',
];

const readCpu = () => {
  try {
    return execSync('sysctl -n machdep.cpu.brand_string', { encoding: 'utf8' }).trim();
  } catch {
    return cpus()[0]?.model ?? 'unknown';
  }
};

// Walks up from the resolved entry because some packages hide package.json behind `exports`.
const readVersion = (name: string) => {
  try {
    let directory = dirname(require.resolve(name));
    while (directory !== dirname(directory)) {
      const manifestPath = join(directory, 'package.json');
      if (existsSync(manifestPath)) {
        const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
        if (manifest.name === name) return String(manifest.version);
      }
      directory = dirname(directory);
    }
  } catch {
    // Fall through to 'unknown'.
  }
  return 'unknown';
};

export const describeEnvironment = () => {
  const memoryGb = Math.round(totalmem() / 1024 ** 3);
  const versions = PACKAGES.map((name) => `${name}@${readVersion(name)}`).join(', ');
  return [
    `- Machine: ${readCpu()}, ${cpus().length} cores, ${memoryGb} GB RAM (${platform()} ${release()})`,
    `- Node: ${process.version}, NODE_ENV=${process.env.NODE_ENV ?? 'unset'} (React development build, Jest + test-renderer)`,
    `- Versions: ${versions}`,
  ].join('\n');
};
