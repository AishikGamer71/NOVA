const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

file = file.replace(
  "import Sphere from '@/components/dashboard/sphere'",
  "import ParticleNetwork from '@/components/dashboard/particle-network'"
);

file = file.replace(
  "<Sphere />",
  "<ParticleNetwork />"
);

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Updated dashboard to use ParticleNetwork');
