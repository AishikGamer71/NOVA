const fs = require('fs');
let file = fs.readFileSync('src/layouts/jarvis-layout.tsx', 'utf8');

const replaceStr = `          <div className="hidden lg:flex items-center gap-3">
          <RiShieldFlashLine className="text-emerald-500 text-xl animate-pulse" />
          <div className="flex flex-col leading-none">
            <span className="font-black tracking-[0.2em] text-sm text-zinc-100">JARVIS AI</span>
            <span className="text-[11px] font-mono text-emerald-500/60 tracking-widest">
              NEURAL INTERFACE
            </span>
          </div>
        </div>

        <div className="hidden md:flex gap-2 bg-zinc-950/40 backdrop-blur-md border border-white/10 p-1 rounded-lg shadow-xl z-[5]">
          {NAVIGATION_MODULES
            .filter((tab) => !hiddenTabs.includes(tab.id) || tab.isCore)
            .map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <motion.button`;

const safeReplace = file.replace(/<div className="hidden lg:flex items-center gap-3">\s*<RiShieldFlashLine className="text-emerald-500 text-xl animate-pulse" \/>\s*<div className="flex flex-col leading-none">\s*<span className="font-black tracking-\[0\.2em\] text-sm text-zinc-100">JARVIS AI<\/span>\s*<motion\.button/s, replaceStr);

fs.writeFileSync('src/layouts/jarvis-layout.tsx', safeReplace);
console.log('Fixed syntax error in jarvis-layout');
