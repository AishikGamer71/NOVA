const fs = require('fs');

let dashboard = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

dashboard = dashboard.replace(/<div className="absolute inset-0 z-0 pointer-events-none">\s*<ParticleNetwork \/>\s*<\/div>/g, '');
dashboard = dashboard.replace(/import ParticleNetwork from '@\/components\/dashboard\/particle-network'\n/g, '');
fs.writeFileSync('src/pages/dashboard.tsx', dashboard);


let layout = fs.readFileSync('src/layouts/jarvis-layout.tsx', 'utf8');

if (!layout.includes('ParticleNetwork')) {
  layout = layout.replace("import DashboardView from '../pages/dashboard'", "import ParticleNetwork from '@/components/dashboard/particle-network'\nimport DashboardView from '../pages/dashboard'");
}

const layoutTarget = /<div className="flex-1 overflow-hidden relative bg-\[radial-gradient\(circle_at_center,var\(--tw-gradient-stops\)\)\] from-zinc-900\/50 via-black to-black">/;
layout = layout.replace(layoutTarget, `$&
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <ParticleNetwork />
        </div>`);

fs.writeFileSync('src/layouts/jarvis-layout.tsx', layout);
console.log('Moved ParticleNetwork to jarvis-layout');
