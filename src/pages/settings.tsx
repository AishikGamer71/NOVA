import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as faceapi from 'face-api.js'
import { GiArtificialIntelligence } from 'react-icons/gi'
import {
  RiKey2Line,
  RiSave3Line,
  RiUserVoiceLine,
  RiUserLine,
  RiLockPasswordLine,
  RiScan2Line,
  RiAddLine,
  RiRecordCircleLine,
  RiLock2Line,
  RiSettings4Line,
  RiShieldKeyholeLine,
  RiPlugLine,
  RiBrainLine,
  RiCloudLine,
  RiCpuLine,
  RiTerminalWindowLine,
  RiRefreshLine,
  RiDownloadCloud2Line,
  RiRocketLine,
  RiLayoutGridLine,
  RiInformationLine,
  RiErrorWarningLine,
  RiDeleteBin7Line
} from 'react-icons/ri'

import { useSettingsStore } from '../store/settings-store'
import { NAVIGATION_MODULES } from '../config/navigation'

interface SettingsProps {
  isSystemActive: boolean
}

type TabType = 'about' | 'general' | 'behaviors' | 'ai' | 'keys' | 'security'

const SettingsView = ({ isSystemActive }: SettingsProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('about')

  const { hiddenTabs, toggleTabVisibility, voice, setVoice, temperature, setTemperature, maxTokens, setMaxTokens, alwaysOnTop, setAlwaysOnTop, autoStart, setAutoStart, storagePath, setStoragePath, uiSoundEffects, setUiSoundEffects, localEndpoint, setLocalEndpoint } = useSettingsStore()
  const [selectedGender, setSelectedGender] = useState<'MALE' | 'FEMALE'>(
    ['Charon', 'Fenrir', 'Puck'].includes(voice) ? 'MALE' : 'FEMALE'
  )
  const [personality, setPersonality] = useState('')
  const [userName, setUserName] = useState(localStorage.getItem('jarvis_user_name') || '')

  const [apiKeys, setApiKeys] = useState<Record<string, string>>({})

  const [isSecurityUnlocked, setIsSecurityUnlocked] = useState(false)
  const [authPin, setAuthPin] = useState('')
  const [authError, setAuthError] = useState(false)

  const [newPin, setNewPin] = useState('')
  const [faceCount, setFaceCount] = useState(0)

  const [isScanningFace, setIsScanningFace] = useState(false)
  const [enrollStatus, setEnrollStatus] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)

  const [appVersion, setAppVersion] = useState('1.1.5')
  const [updateStatus, setUpdateStatus] = useState<
    'idle' | 'checking' | 'available' | 'downloading' | 'ready' | 'error'
  >('idle')
  const [updateVersion, setUpdateVersion] = useState('')
  const [updateNotes, setUpdateNotes] = useState('No new updates detected.')
  const [downloadProgress, setDownloadProgress] = useState(0)

  useEffect(() => {
    if (window.electron?.ipcRenderer) {
      window.electron.ipcRenderer.invoke('get-personality').then((res) => {
        setPersonality(res || '')
      })
      window.electron.ipcRenderer
        .invoke('check-vault-status')
        .then((res) => setFaceCount(res?.faceCount || 0))

      window.electron.ipcRenderer.invoke('get-app-version').then((v) => setAppVersion(v))

      window.electron.ipcRenderer.on('updater-event', (_e, { status, data, error }) => {
        if (status === 'checking') setUpdateStatus('checking')
        if (status === 'available') {
          setUpdateStatus('available')
          setUpdateVersion(data.version)
          setUpdateNotes(data.releaseNotes || 'Bug fixes and performance improvements.')
        }
        if (status === 'not-available') {
          setUpdateStatus('idle')
          setUpdateNotes('System is up to date.')
        }
        if (status === 'downloading') {
          setUpdateStatus('downloading')
          setDownloadProgress(Math.round(data.percent))
        }
        if (status === 'downloaded') setUpdateStatus('ready')
        if (status === 'error') {
          setUpdateStatus('error')
          setUpdateNotes(`Error: ${error}`)
        }
      })
    }
    return () => {
      if (window.electron?.ipcRenderer)
        window.electron.ipcRenderer.removeAllListeners('updater-event')
    }
  }, [])

  const checkForUpdates = () => window.electron.ipcRenderer.invoke('check-for-updates')
  const downloadUpdate = () => window.electron.ipcRenderer.invoke('download-update')
  const installUpdate = () => window.electron.ipcRenderer.invoke('install-update')

  const handleVoiceChange = (v: string) => {
    if (isSystemActive) return
    setVoice(v)

    const utterance = new SpeechSynthesisUtterance('Hello there, I am NOVA.')
    const voices = window.speechSynthesis.getVoices()
    if (voices.length > 0) {
      if (['Charon', 'Fenrir', 'Puck'].includes(v)) {
        utterance.voice = voices.find(vo => vo.name.toLowerCase().includes('male') || vo.name.toLowerCase().includes('david') || vo.name.toLowerCase().includes('mark')) || voices[0]
      } else {
        utterance.voice = voices.find(vo => vo.name.toLowerCase().includes('female') || vo.name.toLowerCase().includes('zira') || vo.name.toLowerCase().includes('samantha')) || voices[0]
      }
    }
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const handlePersonalityChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    const words = text
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0)
    if (words.length <= 150) setPersonality(text)
  }

  const savePersonality = async () => {
    if (window.electron?.ipcRenderer) {
      await window.electron.ipcRenderer.invoke('set-personality', personality)
      alert('Personality Matrix Saved Securely to OS.')
    }
  }

  const saveUserName = () => {
    localStorage.setItem('jarvis_user_name', userName)
    alert('User Designation Saved.')
  }

  const saveApiKeys = async () => {
    if (window.hermesDesktop) {
      try {
        const providers = [{"id":"gemini","label":"Google AI Studio / Gemini Core","envKey":"GEMINI_API_KEY","placeholder":"AQ.A...jQKg / AIzaSy_..."},{"id":"groq","label":"Groq Fast Inferencing","envKey":"GROQ_API_KEY","placeholder":"gsk_..."},{"id":"hf","label":"HuggingFace","envKey":"HF_TOKEN","placeholder":"Paste HuggingFace key"},{"id":"tavily","label":"Tailvy Builder Agent","envKey":"TAVILY_API_KEY","placeholder":"tvly-..."},{"id":"fireworks","label":"Fireworks AI","envKey":"FIREWORKS_API_KEY","placeholder":"Paste Fireworks AI key"},{"id":"openrouter","label":"OpenRouter","envKey":"OPENROUTER_API_KEY","placeholder":"Paste OpenRouter key"},{"id":"anthropic","label":"Anthropic","envKey":"ANTHROPIC_API_KEY","placeholder":"Paste Anthropic key"},{"id":"xai","label":"xAI","envKey":"XAI_API_KEY","placeholder":"Paste xAI key"},{"id":"deepseek","label":"DeepSeek","envKey":"DEEPSEEK_API_KEY","placeholder":"Paste DeepSeek key"},{"id":"minimax","label":"MiniMax","envKey":"MINIMAX_API_KEY","placeholder":"Paste MiniMax key"},{"id":"minimax_china","label":"MiniMax (China)","envKey":"MINIMAX_CHINA_API_KEY","placeholder":"Paste MiniMax (China) key"},{"id":"opencode_zen","label":"OpenCode Zen","envKey":"OPENCODE_ZEN_API_KEY","placeholder":"Paste OpenCode Zen key"},{"id":"opencode_go","label":"OpenCode Go","envKey":"OPENCODE_GO_API_KEY","placeholder":"Paste OpenCode Go key"},{"id":"nvidia_nim","label":"NVIDIA NIM","envKey":"NVIDIA_NIM_API_KEY","placeholder":"nvap...Mn-s"},{"id":"ollama","label":"Ollama Cloud","envKey":"OLLAMA_CLOUD_API_KEY","placeholder":"Paste Ollama Cloud key"},{"id":"lm_studio","label":"LM Studio","envKey":"LM_STUDIO_API_KEY","placeholder":"Paste LM Studio key"},{"id":"xiaomi_mimo","label":"Xiaomi MiMo","envKey":"XIAOMI_MIMO_API_KEY","placeholder":"Paste Xiaomi MiMo key"},{"id":"arcee","label":"Arcee AI","envKey":"ARCEE_AI_API_KEY","placeholder":"Paste Arcee AI key"},{"id":"gmi","label":"GMI Cloud","envKey":"GMI_CLOUD_API_KEY","placeholder":"Paste GMI Cloud key"},{"id":"azure","label":"Azure Foundry","envKey":"AZURE_FOUNDRY_API_KEY","placeholder":"Paste Azure Foundry key"},{"id":"alibaba","label":"Alibaba Cloud (Coding Plan)","envKey":"ALIBABA_CLOUD_API_KEY","placeholder":"Paste Alibaba Cloud (Coding Plan) key"},{"id":"deepinfra","label":"DeepInfra","envKey":"DEEPINFRA_API_KEY","placeholder":"Paste DeepInfra key"},{"id":"github_copilot","label":"GitHub Copilot","envKey":"GITHUB_COPILOT_API_KEY","placeholder":"Paste GitHub Copilot key"},{"id":"kilo_code","label":"Kilo Code","envKey":"KILO_CODE_API_KEY","placeholder":"Paste Kilo Code key"},{"id":"kimi_coding","label":"Kimi / Kimi Coding Plan","envKey":"KIMI_API_KEY","placeholder":"Paste Kimi / Kimi Coding Plan key"},{"id":"moonshot","label":"Kimi / Moonshot (China)","envKey":"MOONSHOT_API_KEY","placeholder":"Paste Kimi / Moonshot (China) key"},{"id":"novita","label":"NovitaAI","envKey":"NOVITA_AI_API_KEY","placeholder":"Paste NovitaAI key"},{"id":"openai","label":"OpenAI API","envKey":"OPENAI_API_KEY","placeholder":"Paste OpenAI API key"},{"id":"qwen","label":"Qwen Cloud","envKey":"QWEN_CLOUD_API_KEY","placeholder":"Paste Qwen Cloud key"},{"id":"stepfun","label":"StepFun Step Plan","envKey":"STEPFUN_API_KEY","placeholder":"Paste StepFun Step Plan key"},{"id":"tencent","label":"Tencent TokenHub","envKey":"TENCENT_API_KEY","placeholder":"Paste Tencent TokenHub key"},{"id":"upstage","label":"Upstage Solar","envKey":"UPSTAGE_SOLAR_API_KEY","placeholder":"Paste Upstage Solar key"},{"id":"zai_glm","label":"Z.AI (GLM)","envKey":"ZAI_GLM_API_KEY","placeholder":"3662...7VtH"}];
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

  const currentWordCount = personality
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length

  const unlockSecurityModule = async () => {
    if (!window.electron?.ipcRenderer) return
    const isValid = await window.electron.ipcRenderer.invoke('verify-vault-pin', authPin)
    if (isValid) {
      setIsSecurityUnlocked(true)
      setAuthPin('')
    } else {
      setAuthError(true)
      setTimeout(() => setAuthError(false), 1000)
    }
  }

  const updateMasterPin = async () => {
    if (newPin.length !== 4 || !window.electron?.ipcRenderer) return
    await window.electron.ipcRenderer.invoke('setup-vault-pin', newPin)
    setNewPin('')
    alert('Master PIN Updated Successfully.')
  }

  const startFaceEnrollment = async () => {
    setIsScanningFace(true)
    setEnrollStatus('INITIALIZING CAMERA...')
    try {
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri('./models'),
        faceapi.nets.faceLandmark68Net.loadFromUri('./models'),
        faceapi.nets.faceRecognitionNet.loadFromUri('./models')
      ])

      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setEnrollStatus('POSITION FACE IN FRAME')

        const scanInterval = setInterval(async () => {
          if (!videoRef.current || videoRef.current.readyState !== 4) return
          const detection = await faceapi
            .detectSingleFace(videoRef.current)
            .withFaceLandmarks()
            .withFaceDescriptor()

          if (detection) {
            clearInterval(scanInterval)
            setEnrollStatus('FACE ACQUIRED. ENCRYPTING...')
            const descriptorArray = Array.from(detection.descriptor)

            if (window.electron?.ipcRenderer) {
              await window.electron.ipcRenderer.invoke('setup-vault-face', descriptorArray)
            }

            stream.getTracks().forEach((t) => t.stop())
            setIsScanningFace(false)
            setFaceCount((prev) => prev + 1)
            alert('New Biometric Identity Saved.')
          }
        }, 1000)
      }
    } catch (e) {
      setEnrollStatus('CAMERA ERROR')
      setTimeout(() => setIsScanningFace(false), 2000)
    }
  }

  const cardClass =
    'bg-transparent/40 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col gap-5 hover:border-white/20 transition-all shadow-lg'
  const inputContainerClass =
    'flex items-center bg-transparent/50 border border-white/10 rounded-lg px-4 py-3 focus-within:border-white/30 focus-within:bg-transparent transition-all duration-300 w-full'
  const titleClass = 'text-sm font-semibold text-white flex items-center gap-2'

  return (
    <div className="flex-1 p-6 md:p-8 lg:p-12 flex flex-col md:flex-row bg-transparent h-full text-zinc-100 overflow-hidden">
      <motion.div
        className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-8 h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* LEFT SIDEBAR */}
        <div className="w-full md:w-64 flex flex-col gap-6 flex-shrink-0 md:border-r md:border-white/5 md:pr-6">
          <div className="flex items-center gap-4 pb-6 border-b border-white/10">
            <div className="p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.03)]">
              <GiArtificialIntelligence size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white leading-tight">Command<br />Center</h2>
              <p className="text-[10px] text-zinc-400 font-mono mt-1.5 tracking-widest flex items-center gap-1.5 uppercase">
                <RiRecordCircleLine
                  className={`${isSystemActive ? 'text-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]' : 'text-zinc-600'}`}
                  size={12}
                />
                {isSystemActive ? 'Online' : 'Offline'}
              </p>
            </div>
          </div>

          <div className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-small">
            {['general', 'behaviors', 'keys', 'security', 'about'].map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as TabType)}
                  className={`relative px-4 py-3 md:py-3.5 font-bold tracking-widest text-[10px] md:text-[11px] transition-colors duration-300 rounded-xl w-auto md:w-full text-center md:text-left cursor-pointer overflow-hidden z-20 flex-shrink-0 ${
                    isActive
                      ? 'text-emerald-400'
                      : 'text-zinc-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSettingsTab"
                      className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-md rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      style={{ zIndex: -1 }}
                    />
                  )}
                  {tab === 'about' ? <span className="flex items-center gap-2"><RiInformationLine size={15} /> About</span> : tab.toUpperCase()}
                </button>
              )
            })}
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 relative overflow-y-auto scrollbar-small pr-2 md:pr-4 pb-12 mt-2 md:mt-0 min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col w-full max-w-3xl mx-auto px-4 pb-12"
              >
                {/* Header Profile */}
                <div className="flex flex-col items-center justify-center py-6 gap-2">
                  <div className="w-16 h-16 bg-transparent/40 backdrop-blur-md border border-white/5 rounded-md overflow-hidden shadow-lg shadow-white/5">
                    <img src="./assets/icon.png" alt="Logo" className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all" />
                  </div>
                  <h2 className="text-[16px] font-bold text-white tracking-tight mt-1">NOVA Desktop</h2>
                  <p className="text-[11px] font-mono text-zinc-500">Version {appVersion}</p>
                </div>

                {/* Updates Section */}
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex items-center gap-2 text-zinc-300 font-bold text-[11px] uppercase tracking-widest pl-1">
                    <RiRefreshLine size={14} /> Updates
                  </div>
                  <div className="bg-transparent/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <RiDownloadCloud2Line size={16} className="text-zinc-400 mt-0.5" />
                      <div className="flex flex-col">
                        <span className="text-[13px] font-bold text-white">
                          {updateStatus === 'available' ? 'A new update is ready (1 change included).' : updateStatus === 'checking' ? 'Checking for updates...' : 'You are up to date.'}
                        </span>
                        <span className="text-[11px] text-zinc-500 mt-0.5">
                          Last checked just now
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 mt-1 pl-7 text-[12px] font-medium">
                      <button onClick={checkForUpdates} className="text-zinc-400 hover:text-white transition-colors">Check now</button>
                      {updateStatus === 'available' && (
                        <button onClick={downloadUpdate} className="bg-white text-black px-4 py-1.5 rounded-md hover:bg-zinc-200 transition-colors font-bold">
                          Update now
                        </button>
                      )}
                      {updateStatus === 'ready' && (
                        <button onClick={installUpdate} className="bg-emerald-500 text-black px-4 py-1.5 rounded-md hover:bg-emerald-400 transition-colors font-bold">
                          Restart to Install
                        </button>
                      )}
                      <button className="text-zinc-500 hover:text-zinc-300 transition-colors ml-2 flex items-center gap-1">
                        <RiTerminalWindowLine size={14} /> See what's new
                      </button>
                      <button className="text-zinc-500 hover:text-zinc-300 transition-colors ml-2 flex items-center gap-1">
                        <RiTerminalWindowLine size={14} /> Release notes
                      </button>
                    </div>
                    
                    {updateStatus === 'downloading' && (
                      <div className="w-full pl-7 flex flex-col gap-1.5 mt-2">
                        <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                          <span>DOWNLOADING...</span>
                          <span>{downloadProgress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-transparent rounded-full overflow-hidden border border-white/10">
                          <div className="h-full bg-white transition-all duration-300" style={{ width: `${downloadProgress}%` }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Automatic Updates Section */}
                <div className="flex flex-col gap-1 mt-6 pl-1">
                  <span className="text-[13px] font-bold text-white">Automatic updates</span>
                  <p className="text-[12px] text-zinc-400">
                    NOVA checks for updates automatically in the background and lets you know when one is ready.
                  </p>
                  <p className="text-[10px] font-mono text-zinc-600 mt-1">
                    Branch main • Commit 07e97d2
                  </p>
                </div>

                {/* Danger Zone Section */}
                <div className="flex flex-col gap-2 mt-8">
                  <div className="flex items-center gap-2 text-red-400/80 font-bold text-[11px] uppercase tracking-widest pl-1">
                    <RiErrorWarningLine size={14} /> Danger zone
                  </div>
                  <div className="border border-red-900/30 bg-[#1a0505]/20 rounded-xl p-5 flex flex-col gap-4">
                    <div className="flex flex-col">
                      <span className="text-[13px] font-bold text-red-100">Uninstall NOVA</span>
                      <p className="text-[12px] text-red-200/50 mt-0.5">
                        Choose how much to remove. The app closes to finish the job; reopen the installer any time to come back.
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-2 mt-1">
                      <button className="flex items-center gap-4 bg-transparent/40 hover:bg-red-900/20 border border-red-900/30 p-3.5 rounded-lg text-left transition-colors group">
                        <RiDeleteBin7Line size={18} className="text-red-400/50 group-hover:text-red-400 flex-shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[13px] text-red-100 font-bold">Uninstall Chat GUI only</span>
                          <span className="text-[11px] text-red-300/50 mt-0.5">Remove this desktop app. The agent, your config, and chats all stay.</span>
                        </div>
                      </button>

                      <button className="flex items-center gap-4 bg-transparent/40 hover:bg-red-900/20 border border-red-900/30 p-3.5 rounded-lg text-left transition-colors group">
                        <RiDeleteBin7Line size={18} className="text-red-400/50 group-hover:text-red-400 flex-shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[13px] text-red-100 font-bold">Uninstall GUI + agent, keep my data</span>
                          <span className="text-[11px] text-red-300/50 mt-0.5">Remove the app and the agent, but keep config, chats, and secrets for a future reinstall.</span>
                        </div>
                      </button>

                      <button className="flex items-center gap-4 bg-transparent/40 hover:bg-red-900/40 border border-red-900/50 p-3.5 rounded-lg text-left transition-colors group">
                        <RiDeleteBin7Line size={18} className="text-red-400 group-hover:text-red-300 flex-shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[13px] text-red-200 font-bold">Uninstall everything</span>
                          <span className="text-[11px] text-red-300/70 mt-0.5">Remove the app, the agent, and all user data — config, chats, scheduled jobs, secrets, logs.</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'behaviors' && (
              <motion.div
                key="behaviors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
              >
                <div className={`${cardClass} md:col-span-1`}>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <h3 className={titleClass}>
                      <RiSettings4Line className="text-emerald-500 text-lg" />
                      App Behaviors
                    </h3>
                  </div>
                  
                  <div className="flex flex-col gap-4 mt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-white text-sm font-semibold">Always on Top</span>
                        <span className="text-zinc-500 text-xs">Keep NOVA above other windows</span>
                      </div>
                      <button
                        onClick={() => {
                          setAlwaysOnTop(!alwaysOnTop)
                          window.electron?.ipcRenderer?.send('set-always-on-top', !alwaysOnTop)
                        }}
                        className={`w-12 h-6 rounded-full p-1 transition-colors ${alwaysOnTop ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${alwaysOnTop ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex flex-col">
                        <span className="text-white text-sm font-semibold">Auto-Start</span>
                        <span className="text-zinc-500 text-xs">Launch NOVA when Windows starts</span>
                      </div>
                      <button
                        onClick={() => {
                          setAutoStart(!autoStart)
                          window.electron?.ipcRenderer?.send('set-auto-start', !autoStart)
                        }}
                        className={`w-12 h-6 rounded-full p-1 transition-colors ${autoStart ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${autoStart ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className={`${cardClass} md:col-span-1`}>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <h3 className={titleClass}>
                      <RiSettings4Line className="text-emerald-500 text-lg" />
                      Audio & Storage
                    </h3>
                  </div>
                  
                  <div className="flex flex-col gap-4 mt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-white text-sm font-semibold">UI Sound Effects</span>
                        <span className="text-zinc-500 text-xs">Play clicks and beeps</span>
                      </div>
                      <button
                        onClick={() => setUiSoundEffects(!uiSoundEffects)}
                        className={`w-12 h-6 rounded-full p-1 transition-colors ${uiSoundEffects ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${uiSoundEffects ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                    </div>

                    <div className="flex flex-col mt-4">
                      <span className="text-white text-sm font-semibold">Storage Path</span>
                      <span className="text-zinc-500 text-xs mb-2">Where NOVA saves Notes & Gallery</span>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          readOnly 
                          value={storagePath || 'Default directory'}
                          className="flex-1 bg-transparent border border-white/10 rounded-lg px-3 py-2 text-xs text-zinc-300"
                        />
                        <button 
                          onClick={async () => {
                            const path = await window.electron?.ipcRenderer?.invoke('select-storage-path')
                            if (path) setStoragePath(path)
                          }}
                          className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 px-3 py-2 rounded-lg text-xs font-bold transition-colors"
                        >
                          BROWSE
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
              >
                <div className={`${cardClass} md:col-span-2 border-emerald-500/20`}>
                  <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <h3 className={titleClass}>
                      <RiSettings4Line className="text-emerald-500 text-lg" />
                      AI Brain Parameters
                    </h3>
                  </div>

                  <div className="flex flex-col gap-6 mt-6">
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-end">
                        <div className="flex flex-col">
                          <span className="text-white text-sm font-semibold">Creativity (Temperature)</span>
                          <span className="text-zinc-500 text-xs">Low = Strict/Analytical, High = Creative</span>
                        </div>
                        <span className="text-emerald-400 font-mono text-sm">{temperature.toFixed(2)}</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" max="2" step="0.1" 
                        value={temperature}
                        onChange={(e) => setTemperature(parseFloat(e.target.value))}
                        disabled={isSystemActive}
                        className={`w-full accent-emerald-500 ${isSystemActive ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                      />
                    </div>

                    <div className="flex flex-col gap-2 mt-4">
                      <div className="flex justify-between items-end">
                        <div className="flex flex-col">
                          <span className="text-white text-sm font-semibold">Response Length (Max Tokens)</span>
                          <span className="text-zinc-500 text-xs">Limit how much NOVA can talk at once</span>
                        </div>
                        <span className="text-emerald-400 font-mono text-sm">{maxTokens}</span>
                      </div>
                      <input 
                        type="range" 
                        min="256" max="8192" step="256" 
                        value={maxTokens}
                        onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                        disabled={isSystemActive}
                        className={`w-full accent-emerald-500 ${isSystemActive ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                      />
                    </div>
                    
                    {isSystemActive && (
                      <div className="mt-2 text-[10px] text-amber-500/80 bg-amber-500/10 p-2 rounded border border-amber-500/20 text-center uppercase tracking-widest font-bold">
                        Disconnect NOVA to change AI parameters
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'general' && (
              <motion.div
                key="general"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
              >
                <div className={`${cardClass} md:col-span-2`}>
                  <div className="flex justify-between items-center">
                    <span className={titleClass}>
                      <RiUserLine className="text-zinc-400" size={18} /> AI Personality Matrix
                    </span>
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-[10px] font-mono tracking-widest ${currentWordCount >= 150 ? 'text-red-400' : 'text-zinc-400'}`}
                      >
                        {currentWordCount} / 150 WORDS
                      </span>
                      <button
                        onClick={savePersonality}
                        className="text-zinc-400 hover:text-white transition-colors bg-white/5 p-2 rounded-md hover:bg-white/10 border border-white/5"
                      >
                        <RiSave3Line size={18} />
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={personality}
                    onChange={handlePersonalityChange}
                    placeholder="Define who NOVA is. Example: 'You are a sassy, highly technical assistant...'"
                    className="bg-transparent/50 backdrop-blur-md border border-white/10 rounded-lg p-4 text-sm text-zinc-200 h-32 resize-none focus:border-white/30 outline-none transition-all scrollbar-small"
                  />
                </div>

                <div className={cardClass}>
                  <div className="flex justify-between items-end">
                    <span className={titleClass}>
                      <RiUserLine className="text-zinc-400" size={18} /> User Designation
                    </span>
                  </div>
                  <div className={inputContainerClass}>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Enter operator name..."
                      className="bg-transparent border-none outline-none text-sm text-zinc-100 w-full placeholder:text-zinc-600 font-medium"
                    />
                    <button
                      onClick={saveUserName}
                      className="text-zinc-500 hover:text-white transition-colors ml-2"
                    >
                      <RiSave3Line size={20} />
                    </button>
                  </div>
                </div>

                <div className={`${cardClass} md:col-span-2 relative`}>
                  <div className="flex justify-between items-center">
                    <span className={titleClass}>
                      <RiUserVoiceLine className="text-zinc-400" size={18} /> OS Voice Profile
                    </span>
                    {isSystemActive && (
                      <span className="text-[10px] text-red-400 font-mono tracking-widest flex items-center gap-1 bg-red-500/10 px-2 py-1 rounded border border-red-500/20">
                        <RiLock2Line /> LOCKED AS NOVA IS CONNECTED
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-3 mt-1">
                    <div className={`flex gap-2 w-full ${isSystemActive ? 'opacity-40 pointer-events-none' : ''}`}>
                      <button
                        onClick={() => setSelectedGender('MALE')}
                        className={`flex-1 py-2 rounded-md text-[10px] font-bold tracking-widest border transition-all cursor-pointer ${selectedGender === 'MALE' ? 'bg-zinc-800 text-white border-zinc-500 shadow-md' : 'bg-transparent text-zinc-500 border-white/5 hover:border-white/20'}`}
                      >
                        MALE VOICES
                      </button>
                      <button
                        onClick={() => setSelectedGender('FEMALE')}
                        className={`flex-1 py-2 rounded-md text-[10px] font-bold tracking-widest border transition-all cursor-pointer ${selectedGender === 'FEMALE' ? 'bg-zinc-800 text-white border-zinc-500 shadow-md' : 'bg-transparent text-zinc-500 border-white/5 hover:border-white/20'}`}
                      >
                        FEMALE VOICES
                      </button>
                    </div>

                    <div
                      className={`flex flex-wrap gap-3 ${isSystemActive ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                      {(selectedGender === 'MALE' ? ['Charon', 'Fenrir', 'Puck'] : ['Kore', 'Aoede']).map((s) => (
                        <button
                          key={s}
                          onClick={() => handleVoiceChange(s)}
                          disabled={isSystemActive}
                          className={`cursor-pointer flex-1 min-w-[100px] h-12 flex items-center justify-center text-[12px] font-bold rounded-lg transition-all tracking-widest border ${
                            voice === s
                              ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                              : 'bg-transparent/50 border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
                          }`}
                        >
                          {s.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                  {isSystemActive && (
                    <div
                      className="absolute inset-0 z-10"
                      title="Disconnect AI to change voice"
                    ></div>
                  )}
                </div>

                <div className={`${cardClass} md:col-span-2`}>
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className={titleClass}>
                      <RiLayoutGridLine className="text-zinc-400" size={18} /> Navigation Modules
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono tracking-widest">
                      TOGGLE VISIBILITY
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {NAVIGATION_MODULES.filter((tab) => !tab.isCore).map(
                      (tab) => (
                        <button
                          key={tab.id}
                          onClick={() => toggleTabVisibility(tab.id)}
                          className={`cursor-pointer flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                            !hiddenTabs.includes(tab.id)
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : 'bg-transparent/50 backdrop-blur-md border-white/10 text-zinc-500 hover:border-white/20'
                          }`}
                        >
                          <span className="text-[11px] font-bold tracking-widest">{tab.id.toUpperCase()}</span>
                          <div
                            className={`w-8 h-4 rounded-full p-0.5 transition-colors ${!hiddenTabs.includes(tab.id) ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                          >
                            <div
                              className={`w-3 h-3 bg-white rounded-full transition-transform ${!hiddenTabs.includes(tab.id) ? 'translate-x-4' : 'translate-x-0'}`}
                            />
                          </div>
                        </button>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* --- TAB 3: API KEYS --- */}
            {activeTab === 'keys' && (
              <motion.div
                key="keys"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-6 w-full"
              >
                <div className={`${cardClass} gap-6`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <span className={titleClass}>
                      <RiKey2Line className="text-zinc-400" size={18} /> External API Endpoints
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
                      onClick={saveApiKeys}
                      className="bg-white text-black px-6 py-2.5 rounded-lg text-xs font-bold tracking-widest hover:bg-zinc-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RiSave3Line size={16} /> SAVE ALL KEYS
                    </motion.button>
                  </div>

                  <div className="flex flex-col gap-1 max-h-[500px] overflow-y-auto pr-2 scrollbar-small">
                    {[{"id":"gemini","label":"Google AI Studio / Gemini Core","envKey":"GEMINI_API_KEY","placeholder":"AQ.A...jQKg / AIzaSy_..."},{"id":"groq","label":"Groq Fast Inferencing","envKey":"GROQ_API_KEY","placeholder":"gsk_..."},{"id":"hf","label":"HuggingFace","envKey":"HF_TOKEN","placeholder":"Paste HuggingFace key"},{"id":"tavily","label":"Tailvy Builder Agent","envKey":"TAVILY_API_KEY","placeholder":"tvly-..."},{"id":"fireworks","label":"Fireworks AI","envKey":"FIREWORKS_API_KEY","placeholder":"Paste Fireworks AI key"},{"id":"openrouter","label":"OpenRouter","envKey":"OPENROUTER_API_KEY","placeholder":"Paste OpenRouter key"},{"id":"anthropic","label":"Anthropic","envKey":"ANTHROPIC_API_KEY","placeholder":"Paste Anthropic key"},{"id":"xai","label":"xAI","envKey":"XAI_API_KEY","placeholder":"Paste xAI key"},{"id":"deepseek","label":"DeepSeek","envKey":"DEEPSEEK_API_KEY","placeholder":"Paste DeepSeek key"},{"id":"minimax","label":"MiniMax","envKey":"MINIMAX_API_KEY","placeholder":"Paste MiniMax key"},{"id":"minimax_china","label":"MiniMax (China)","envKey":"MINIMAX_CHINA_API_KEY","placeholder":"Paste MiniMax (China) key"},{"id":"opencode_zen","label":"OpenCode Zen","envKey":"OPENCODE_ZEN_API_KEY","placeholder":"Paste OpenCode Zen key"},{"id":"opencode_go","label":"OpenCode Go","envKey":"OPENCODE_GO_API_KEY","placeholder":"Paste OpenCode Go key"},{"id":"nvidia_nim","label":"NVIDIA NIM","envKey":"NVIDIA_NIM_API_KEY","placeholder":"nvap...Mn-s"},{"id":"ollama","label":"Ollama Cloud","envKey":"OLLAMA_CLOUD_API_KEY","placeholder":"Paste Ollama Cloud key"},{"id":"lm_studio","label":"LM Studio","envKey":"LM_STUDIO_API_KEY","placeholder":"Paste LM Studio key"},{"id":"xiaomi_mimo","label":"Xiaomi MiMo","envKey":"XIAOMI_MIMO_API_KEY","placeholder":"Paste Xiaomi MiMo key"},{"id":"arcee","label":"Arcee AI","envKey":"ARCEE_AI_API_KEY","placeholder":"Paste Arcee AI key"},{"id":"gmi","label":"GMI Cloud","envKey":"GMI_CLOUD_API_KEY","placeholder":"Paste GMI Cloud key"},{"id":"azure","label":"Azure Foundry","envKey":"AZURE_FOUNDRY_API_KEY","placeholder":"Paste Azure Foundry key"},{"id":"alibaba","label":"Alibaba Cloud (Coding Plan)","envKey":"ALIBABA_CLOUD_API_KEY","placeholder":"Paste Alibaba Cloud (Coding Plan) key"},{"id":"deepinfra","label":"DeepInfra","envKey":"DEEPINFRA_API_KEY","placeholder":"Paste DeepInfra key"},{"id":"github_copilot","label":"GitHub Copilot","envKey":"GITHUB_COPILOT_API_KEY","placeholder":"Paste GitHub Copilot key"},{"id":"kilo_code","label":"Kilo Code","envKey":"KILO_CODE_API_KEY","placeholder":"Paste Kilo Code key"},{"id":"kimi_coding","label":"Kimi / Kimi Coding Plan","envKey":"KIMI_API_KEY","placeholder":"Paste Kimi / Kimi Coding Plan key"},{"id":"moonshot","label":"Kimi / Moonshot (China)","envKey":"MOONSHOT_API_KEY","placeholder":"Paste Kimi / Moonshot (China) key"},{"id":"novita","label":"NovitaAI","envKey":"NOVITA_AI_API_KEY","placeholder":"Paste NovitaAI key"},{"id":"openai","label":"OpenAI API","envKey":"OPENAI_API_KEY","placeholder":"Paste OpenAI API key"},{"id":"qwen","label":"Qwen Cloud","envKey":"QWEN_CLOUD_API_KEY","placeholder":"Paste Qwen Cloud key"},{"id":"stepfun","label":"StepFun Step Plan","envKey":"STEPFUN_API_KEY","placeholder":"Paste StepFun Step Plan key"},{"id":"tencent","label":"Tencent TokenHub","envKey":"TENCENT_API_KEY","placeholder":"Paste Tencent TokenHub key"},{"id":"upstage","label":"Upstage Solar","envKey":"UPSTAGE_SOLAR_API_KEY","placeholder":"Paste Upstage Solar key"},{"id":"zai_glm","label":"Z.AI (GLM)","envKey":"ZAI_GLM_API_KEY","placeholder":"3662...7VtH"}].map((provider) => (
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
                            className="bg-transparent border border-transparent hover:border-white/10 rounded-md px-3 py-1.5 outline-none text-xs font-mono text-zinc-100 w-full placeholder:text-zinc-700 focus:border-white/30 focus:bg-transparent/50 transition-all"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-transparent/50 border border-white/5 p-4 rounded-xl mt-2 flex items-start gap-3">
                    <RiShieldKeyholeLine className="text-zinc-500 shrink-0 mt-0.5" size={16} />
                    <p className="text-[10px] text-zinc-400 font-mono leading-relaxed">
                      [SECURITY NOTICE]: All API keys are encrypted and stored strictly in your
                      local OS. NOVA does not transmit these keys to any centralized server. You
                      maintain full ownership and billing control over your provider endpoints.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* --- TAB 4: SECURITY --- */}
            {activeTab === 'security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative"
              >
                <AnimatePresence>
                  {!isSecurityUnlocked && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                      className="absolute inset-0 z-20 backdrop-blur-2xl bg-transparent/70 border border-white/10 rounded-3xl flex flex-col items-center justify-center"
                    >
                      <div className="bg-transparent/60 backdrop-blur-md p-5 rounded-full mb-6 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                        <RiLockPasswordLine size={40} className="text-white" />
                      </div>
                      <p className="text-xs text-zinc-300 font-mono tracking-widest uppercase mb-6 font-semibold">
                        Authenticate to access Vault Settings
                      </p>
                      <div className="flex gap-3 items-center h-12">
                        <input
                          type="password"
                          maxLength={4}
                          pattern="\d*"
                          value={authPin}
                          onChange={(e) => setAuthPin(e.target.value.replace(/\D/g, ''))}
                          placeholder="PIN"
                          className={`h-full bg-transparent/50 border w-32 rounded-lg text-center text-xl tracking-[0.5em] text-white outline-none transition-colors ${authError ? 'border-red-500 text-red-500 bg-red-500/10' : 'border-white/20 focus:border-white focus:bg-transparent/60 backdrop-blur-md'}`}
                        />
                        <motion.button
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          onClick={unlockSecurityModule}
                          className="h-full px-8 bg-white text-black text-xs font-bold tracking-widest rounded-lg hover:bg-zinc-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)] cursor-pointer"
                        >
                          UNLOCK
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-transparent/30 backdrop-blur-md p-6 rounded-3xl border border-white/5">
                  <div className="bg-transparent/40 backdrop-blur-md border border-white/10 p-7 rounded-2xl flex flex-col gap-5">
                    <span className={titleClass}>
                      <RiLockPasswordLine className="text-zinc-400" size={18} /> Update Master PIN
                    </span>
                    <div className={inputContainerClass}>
                      <input
                        type="password"
                        maxLength={4}
                        pattern="\d*"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter new 4-digit PIN..."
                        className="bg-transparent border-none outline-none text-sm font-mono text-zinc-100 w-full tracking-[0.3em]"
                      />
                      <button
                        onClick={updateMasterPin}
                        className="text-zinc-500 hover:text-white transition-colors ml-2 cursor-pointer"
                      >
                        <RiSave3Line size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="bg-transparent/40 backdrop-blur-md border border-white/10 p-7 rounded-2xl flex flex-col gap-6">
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className={titleClass}>
                        <RiScan2Line className="text-zinc-400" size={18} /> Biometric Registry
                      </span>
                      <span className="text-[10px] text-white font-mono tracking-widest bg-white/10 px-3 py-1.5 rounded-md font-semibold border border-white/5">
                        {faceCount} ENROLLED
                      </span>
                    </div>

                    {isScanningFace ? (
                      <div className="flex items-center gap-4 bg-transparent/50 p-3 rounded-xl border border-white/20">
                        <video
                          ref={videoRef}
                          autoPlay
                          muted
                          playsInline
                          className="w-16 h-16 rounded-lg object-cover -scale-x-100 border border-white/10"
                        />
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] text-white font-mono tracking-widest animate-pulse font-bold">
                            {enrollStatus}
                          </span>
                          <span className="text-xs text-zinc-400">Keep head steady...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4 h-full justify-between">
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Enroll additional structural face descriptors. Data is mathematically
                          encrypted and stored locally.
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
                          onClick={startFaceEnrollment}
                          className="w-full py-3 rounded-lg bg-white text-black font-bold tracking-widest text-[12px] flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] mt-auto cursor-pointer"
                        >
                          <RiAddLine size={18} /> ENROLL NEW IDENTITY
                        </motion.button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}

export default SettingsView
