const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'apps/desktop/src/pages/settings.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const regex = /\{activeTab === 'general'.*?<motion\.div\s+key="keys"/s;

const newGeneralTab = `{activeTab === 'general' && (
              <motion.div
                key="general"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
              >
                <div className={\`\${cardClass} md:col-span-2\`}>
                  <div className="flex justify-between items-center">
                    <span className={titleClass}>
                      <RiUserLine className="text-zinc-400" size={18} /> AI Personality Matrix
                    </span>
                    <div className="flex items-center gap-4">
                      <span
                        className={\`text-[10px] font-mono tracking-widest \${currentWordCount >= 150 ? 'text-red-400' : 'text-zinc-400'}\`}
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
                    placeholder="Define who JARVIS is. Example: 'You are a sassy, highly technical assistant...'"
                    className="bg-black/50 backdrop-blur-md border border-white/10 rounded-lg p-4 text-sm text-zinc-200 h-32 resize-none focus:border-white/30 outline-none transition-all scrollbar-small"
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

                <div className={\`\${cardClass} md:col-span-2 relative\`}>
                  <div className="flex justify-between items-center">
                    <span className={titleClass}>
                      <RiUserVoiceLine className="text-zinc-400" size={18} /> OS Voice Profile
                    </span>
                    {isSystemActive && (
                      <span className="text-[10px] text-red-400 font-mono tracking-widest flex items-center gap-1 bg-red-500/10 px-2 py-1 rounded border border-red-500/20">
                        <RiLock2Line /> LOCKED AS JARVIS IS CONNECTED
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-3 mt-1">
                    <div className={\`flex gap-2 w-full \${isSystemActive ? 'opacity-40 pointer-events-none' : ''}\`}>
                      <button
                        onClick={() => setSelectedGender('MALE')}
                        className={\`flex-1 py-2 rounded-md text-[10px] font-bold tracking-widest border transition-all cursor-pointer \${selectedGender === 'MALE' ? 'bg-zinc-800 text-white border-zinc-500 shadow-md' : 'bg-transparent text-zinc-500 border-white/5 hover:border-white/20'}\`}
                      >
                        MALE VOICES
                      </button>
                      <button
                        onClick={() => setSelectedGender('FEMALE')}
                        className={\`flex-1 py-2 rounded-md text-[10px] font-bold tracking-widest border transition-all cursor-pointer \${selectedGender === 'FEMALE' ? 'bg-zinc-800 text-white border-zinc-500 shadow-md' : 'bg-transparent text-zinc-500 border-white/5 hover:border-white/20'}\`}
                      >
                        FEMALE VOICES
                      </button>
                    </div>

                    <div
                      className={\`flex flex-wrap gap-3 \${isSystemActive ? 'opacity-40 cursor-not-allowed' : ''}\`}
                    >
                      {(selectedGender === 'MALE' ? ['Charon', 'Fenrir', 'Puck'] : ['Kore', 'Aoede']).map((s) => (
                        <button
                          key={s}
                          onClick={() => handleVoiceChange(s)}
                          disabled={isSystemActive}
                          className={\`cursor-pointer flex-1 min-w-[100px] h-12 flex items-center justify-center text-[12px] font-bold rounded-lg transition-all tracking-widest border \${
                            voice === s
                              ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                              : 'bg-black/50 border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
                          }\`}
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

                <div className={\`\${cardClass} md:col-span-2\`}>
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
                          className={\`cursor-pointer flex items-center justify-between px-4 py-3 rounded-xl border transition-all \${
                            !hiddenTabs.includes(tab.id)
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : 'bg-black/50 backdrop-blur-md border-white/10 text-zinc-500 hover:border-white/20'
                          }\`}
                        >
                          <span className="text-[11px] font-bold tracking-widest">{tab.id.toUpperCase()}</span>
                          <div
                            className={\`w-8 h-4 rounded-full p-0.5 transition-colors \${!hiddenTabs.includes(tab.id) ? 'bg-emerald-500' : 'bg-zinc-700'}\`}
                          >
                            <div
                              className={\`w-3 h-3 bg-white rounded-full transition-transform \${!hiddenTabs.includes(tab.id) ? 'translate-x-4' : 'translate-x-0'}\`}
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
                key="keys"`;

if (regex.test(content)) {
    content = content.replace(regex, newGeneralTab);
    fs.writeFileSync(filePath, content);
    console.log("General tab restored!");
} else {
    console.log("Regex not matched!");
}
