const fs = require('fs');
let file = fs.readFileSync('src/IndexRoot.tsx', 'utf8');

file = file.replace(
  '<div className="absolute inset-0 z-[-1] pointer-events-none">',
  '<div className="absolute inset-0 z-0 pointer-events-none">'
);

fs.writeFileSync('src/IndexRoot.tsx', file);
console.log('Fixed z-index');
