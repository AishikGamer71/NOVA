const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

const regex = /export default function DashboardView\(\{\s+props,\s+stats,\s+chatHistory,\s+onVisionClick\s+\}: DashboardViewProps\) \{\s+const \{\s+setChatInput\(''\)\s+return\s+\}\s+if \(chatInput\.trim\(\) \|\| selectedFile\) \{/;

const fix = `export default function DashboardView({
  props,
  stats,
  chatHistory,
  onVisionClick
}: DashboardViewProps) {
  const {
    isSystemActive,
    isVideoOn,
    visionMode,
    startVision,
    activeStream,
    toggleMic,
    toggleSystem,
    isMicMuted
  } = props

  const scrollRef = useRef<HTMLDivElement>(null)
  const videoElementRef = useRef<HTMLVideoElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const faceScanInterval = useRef<NodeJS.Timeout | null>(null)

  const [modelsLoaded, setModelsLoaded] = useState(false)
  const { model, setModel, thinkingEnabled, setThinkingEnabled, reasoningEffort, setReasoningEffort } = useSettingsStore()

  const [networkStats, setNetworkStats] = useState({ ping: 24, rate: 1.2, tx: 40, rx: 60 })

  const [chatInput, setChatInput] = useState('')
  const [selectedFile, setSelectedFile] = useState<{name: string, path: string} | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSendChat = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    
    if (chatInput.trim() === '/clear') {
      await clearHistory()
      setChatInput('')
      return
    }

    if (chatInput.trim() || selectedFile) {`;

if (regex.test(file)) {
  file = file.replace(regex, fix);
  fs.writeFileSync('src/pages/dashboard.tsx', file);
  console.log('Fixed file');
} else {
  console.log('Regex failed');
}
