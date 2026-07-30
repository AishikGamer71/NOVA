const fs = require('fs');
const path = require('path');
const electronDir = path.join(__dirname, 'node_modules', 'electron');
console.log("ELECTRON_SKIP_BINARY_DOWNLOAD:", process.env.ELECTRON_SKIP_BINARY_DOWNLOAD);
console.log("npm_config_electron_skip_binary_download:", process.env.npm_config_electron_skip_binary_download);

function isInstalled() {
  const platformPath = process.platform === 'win32' ? 'electron.exe' : 'electron';
  try {
    const version = require(path.join(electronDir, 'package.json')).version;
    const distVersion = fs.readFileSync(path.join(electronDir, 'dist', 'version'), 'utf-8').replace(/^v/, '');
    if (distVersion !== version) return 'version mismatch';
    if (fs.readFileSync(path.join(electronDir, 'path.txt'), 'utf-8') !== platformPath) return 'path mismatch';
  } catch (e) {
    return 'error: ' + e.message;
  }
  return true;
}

console.log("isInstalled:", isInstalled());
