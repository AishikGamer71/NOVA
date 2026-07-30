import { ipcMain, app, BrowserWindow } from 'electron'

// Handlers Imports
import registerWormhole from './handlers/ai/wormhole'
import registerWebAgent from './handlers/ai/web-agent'
import registerRealityHacker from './handlers/ai/reality-hacker'
import registerPermanentMemory from './handlers/ai/permanent-memory'
import registerIpcHandlers from './handlers/ai/jarvis-memory'
import registerGhostControl from './handlers/ai/ghost-control'

import registerSecurityVault from './handlers/security/security-vault'
import registerLockSystem from './handlers/security/lock-system'

import registerSystemControl from './handlers/system/terminal-control'
import registerSystemHandlers from './handlers/system/system-info'
import registerAppLauncher from './handlers/system/app-launcher'
import registerAdbHandlers from './handlers/system/adb-manager'
import registerDropZoneControl from './handlers/system/smart-drop-zone'
import registerScreenPeeler from './handlers/system/screen-peeler'
import registerPhantomKeyboard from './handlers/system/phantom-control'
import { setupTerminal } from './handlers/system/terminal'

import registerNotesHandlers from './handlers/features/notes-manager'
import registerLocationHandlers from './handlers/features/live-location'
import registerGmailHandlers from './handlers/features/gmail-manager'
import registerGalleryHandlers from './handlers/features/gallery-manager'
import registerWidgetMaker from './handlers/features/widget-manager'
import registerTaskManager from './handlers/features/task-manager'

import registerFileWrite from './handlers/fs/file-write'
import registerFileRead from './handlers/fs/file-read'
import registerFileOps from './handlers/fs/file-ops'
import registerFileOpen from './handlers/fs/file-open'
import registerFileScanner from './handlers/fs/file-launcher'
import registerDirLoader from './handlers/fs/dir-load'

import { registerUserProfileHandlers } from './handlers/profiles/user-profile'
import { registerSystemProfileHandlers } from './handlers/profiles/system-profile'

export function registerJarvisHandlers() {
  try { registerTaskManager() } catch (e) { console.error(e) }
  try { registerWormhole({ ipcMain }) } catch (e) { console.error(e) }

  try { registerSecurityVault() } catch (e) { console.error(e) }
  try { registerLockSystem() } catch (e) { console.error(e) }

  try { registerWebAgent(ipcMain) } catch (e) { console.error(e) }
  try { registerSystemControl(ipcMain) } catch (e) { console.error(e) }
  try { registerRealityHacker(ipcMain) } catch (e) { console.error(e) }
  try { registerPermanentMemory({ ipcMain, app }) } catch (e) { console.error(e) }
  try { registerNotesHandlers(ipcMain) } catch (e) { console.error(e) }
  try { registerLocationHandlers(ipcMain) } catch (e) { console.error(e) }
  try { registerIpcHandlers({ ipcMain, app }) } catch (e) { console.error(e) }
  try { registerGmailHandlers(ipcMain) } catch (e) { console.error(e) }
  try { registerGhostControl(ipcMain) } catch (e) { console.error(e) }
  try { registerSystemHandlers(ipcMain) } catch (e) { console.error(e) }
  try { registerGalleryHandlers(ipcMain) } catch (e) { console.error(e) }
  try { registerFileWrite(ipcMain) } catch (e) { console.error(e) }
  try { registerFileRead(ipcMain) } catch (e) { console.error(e) }
  try { registerFileOps(ipcMain) } catch (e) { console.error(e) }
  try { registerFileOpen(ipcMain) } catch (e) { console.error(e) }
  try { registerFileScanner(ipcMain) } catch (e) { console.error(e) }
  try { registerDirLoader(ipcMain) } catch (e) { console.error(e) }
  try { registerAppLauncher(ipcMain) } catch (e) { console.error(e) }
  try { registerAdbHandlers(ipcMain) } catch (e) { console.error(e) }

  try { registerDropZoneControl(ipcMain) } catch (e) { console.error(e) }
  try { registerScreenPeeler() } catch (e) { console.error(e) }
  try { registerPhantomKeyboard() } catch (e) { console.error(e) }

  try { registerWidgetMaker() } catch (e) { console.error(e) }
  
  try { registerUserProfileHandlers() } catch (e) { console.error(e) }
  try { registerSystemProfileHandlers() } catch (e) { console.error(e) }


  // Mocks for any leftover dashboard calls to prevent crashes if they aren't properly replaced
  // Removed duplicate add-message, get-history, clear-history handlers
  ipcMain.handle('get-app-version', async () => '1.0.0')
  ipcMain.handle('select-storage-path', async () => null)
  ipcMain.handle('check-for-updates', async () => false)
  ipcMain.handle('download-update', async () => false)
  ipcMain.handle('install-update', async () => false)
}

export function setupJarvisTerminal(mainWindow: BrowserWindow) {
  try { setupTerminal(mainWindow) } catch (e) { console.error(e) }
}
