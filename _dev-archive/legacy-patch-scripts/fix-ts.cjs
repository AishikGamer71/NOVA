const fs = require('fs');
let file = fs.readFileSync('src/components/dashboard/particle-network.tsx', 'utf8');

file = file.replace(
  "const brightness = (la.linkBrightness + lb.linkBrightness) / 2",
  "const brightness = ((la.linkBrightness || 0) + (lb.linkBrightness || 0)) / 2"
);

fs.writeFileSync('src/components/dashboard/particle-network.tsx', file);
console.log('Fixed TS error');
