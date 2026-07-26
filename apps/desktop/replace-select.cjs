const fs = require('fs');
let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

if (!file.includes('CustomSelect')) {
  file = file.replace(
    "import ParticleNetwork from '@/components/dashboard/particle-network'",
    "import ParticleNetwork from '@/components/dashboard/particle-network'\nimport { CustomSelect } from '@/components/common/custom-select'"
  );
}

const arraysToAdd = `
const modelGroups = [
  {
    label: "Google",
    options: [
      { label: "Gemini 2.5 Pro", value: "gemini-2.5-pro" },
      { label: "Gemini 2.5 Flash", value: "gemini-2.5-flash" }
    ]
  },
  {
    label: "OpenAI",
    options: [
      { label: "GPT-4o", value: "gpt-4o" },
      { label: "o1", value: "o1" },
      { label: "o3-mini", value: "o3-mini" }
    ]
  },
  {
    label: "Anthropic",
    options: [
      { label: "Claude 3.7 Sonnet", value: "claude-3-7-sonnet" }
    ]
  },
  {
    label: "DeepSeek",
    options: [
      { label: "DeepSeek R1", value: "deepseek-r1" },
      { label: "DeepSeek V3", value: "deepseek-v3" }
    ]
  }
];

const reasoningOptions = [
  { label: "None", value: "none" },
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" }
];
`;

if (!file.includes('modelGroups')) {
  file = file.replace("export default function DashboardView({", arraysToAdd + "\nexport default function DashboardView({");
}

const selectModelRegex = /<select[\s\S]*?value=\{model\}[\s\S]*?onChange=\{\(e\) => setModel\(e\.target\.value\)\}[\s\S]*?<\/select>/;
file = file.replace(selectModelRegex, '<CustomSelect value={model} onChange={setModel} groups={modelGroups} />');

const selectReasoningRegex = /<select[\s\S]*?value=\{reasoningEffort\}[\s\S]*?onChange=\{\(e\) => setReasoningEffort\(e\.target\.value as 'none'\|'low'\|'medium'\|'high'\)\}[\s\S]*?<\/select>/;
file = file.replace(selectReasoningRegex, "<CustomSelect value={reasoningEffort} onChange={(val) => setReasoningEffort(val as 'none'|'low'|'medium'|'high')} options={reasoningOptions} />");

fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Updated dashboard selects');
