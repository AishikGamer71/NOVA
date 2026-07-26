const fs = require('fs');
const file = 'apps/desktop/src/pages/settings.tsx';
let content = fs.readFileSync(file, 'utf8');

const anchorStart = "setEnrollStatus('FACE ACQUIRED. ENCRYPTING...')";
const anchorEnd = "{/* CONTENT AREA */}";

const startIdx = content.indexOf(anchorStart);
const endIdx = content.indexOf(anchorEnd);

if (startIdx !== -1 && endIdx !== -1) {
    const replacement = `setEnrollStatus('FACE ACQUIRED. ENCRYPTING...')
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
    'bg-[#0f0f13] border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col gap-5 hover:border-white/20 transition-all shadow-lg'
  const inputContainerClass =
    'flex items-center bg-[#050505] border border-white/10 rounded-lg px-4 py-3 focus-within:border-white/30 focus-within:bg-black transition-all duration-300 w-full'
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
            <div className="p-3 bg-[#111] rounded-xl border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.03)]">
              <GiArtificialIntelligence size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white leading-tight">Command<br />Center</h2>
              <p className="text-[10px] text-zinc-400 font-mono mt-1.5 tracking-widest flex items-center gap-1.5 uppercase">
                <RiRecordCircleLine
                  className={\`\${isSystemActive ? 'text-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]' : 'text-zinc-600'}\`}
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
                  className={\`relative px-4 py-3 md:py-3.5 font-bold tracking-widest text-[10px] md:text-[11px] transition-colors duration-300 rounded-xl w-auto md:w-full text-center md:text-left cursor-pointer overflow-hidden z-20 flex-shrink-0 \${
                    isActive
                      ? 'text-black'
                      : 'text-zinc-500 hover:text-white hover:bg-white/5'
                  }\`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSettingsTab"
                      className="absolute inset-0 bg-emerald-500 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.15)]"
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

        `;
    content = content.substring(0, startIdx) + replacement + content.substring(endIdx);
    fs.writeFileSync(file, content);
    console.log('Fixed settings.tsx successfully.');
} else {
    console.log('Could not find anchors.');
}
