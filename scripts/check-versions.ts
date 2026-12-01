import { engines } from '../package.json';

const checkVersion = (current: string, required: string): boolean => {
  const [currentMajor, currentMinor = 0] = current
    .replace(/^v/, '')
    .split('.')
    .map(Number);

  const [reqMajor, reqMinor = 0] = required
    .replace(/[\^~]/, '')
    .split('.')
    .map(Number);

  return currentMajor === reqMajor && currentMinor >= reqMinor;
};

const nodeVersion = process.version;

if (!checkVersion(nodeVersion, engines.node)) {
  console.error(
    `Error: Node.js version ${engines.node} is required. Current version: ${nodeVersion}`
  );
  process.exit(1);
}

console.log('✓ Node.js version is correct');
