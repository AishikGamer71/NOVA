const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

const regex = /<div\s+className=\{`w-\[60vh\] h-\[60vh\] max-w-full transition-all duration-1000 \$\{isSystemActive \? 'opacity-100 scale-100' : 'opacity-85 scale-90 grayscale'\}`\}\s*>\s*<ParticleNetwork \/>\s*<\/div>/;

file = file.replace(regex, '');

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Removed duplicate ParticleNetwork container');
