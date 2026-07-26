const fs = require('fs');
let file = fs.readFileSync('src/components/dashboard/particle-network.tsx', 'utf8');

file = file.replace(/\\`/g, '`');
file = file.replace(/\\\$\{/g, '${');

fs.writeFileSync('src/components/dashboard/particle-network.tsx', file);
console.log('Fixed escaping');
