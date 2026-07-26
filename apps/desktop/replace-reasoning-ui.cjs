const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

const startStr = `{/* Thinking Options */}`;
const endStr = `                  ))}
                </div>
              </div>
            </div>`;

const startIndex = file.indexOf(startStr);
const endIndex = file.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  const replaceEnd = endIndex + endStr.length;
  
  const replacement = `{/* Reasoning Effort */}
            <div className="flex flex-col gap-2">
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase">Reasoning Effort</span>
              <select 
                value={reasoningEffort} 
                onChange={(e) => setReasoningEffort(e.target.value as 'none'|'low'|'medium'|'high')}
                className="bg-black/50 border border-white/10 rounded-lg p-2 text-xs font-bold text-zinc-200 outline-none focus:border-emerald-500/50 transition-colors cursor-pointer"
              >
                <option value="none">None (Standard Mode)</option>
                <option value="low">Low (Faster)</option>
                <option value="medium">Medium (Balanced)</option>
                <option value="high">High (Deep Thinking)</option>
              </select>
            </div>`;

  file = file.substring(0, startIndex) + replacement + file.substring(replaceEnd);
  
  // also let's remove thinkingEnabled from the destructured hooks since we don't need it anymore to avoid ts warnings (optional but good)
  file = file.replace('thinkingEnabled, setThinkingEnabled, ', '');
  
  fs.writeFileSync('src/pages/dashboard.tsx', file);
  console.log('UI updated');
} else {
  console.log('Could not find block', startIndex, endIndex);
}
