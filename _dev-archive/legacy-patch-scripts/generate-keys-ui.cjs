const fs = require('fs');

const API_PROVIDERS = [
  { id: 'gemini', label: 'Google AI Studio / Gemini Core', envKey: 'GEMINI_API_KEY', placeholder: 'AQ.A...jQKg / AIzaSy_...' },
  { id: 'groq', label: 'Groq Fast Inferencing', envKey: 'GROQ_API_KEY', placeholder: 'gsk_...' },
  { id: 'hf', label: 'HuggingFace', envKey: 'HF_TOKEN', placeholder: 'Paste HuggingFace key' },
  { id: 'tavily', label: 'Tailvy Builder Agent', envKey: 'TAVILY_API_KEY', placeholder: 'tvly-...' },
  { id: 'fireworks', label: 'Fireworks AI', envKey: 'FIREWORKS_API_KEY', placeholder: 'Paste Fireworks AI key' },
  { id: 'openrouter', label: 'OpenRouter', envKey: 'OPENROUTER_API_KEY', placeholder: 'Paste OpenRouter key' },
  { id: 'anthropic', label: 'Anthropic', envKey: 'ANTHROPIC_API_KEY', placeholder: 'Paste Anthropic key' },
  { id: 'xai', label: 'xAI', envKey: 'XAI_API_KEY', placeholder: 'Paste xAI key' },
  { id: 'deepseek', label: 'DeepSeek', envKey: 'DEEPSEEK_API_KEY', placeholder: 'Paste DeepSeek key' },
  { id: 'minimax', label: 'MiniMax', envKey: 'MINIMAX_API_KEY', placeholder: 'Paste MiniMax key' },
  { id: 'minimax_china', label: 'MiniMax (China)', envKey: 'MINIMAX_CHINA_API_KEY', placeholder: 'Paste MiniMax (China) key' },
  { id: 'opencode_zen', label: 'OpenCode Zen', envKey: 'OPENCODE_ZEN_API_KEY', placeholder: 'Paste OpenCode Zen key' },
  { id: 'opencode_go', label: 'OpenCode Go', envKey: 'OPENCODE_GO_API_KEY', placeholder: 'Paste OpenCode Go key' },
  { id: 'nvidia_nim', label: 'NVIDIA NIM', envKey: 'NVIDIA_NIM_API_KEY', placeholder: 'nvap...Mn-s' },
  { id: 'ollama', label: 'Ollama Cloud', envKey: 'OLLAMA_CLOUD_API_KEY', placeholder: 'Paste Ollama Cloud key' },
  { id: 'lm_studio', label: 'LM Studio', envKey: 'LM_STUDIO_API_KEY', placeholder: 'Paste LM Studio key' },
  { id: 'xiaomi_mimo', label: 'Xiaomi MiMo', envKey: 'XIAOMI_MIMO_API_KEY', placeholder: 'Paste Xiaomi MiMo key' },
  { id: 'arcee', label: 'Arcee AI', envKey: 'ARCEE_AI_API_KEY', placeholder: 'Paste Arcee AI key' },
  { id: 'gmi', label: 'GMI Cloud', envKey: 'GMI_CLOUD_API_KEY', placeholder: 'Paste GMI Cloud key' },
  { id: 'azure', label: 'Azure Foundry', envKey: 'AZURE_FOUNDRY_API_KEY', placeholder: 'Paste Azure Foundry key' },
  { id: 'alibaba', label: 'Alibaba Cloud (Coding Plan)', envKey: 'ALIBABA_CLOUD_API_KEY', placeholder: 'Paste Alibaba Cloud (Coding Plan) key' },
  { id: 'deepinfra', label: 'DeepInfra', envKey: 'DEEPINFRA_API_KEY', placeholder: 'Paste DeepInfra key' },
  { id: 'github_copilot', label: 'GitHub Copilot', envKey: 'GITHUB_COPILOT_API_KEY', placeholder: 'Paste GitHub Copilot key' },
  { id: 'kilo_code', label: 'Kilo Code', envKey: 'KILO_CODE_API_KEY', placeholder: 'Paste Kilo Code key' },
  { id: 'kimi_coding', label: 'Kimi / Kimi Coding Plan', envKey: 'KIMI_API_KEY', placeholder: 'Paste Kimi / Kimi Coding Plan key' },
  { id: 'moonshot', label: 'Kimi / Moonshot (China)', envKey: 'MOONSHOT_API_KEY', placeholder: 'Paste Kimi / Moonshot (China) key' },
  { id: 'novita', label: 'NovitaAI', envKey: 'NOVITA_AI_API_KEY', placeholder: 'Paste NovitaAI key' },
  { id: 'openai', label: 'OpenAI API', envKey: 'OPENAI_API_KEY', placeholder: 'Paste OpenAI API key' },
  { id: 'qwen', label: 'Qwen Cloud', envKey: 'QWEN_CLOUD_API_KEY', placeholder: 'Paste Qwen Cloud key' },
  { id: 'stepfun', label: 'StepFun Step Plan', envKey: 'STEPFUN_API_KEY', placeholder: 'Paste StepFun Step Plan key' },
  { id: 'tencent', label: 'Tencent TokenHub', envKey: 'TENCENT_API_KEY', placeholder: 'Paste Tencent TokenHub key' },
  { id: 'upstage', label: 'Upstage Solar', envKey: 'UPSTAGE_SOLAR_API_KEY', placeholder: 'Paste Upstage Solar key' },
  { id: 'zai_glm', label: 'Z.AI (GLM)', envKey: 'ZAI_GLM_API_KEY', placeholder: '3662...7VtH' }
];

