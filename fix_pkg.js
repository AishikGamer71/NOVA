const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'apps/desktop/package.json');
let pkg = JSON.parse(fs.readFileSync(file, 'utf8'));

// Fix the build properties
if (pkg.build) {
  pkg.build.productName = "NOVA Desktop";
  pkg.build.executableName = "NOVA";
  pkg.build.artifactName = "NOVA-${version}-${os}-${arch}.${ext}";
  
  if (pkg.build.protocols && pkg.build.protocols[0]) {
    pkg.build.protocols[0].name = "NOVA Protocol";
    pkg.build.protocols[0].schemes = ["nova"];
  }
  
  if (pkg.build.mac && pkg.build.mac.extendInfo) {
    pkg.build.mac.extendInfo.CFBundleDisplayName = "NOVA Desktop";
    pkg.build.mac.extendInfo.CFBundleExecutable = "NOVA";
    pkg.build.mac.extendInfo.CFBundleName = "NOVA Desktop";
  }
  
  if (pkg.build.dmg) {
    pkg.build.dmg.title = "Install NOVA Desktop";
  }
  
  if (pkg.build.win) {
    pkg.build.win.legalTrademarks = "NOVA";
  }
  
  if (pkg.build.nsis) {
    pkg.build.nsis.shortcutName = "NOVA Desktop";
    pkg.build.nsis.uninstallDisplayName = "NOVA Desktop";
  }
}

fs.writeFileSync(file, JSON.stringify(pkg, null, 2), 'utf8');
console.log("Updated package.json build config for NOVA");
