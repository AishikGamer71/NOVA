const fs = require('fs');

let layout = fs.readFileSync('src/layouts/jarvis-layout.tsx', 'utf8');

// 1. Remove ParticleNetwork import and component from jarvis-layout.tsx
layout = layout.replace(/import ParticleNetwork from '@\/components\/dashboard\/particle-network'\n/g, '');
layout = layout.replace(/<div className="absolute inset-0 z-\[1\] pointer-events-none">\s*<ParticleNetwork \/>\s*<\/div>/g, '');

// 2. Remove the solid background from the main flex container in jarvis-layout.tsx so we can see through it
layout = layout.replace(
  'bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black',
  'bg-transparent'
);

// 3. Fix the broken NEURAL INTERFACE text and apply the blur effect to the tabs
const searchStr = `          <div className="hidden lg:flex items-center gap-3">
            <RiShieldFlashLine className="text-emerald-500 text-xl animate-pulse" />
            <div className="flex flex-col leading-none">
              <span className="font-black tracking-[0.2em] text-sm text-zinc-100">JARVIS AI</span>
                  <motion.button`;

const replaceStr = `          <div className="hidden lg:flex items-center gap-3">
            <RiShieldFlashLine className="text-emerald-500 text-xl animate-pulse" />
            <div className="flex flex-col leading-none">
              <span className="font-black tracking-[0.2em] text-sm text-zinc-100">JARVIS AI</span>
              <span className="text-[11px] font-mono text-emerald-500/60 tracking-widest">
                NEURAL INTERFACE
              </span>
            </div>
          </div>

          <div className="hidden md:flex gap-2 bg-zinc-950/40 backdrop-blur-md border border-white/10 p-1 rounded-lg shadow-xl">
            {NAVIGATION_MODULES
              .filter((tab) => !hiddenTabs.includes(tab.id) || tab.isCore)
              .map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <motion.button`;

layout = layout.replace(searchStr, replaceStr);
fs.writeFileSync('src/layouts/jarvis-layout.tsx', layout);


let indexRoot = fs.readFileSync('src/IndexRoot.tsx', 'utf8');

// Add ParticleNetwork import
if (!indexRoot.includes('ParticleNetwork')) {
  indexRoot = indexRoot.replace(
    "import TitleBar from '@/components/common/titlebar'",
    "import TitleBar from '@/components/common/titlebar'\nimport ParticleNetwork from '@/components/dashboard/particle-network'"
  );
}

// Add ParticleNetwork to the root layout behind everything
const rootSearch = /<div className="flex flex-col h-screen w-screen bg-transparent overflow-hidden relative border border-emerald-500\/20 rounded-xl">/;
const rootReplace = `<div className="flex flex-col h-screen w-screen bg-transparent overflow-hidden relative border border-emerald-500/20 rounded-xl">
      <div className="absolute inset-0 z-[-1] pointer-events-none">
        <ParticleNetwork />
      </div>`;

indexRoot = indexRoot.replace(rootSearch, rootReplace);
fs.writeFileSync('src/IndexRoot.tsx', indexRoot);

console.log('Done refactoring');
