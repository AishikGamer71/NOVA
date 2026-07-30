const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

// 1. Find the 60vh container and remove it
const centerDivRegex = /<div\s+className=\{\\\w-\[60vh\] h-\[60vh\] max-w-full transition-all duration-1000 \$\\{isSystemActive \? 'opacity-100 scale-100' : 'opacity-85 scale-90 grayscale'\\}\\\\}\s*>\s*<ParticleNetwork \/>\s*<\/div>/;

file = file.replace(centerDivRegex, '');

// 2. Insert <ParticleNetwork /> as the first child of the root div
// The root div is:
// <div className="flex-1 p-4 bg-white/2 grid grid-cols-12 gap-4 h-full overflow-hidden relative animate-in fade-in zoom-in duration-300 w-full">

const rootDivRegex = /(<div className="flex-1 p-4 bg-white\/2 grid grid-cols-12 gap-4 h-full overflow-hidden relative animate-in fade-in zoom-in duration-300 w-full">)/;

file = file.replace(rootDivRegex, "\\n      <div className=\"absolute inset-0 z-0 pointer-events-none\">\n        <ParticleNetwork />\n      </div>");

// Since the grid items are z-40, having the bg at z-0 inside an absolute inset-0 is perfect.

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Moved ParticleNetwork');
