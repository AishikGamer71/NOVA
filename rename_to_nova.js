const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname, 'apps', 'desktop');

// Files to update UI strings
const targetFiles = [
  'src/pages/settings.tsx',
  'src/pages/dashboard.tsx',
  'src/pages/gallery.tsx',
  'src/pages/phone.tsx',
  'src/pages/auth/login.tsx',
  'src/pages/auth/auth-token.tsx',
  'src/components/terminal/terminal.tsx',
  'src/components/common/titlebar.tsx',
  'src/components/dashboard/sphere.tsx',
  'src/components/dashboard/mini-overlay.tsx',
  'src/components/widgets/live-coding.tsx',
  'src/layouts/jarvis-layout.tsx',
  'src/IndexRoot.tsx'
];

let filesUpdated = 0;

for (const relPath of targetFiles) {
  const fullPath = path.join(projectRoot, relPath);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // We want to replace visible text strings, carefully.
    // e.g. "Welcome to JARVIS" -> "Welcome to NOVA"
    // "JARVIS Settings" -> "NOVA Settings"
    let newContent = content
      .replace(/\bJARVIS\b/g, 'NOVA')
      .replace(/\bJarvis\b/g, 'Nova');
      
    // Revert potential import/variable accidents just in case
    newContent = newContent.replace(/NovaLayout/g, 'JarvisLayout');
    newContent = newContent.replace(/useNova/g, 'useJarvis');
    newContent = newContent.replace(/nova-layout/g, 'jarvis-layout');
    
    if (content !== newContent) {
      fs.writeFileSync(fullPath, newContent, 'utf8');
      filesUpdated++;
      console.log(`Updated ${relPath}`);
    }
  }
}

// Update package.json name if needed (optional)
const packageJsonPath = path.join(projectRoot, 'package.json');
if (fs.existsSync(packageJsonPath)) {
  let pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  let changed = false;
  if (pkg.name === 'jarvis-ai') {
    pkg.name = 'nova-ai';
    changed = true;
  }
  if (pkg.productName && pkg.productName.includes('JARVIS')) {
    pkg.productName = pkg.productName.replace(/JARVIS/g, 'NOVA');
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, 2), 'utf8');
    console.log('Updated package.json');
  }
}

// Update index.html
const indexHtmlPath = path.join(projectRoot, 'index.html');
if (fs.existsSync(indexHtmlPath)) {
  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  let newHtml = html.replace(/<title>.*?<\/title>/, '<title>NOVA Desktop</title>');
  if (html !== newHtml) {
    fs.writeFileSync(indexHtmlPath, newHtml, 'utf8');
    console.log('Updated index.html');
  }
}

console.log(`Done. Updated ${filesUpdated} source files.`);
