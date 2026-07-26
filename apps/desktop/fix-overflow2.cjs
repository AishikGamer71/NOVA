const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

file = file.replace(
  'h-70 shrink-0 flex flex-col p-4 overflow-hidden relative group',
  'h-70 shrink-0 flex flex-col p-4 relative group'
);

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Fixed overflow 2');
