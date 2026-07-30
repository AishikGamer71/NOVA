const fs = require('fs');
let file = fs.readFileSync('src/pages/settings.tsx', 'utf8');

// Remove the first line which is '  )'
file = file.replace(/^\s*\)[\r\n]+/, '');

const header = \import { useEffect, useRef, useState } from 'react'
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

  const { hiddenTabs, toggleTabVisibility, voice, setVoice, temperature, setTemperature, maxTokens, setMaxTokens, alwaysOnTop, setAlwaysOnTop, autoStart, setAutoStart, storagePath, setStoragePath, uiSoundEffects, setUiSoundEffects } = useSettingsStore()
  const [selectedGender, setSelectedGender] = useState<'MALE' | 'FEMALE'>(
    ['Charon', 'Fenrir', 'Puck'].includes(voice) ? 'MALE' : 'FEMALE'
  )
\;

fs.writeFileSync('src/pages/settings.tsx', header + file);
console.log('Fixed header');
