const fs = require('fs');

let file = fs.readFileSync('src/store/settings-store.ts', 'utf8');

file = file.replace(
  "reasoningEffort: 'low' | 'medium' | 'high'",
  "reasoningEffort: 'none' | 'low' | 'medium' | 'high'"
);

file = file.replace(
  "setReasoningEffort: (reasoningEffort: 'low' | 'medium' | 'high') => void",
  "setReasoningEffort: (reasoningEffort: 'none' | 'low' | 'medium' | 'high') => void"
);

fs.writeFileSync('src/store/settings-store.ts', file);
console.log('Store updated');
