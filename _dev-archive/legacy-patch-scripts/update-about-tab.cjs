const fs = require('fs');

let file = fs.readFileSync('src/pages/settings.tsx', 'utf8');

// 1. TabType definition
file = file.replace(/type TabType = 'updates' \| 'general'/, "type TabType = 'about' | 'general'");

// 2. Initial state
file = file.replace(/useState<TabType>\('updates'\)/, "useState<TabType>('about')");

// 3. Sidebar map
file = file.replace(/\['updates', 'general', 'behaviors', 'ai', 'keys', 'security'\]/, "['about', 'general', 'behaviors', 'ai', 'keys', 'security']");

// 4. Update the sidebar button text to include icon for about
const sidebarBtnRegex = /\{tab\.toUpperCase\(\)\}/;
file = file.replace(sidebarBtnRegex, "{tab === 'about' ? <span className=\"flex items-center gap-2\"><RiInformationLine size={15} /> About</span> : tab.toUpperCase()}");

// 5. Replace the 'updates' tab content block
const updatesTabRegex = /\{activeTab === 'updates' && \([\s\S]*?(?=\{activeTab === 'behaviors')/;

const newAboutTab = `{activeTab === 'about' && (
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
                  <div className="w-16 h-16 bg-[#0f0f13] border border-white/5 rounded-md overflow-hidden shadow-lg shadow-white/5">
                    <img src="./assets/icon.png" alt="Logo" className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all" />
                  </div>
                  <h2 className="text-[16px] font-bold text-white tracking-tight mt-1">JARVIS Desktop</h2>
                  <p className="text-[11px] font-mono text-zinc-500">Version {appVersion}</p>
                </div>

                {/* Updates Section */}
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex items-center gap-2 text-zinc-300 font-bold text-[11px] uppercase tracking-widest pl-1">
                    <RiRefreshLine size={14} /> Updates
                  </div>
                  <div className="bg-[#0b0b0e] border border-white/10 rounded-xl p-5 flex flex-col gap-3">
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
                        <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-white/10">
                          <div className="h-full bg-white transition-all duration-300" style={{ width: \`\${downloadProgress}%\` }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Automatic Updates Section */}
                <div className="flex flex-col gap-1 mt-6 pl-1">
                  <span className="text-[13px] font-bold text-white">Automatic updates</span>
                  <p className="text-[12px] text-zinc-400">
                    JARVIS checks for updates automatically in the background and lets you know when one is ready.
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
                      <span className="text-[13px] font-bold text-red-100">Uninstall JARVIS</span>
                      <p className="text-[12px] text-red-200/50 mt-0.5">
                        Choose how much to remove. The app closes to finish the job; reopen the installer any time to come back.
                      </p>
                    </div>
                    
                    <div className="flex flex-col gap-2 mt-1">
                      <button className="flex items-center gap-4 bg-black/40 hover:bg-red-900/20 border border-red-900/30 p-3.5 rounded-lg text-left transition-colors group">
                        <RiDeleteBin7Line size={18} className="text-red-400/50 group-hover:text-red-400 flex-shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[13px] text-red-100 font-bold">Uninstall Chat GUI only</span>
                          <span className="text-[11px] text-red-300/50 mt-0.5">Remove this desktop app. The agent, your config, and chats all stay.</span>
                        </div>
                      </button>

                      <button className="flex items-center gap-4 bg-black/40 hover:bg-red-900/20 border border-red-900/30 p-3.5 rounded-lg text-left transition-colors group">
                        <RiDeleteBin7Line size={18} className="text-red-400/50 group-hover:text-red-400 flex-shrink-0" />
                        <div className="flex flex-col">
                          <span className="text-[13px] text-red-100 font-bold">Uninstall GUI + agent, keep my data</span>
                          <span className="text-[11px] text-red-300/50 mt-0.5">Remove the app and the agent, but keep config, chats, and secrets for a future reinstall.</span>
                        </div>
                      </button>

                      <button className="flex items-center gap-4 bg-black/40 hover:bg-red-900/40 border border-red-900/50 p-3.5 rounded-lg text-left transition-colors group">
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

            `;

file = file.replace(updatesTabRegex, newAboutTab);

// Add missing icon imports
const importRegex = /import \{\n([\s\S]*?)\} from 'react-icons\/ri'/;
const match = importRegex.exec(file);
if (match && !match[1].includes('RiInformationLine')) {
  file = file.replace(importRegex, "import {\n  RiInformationLine,\n  RiErrorWarningLine,\n  RiDeleteBin7Line,\n" + match[1] + "} from 'react-icons/ri'");
}

fs.writeFileSync('src/pages/settings.tsx', file);
console.log('Successfully updated settings.tsx with About tab!');
