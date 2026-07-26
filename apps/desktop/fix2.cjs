const fs = require('fs');

let file = fs.readFileSync('src/pages/dashboard.tsx', 'utf8');

const badPart = `}: DashboardViewProps) {
  const {
      setChatInput('')`;

const fix = `}: DashboardViewProps) {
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
      setChatInput('')`;

file = file.replace(badPart, fix);
fs.writeFileSync('src/pages/dashboard.tsx', file);
console.log('Fixed file');
