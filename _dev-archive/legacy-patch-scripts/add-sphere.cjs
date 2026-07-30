const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

if (!file.includes("import Sphere")) {
  file = file.replace(
    "import ParticleNetwork from '@/components/dashboard/particle-network'",
    "import ParticleNetwork from '@/components/dashboard/particle-network'\nimport Sphere from '@/components/dashboard/sphere'"
  );
}

const targetRegex = /(<div className="absolute bottom-10 z-50">)/;

const sphereCode = `
          <div
            className={\`w-[60vh] h-[60vh] max-w-full transition-all duration-1000 \${isSystemActive ? 'opacity-100 scale-100' : 'opacity-85 scale-90 grayscale'}\`}
          >
            <Sphere />
          </div>
`;

if (!file.includes("<Sphere />")) {
  file = file.replace(targetRegex, sphereCode + "\n$1");
}

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Added Sphere back');
