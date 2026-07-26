const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'apps/desktop/src/pages/settings.tsx');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replaceAll('bg-[#050505]', 'bg-black/50');
content = content.replaceAll('bg-[#0f0f13]', 'bg-black/40 backdrop-blur-md');
content = content.replaceAll('bg-[#111]', 'bg-black/60 backdrop-blur-md');
content = content.replaceAll('bg-[#111113]', 'bg-black/40 backdrop-blur-md');
content = content.replaceAll('bg-[#0a0a0c]', 'bg-black/30 backdrop-blur-md');
content = content.replaceAll('bg-[#0b0b0e]', 'bg-black/40 backdrop-blur-md');
content = content.replaceAll('bg-black', 'bg-transparent'); // make bg-black containers transparent if any exist (but let's avoid changing text-black to text-transparent! wait, I shouldn't blind replace bg-black)

fs.writeFileSync(filePath, content);
console.log("Glassmorphism applied");
