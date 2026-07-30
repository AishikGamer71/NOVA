const fs = require('fs');
let file = fs.readFileSync('src/layouts/jarvis-layout.tsx', 'utf8');

file = file.replace(
  '<div className="h-full w-full bg-black text-zinc-100 font-sans overflow-hidden select-none flex flex-col relative pb-5">',
  '<div className="h-full w-full bg-transparent text-zinc-100 font-sans overflow-hidden select-none flex flex-col relative pb-5">'
);

fs.writeFileSync('src/layouts/jarvis-layout.tsx', file);
console.log('Fixed background');
