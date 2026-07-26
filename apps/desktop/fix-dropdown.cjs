const fs = require('fs');
let file = fs.readFileSync('src/components/common/custom-select.tsx', 'utf8');

file = file.replace(
  'bg-black/50 border border-white/10 hover:border-emerald-500/50 rounded-lg p-2 flex items-center justify-between cursor-pointer transition-colors text-zinc-200 font-bold',
  'bg-zinc-950/40 backdrop-blur-md border border-white/10 hover:border-emerald-500/50 rounded-lg p-2 flex items-center justify-between cursor-pointer transition-colors text-zinc-200 font-bold'
);

file = file.replace(
  'absolute top-full left-0 right-0 mt-1 bg-zinc-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl z-[100] max-h-60 overflow-y-auto scrollbar-small',
  'absolute top-full left-0 right-0 mt-1 bg-zinc-950/60 backdrop-blur-xl border border-white/10 rounded-lg shadow-xl z-[100] max-h-60 overflow-y-auto scrollbar-small'
);

fs.writeFileSync('src/components/common/custom-select.tsx', file);
console.log('Fixed dropdown theme');