let file = fs.readFileSync('src/pages/settings.tsx', 'utf8');

// 1. Replace the state variables
const stateRegex = /const \[geminiKey, setGeminiKey\] = useState\(''\)[\s\S]*?const \[tailvyKey, setTailvyKey\] = useState\(''\)/;
const newStates = `const [apiKeys, setApiKeys] = useState<Record<string, string>>({})`;
file = file.replace(stateRegex, newStates);

// 2. Replace the saveApiKeys function
const saveApiRegex = /const saveApiKeys = async \(\) => \{[\s\S]*?alert\([\s\S]*?'All Neural Uplinks \(API Keys\) secured locally and in OS Vault\. Restart AI modules to apply\.'[\s\S]*?\)\s*\}/;
const newSave = `
  const saveApiKeys = async () => {
    if (window.hermesDesktop) {
      try {
        const providers = ${JSON.stringify(API_PROVIDERS)};
        // Show saving state or just iterate
        for (const provider of providers) {
          const val = apiKeys[provider.id];
          if (val) {
            await window.hermesDesktop.api({ path: '/api/env', method: 'PUT', body: { key: provider.envKey, value: val } });
          }
        }
      } catch (e) {
        console.error('Failed to save to Hermes', e)
      }
    }
    alert(
      'All Neural Uplinks (API Keys) secured locally and in OS Vault. Restart AI modules to apply.'
    )
  }
`;
file = file.replace(saveApiRegex, newSave.trim());

// 3. Replace the keys grid UI
const uiRegex = /<div className="grid grid-cols-1 md:grid-cols-2 gap-6">[\s\S]*?<div className="bg-\[#050505\] border border-white\/5 p-4 rounded-xl mt-2 flex items-start gap-3">/
const newUi = `<div className="flex flex-col gap-1 max-h-[500px] overflow-y-auto pr-2 scrollbar-small">
                    {${JSON.stringify(API_PROVIDERS)}.map((provider) => (
                      <div key={provider.id} className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-3 rounded-lg border-b border-white/5 hover:bg-white/5 transition-colors">
                        <label className="text-[11px] text-zinc-300 font-bold flex items-center gap-2 flex-shrink-0 md:w-1/3">
                          <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
                          {provider.label}
                        </label>
                        <div className="flex-1 w-full md:max-w-md">
                          <input
                            type="password"
                            value={apiKeys[provider.id] || ''}
                            onChange={(e) => setApiKeys(prev => ({ ...prev, [provider.id]: e.target.value }))}
                            placeholder={provider.placeholder}
                            className="bg-transparent border border-transparent hover:border-white/10 rounded-md px-3 py-1.5 outline-none text-xs font-mono text-zinc-100 w-full placeholder:text-zinc-700 focus:border-white/30 focus:bg-[#050505] transition-all"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#050505] border border-white/5 p-4 rounded-xl mt-2 flex items-start gap-3">`;
file = file.replace(uiRegex, newUi);

fs.writeFileSync('src/pages/settings.tsx', file);
console.log('Successfully updated settings.tsx!');
