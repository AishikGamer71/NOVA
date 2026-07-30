const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

const startStr = `{/* Model Selection */}`;
const endStr = `              </select>
            </div>
          </div>
        </div>`;

const startIndex = file.indexOf(startStr);
const endIndex = file.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  const replaceEnd = endIndex + endStr.length;
  
  const replacement = `{/* Model and Reasoning Side-by-Side */}
            <div className="flex gap-2 w-full">
              {/* Model Selection */}
              <div className="flex flex-col gap-2 flex-1 w-1/2">
                <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase truncate">Active Model</span>
                <select 
                  value={model} 
                  onChange={(e) => setModel(e.target.value)}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-[11px] font-bold text-zinc-200 outline-none focus:border-emerald-500/50 transition-colors cursor-pointer w-full text-ellipsis"
                >
                  <optgroup label="Google">
                    <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                    <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                  </optgroup>
                  <optgroup label="OpenAI">
                    <option value="gpt-4o">GPT-4o</option>
                    <option value="o1">o1</option>
                    <option value="o3-mini">o3-mini</option>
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

              {/* Reasoning Effort */}
              <div className="flex flex-col gap-2 flex-1 w-1/2">
                <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase truncate">Reasoning</span>
                <select 
                  value={reasoningEffort} 
                  onChange={(e) => setReasoningEffort(e.target.value as 'none'|'low'|'medium'|'high')}
                  className="bg-black/50 border border-white/10 rounded-lg p-2 text-[11px] font-bold text-zinc-200 outline-none focus:border-emerald-500/50 transition-colors cursor-pointer w-full text-ellipsis"
                >
                  <option value="none">None</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
          </div>
        </div>`;

  file = file.substring(0, startIndex) + replacement + file.substring(replaceEnd);
  fs.writeFileSync('src/pages/dashboard.tsx', file);
  console.log('UI updated');
} else {
  console.log('Could not find exact boundaries for replacement.');
}
