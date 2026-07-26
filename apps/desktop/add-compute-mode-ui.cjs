const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

// 1. Add computeMode to destructuring
file = file.replace(
  "const { model, setModel, thinkingEnabled, setThinkingEnabled, reasoningEffort, setReasoningEffort } = useSettingsStore()",
  "const { model, setModel, thinkingEnabled, setThinkingEnabled, reasoningEffort, setReasoningEffort, computeMode, setComputeMode } = useSettingsStore()"
);

// 2. Insert the Compute Mode UI block
const insertPoint = "{/* Model Selection */}";
const computeModeUI = `{/* Compute Mode */}
            <div className="flex flex-col gap-2 border-b border-white/5 pb-3">
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase">Compute Mode</span>
              <div className="flex gap-1.5">
                {(['local', 'cloud', 'adaptive'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setComputeMode(mode as 'local'|'cloud'|'adaptive')}
                    className={\`flex-1 py-1.5 rounded text-[10px] font-bold tracking-widest uppercase transition-all \${computeMode === mode ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-black/30 text-zinc-500 border border-transparent hover:bg-black/50'}\`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Model Selection */}`;

file = file.replace(insertPoint, computeModeUI);
fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('UI updated');
