const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

file = file.replace(
  '<div className="flex flex-col gap-5 flex-1 overflow-y-auto scrollbar-small pr-1">',
  '<div className="flex flex-col gap-5 flex-1 pr-1">'
);

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Fixed scrolling dropdown');
