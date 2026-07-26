const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

// Add import Sphere back
if (!file.includes("import Sphere")) {
  file = file.replace(
    "import ParticleNetwork from '@/components/dashboard/particle-network'",
    "import ParticleNetwork from '@/components/dashboard/particle-network'\nimport Sphere from '@/components/dashboard/sphere'"
  );
}

// Replace the ParticleNetwork in the 60vh container with Sphere
// We will look for exactly the 60vh container structure
const targetStr = \<div
            className={\\\w-[60vh] h-[60vh] max-w-full transition-all duration-1000 \$\\{isSystemActive ? 'opacity-100 scale-100' : 'opacity-85 scale-90 grayscale'\\}\\\}
          >
            <ParticleNetwork />
          </div>\;

const replacement = \<div
            className={\\\w-[60vh] h-[60vh] max-w-full transition-all duration-1000 \$\\{isSystemActive ? 'opacity-100 scale-100' : 'opacity-85 scale-90 grayscale'\\}\\\}
          >
            <Sphere />
          </div>\;

file = file.replace(targetStr, replacement);

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Restored Sphere');
