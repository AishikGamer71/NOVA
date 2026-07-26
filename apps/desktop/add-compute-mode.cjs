const fs = require('fs');
let file = fs.readFileSync('src/store/settings-store.ts', 'utf8');

file = file.replace(
  "  model: string\n  thinkingEnabled: boolean",
  "  computeMode: 'local' | 'cloud' | 'adaptive'\n  model: string\n  thinkingEnabled: boolean"
);

file = file.replace(
  "  setModel: (model: string) => void\n  setThinkingEnabled: (thinkingEnabled: boolean) => void",
  "  setComputeMode: (mode: 'local' | 'cloud' | 'adaptive') => void\n  setModel: (model: string) => void\n  setThinkingEnabled: (thinkingEnabled: boolean) => void"
);

file = file.replace(
  "      uiSoundEffects: true,\n      model: 'gemini-2.5-pro',",
  "      uiSoundEffects: true,\n      computeMode: 'adaptive',\n      model: 'gemini-2.5-pro',"
);

file = file.replace(
  "      setUiSoundEffects: (uiSoundEffects) => set({ uiSoundEffects }),\n      setModel: (model) => set({ model }),",
  "      setUiSoundEffects: (uiSoundEffects) => set({ uiSoundEffects }),\n      setComputeMode: (computeMode) => set({ computeMode }),\n      setModel: (model) => set({ model }),"
);

fs.writeFileSync('src/store/settings-store.ts', file);
console.log('Store updated');
