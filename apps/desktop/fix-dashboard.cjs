const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

// The file currently has:
// return (
//     \n      <div className="absolute inset-0 z-0 pointer-events-none">
//         <ParticleNetwork />
//       </div>
//       <div className="hidden lg:flex col-span-3 flex-col gap-4 h-full z-40">

const badRegex = /\\n\s*<div className="absolute inset-0 z-0 pointer-events-none">[\s\S]*?<\/div>\s*<div className="hidden lg:flex col-span-3 flex-col gap-4 h-full z-40">/;

file = file.replace(badRegex, 
  '<div className="flex-1 p-4 bg-white/2 grid grid-cols-12 gap-4 h-full overflow-hidden relative animate-in fade-in zoom-in duration-300 w-full">\n' +
  '      <div className="absolute inset-0 z-0 pointer-events-none">\n' +
  '        <ParticleNetwork />\n' +
  '      </div>\n' +
  '      <div className="hidden lg:flex col-span-3 flex-col gap-4 h-full z-40">'
);

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Fixed dashboard');
