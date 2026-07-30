const fs = require('fs');
let file = fs.readFileSync('src/components/common/custom-select.tsx', 'utf8');

file = file.replace(
  'absolute top-full left-0 right-0 mt-1 bg-zinc-950/60 backdrop-blur-xl border border-white/10 rounded-lg shadow-xl z-[100] max-h-60 overflow-y-auto scrollbar-small',
  'absolute top-full left-0 right-0 mt-1 bg-[#050505] border border-white/10 rounded-lg shadow-xl z-[100] max-h-60 overflow-y-auto scrollbar-small'
);

fs.writeFileSync('src/components/common/custom-select.tsx', file);
console.log('Fixed dropdown color');
