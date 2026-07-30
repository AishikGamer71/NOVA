const { downloadArtifact } = require('@electron/get');
const extract = require('extract-zip');
const fs = require('fs');
const path = require('path');

const electronDir = path.join(__dirname, 'node_modules', 'electron');
const version = require(path.join(electronDir, 'package.json')).version;
const platformPath = process.platform === 'win32' ? 'electron.exe' : 'electron';

downloadArtifact({
  version,
  artifactName: 'electron',
  platform: process.platform,
  arch: process.arch,
  force: true
}).then(zipPath => {
  console.log('Downloaded to:', zipPath);
  const distPath = path.join(electronDir, 'dist');
  console.log('Extracting to:', distPath);
  return extract(zipPath, { dir: distPath }).then(() => {
    console.log('Extracted successfully');
    fs.writeFileSync(path.join(electronDir, 'path.txt'), platformPath);
    console.log('Wrote path.txt');
  });
}).catch(err => {
  console.error('Error:', err);
});
