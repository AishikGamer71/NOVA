const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

// Add import if missing
if (!file.includes('useSettingsStore')) {
  file = file.replace(/import \* as faceapi from 'face-api\.js'/, "import * as faceapi from 'face-api.js'\nimport { useSettingsStore } from '../store/settings-store'\nimport { RiBrainLine } from 'react-icons/ri'");
}

// Add state destructing
const hookRegex = /const \[isSystemActive, setIsSystemActive\] = useState\(false\)/;
file = file.replace(hookRegex, "const [isSystemActive, setIsSystemActive] = useState(false)\n  const { model, setModel, thinkingEnabled, setThinkingEnabled, reasoningEffort, setReasoningEffort } = useSettingsStore()");

// Replace the optics block
const blockStartStr = `        <div
          className={\`\${glassPanel} h-70 shrink-0 flex flex-col p-1 overflow-hidden relative group\`}`;

// Let's find the indices manually to avoid regex multiline issues
const startIndex = file.indexOf(blockStartStr);
if (startIndex !== -1) {
  // Find the exact end of this block.
  const nextBlockStart = file.indexOf(`        <div
          className={\`\${glassPanel} h-32 shrink-0`, startIndex);
  
  if (nextBlockStart !== -1) {
    const newBlock = `        <div className={\`\${glassPanel} h-70 shrink-0 flex flex-col p-4 overflow-hidden relative group\`}>
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <span className="text-[11px] font-bold tracking-widest text-emerald-400 flex items-center gap-2">
              <RiBrainLine size={16} /> NEURAL CORE SETTINGS
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
          </div>

          <div className="flex flex-col gap-5 flex-1 overflow-y-auto scrollbar-small pr-1">
            {/* Model Selection */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase">Active Model</span>
              <select 
                value={model} 
                onChange={(e) => setModel(e.target.value)}
                className="bg-black/50 border border-white/10 rounded-lg p-2 text-xs font-bold text-zinc-200 outline-none focus:border-emerald-500/50 transition-colors cursor-pointer"
              >
                <optgroup label="Google">
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                </optgroup>
                <optgroup label="OpenAI">
                  <option value="gpt-4o">GPT-4o</option>
                  <option value="o1">o1 (Thinking)</option>
                  <option value="o3-mini">o3-mini (Thinking)</option>
                </optgroup>
                <optgroup label="Anthropic">
                  <option value="claude-3-7-sonnet">Claude 3.7 Sonnet</option>
                </optgroup>
                <optgroup label="DeepSeek">
                  <option value="deepseek-r1">DeepSeek R1</option>
                  <option value="deepseek-v3">DeepSeek V3</option>
                </optgroup>
              </select>
            </div>

            {/* Thinking Options */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase border-b border-white/5 pb-1">Thinking Options</span>
              
              <div className="flex items-center justify-between mt-1">
                <span className="text-[11px] font-semibold text-zinc-300">Enable Deep Reasoning</span>
                <button
                  onClick={() => setThinkingEnabled(!thinkingEnabled)}
                  className={\`w-10 h-5 rounded-full p-0.5 transition-colors \${thinkingEnabled ? 'bg-emerald-500' : 'bg-zinc-700'}\`}
                >
                  <div className={\`w-4 h-4 bg-white rounded-full transition-transform \${thinkingEnabled ? 'translate-x-5' : 'translate-x-0'}\`} />
                </button>
              </div>

              <div className={\`flex flex-col gap-2 transition-opacity duration-300 \${thinkingEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}\`}>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-semibold text-zinc-400">Reasoning Effort</span>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">{reasoningEffort}</span>
                </div>
                <div className="flex gap-1.5">
                  {(['low', 'medium', 'high'] as const).map(effort => (
                    <button
                      key={effort}
                      onClick={() => setReasoningEffort(effort as 'low'|'medium'|'high')}
                      className={\`flex-1 py-1.5 rounded text-[10px] font-bold tracking-widest uppercase transition-all \${reasoningEffort === effort ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-black/30 text-zinc-500 border border-transparent hover:bg-black/50'}\`}
                    >
                      {effort}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
`;
    
    file = file.substring(0, startIndex) + newBlock + file.substring(nextBlockStart);
  } else {
    console.log("Could not find next block end.");
  }
} else {
  console.log("Could not find start index.");
}

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Successfully updated dashboard.tsx with Neural Core Settings!');
