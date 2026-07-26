import { hermesAdapter } from './hermes-adapter'

export class GeminiLiveService {
  public isConnected: boolean = false
  private isMicMuted: boolean = false
  public analyser: any = null // Mock analyser to prevent crashes
  public apiKey: string = 'hermes-auth-handled-internally'

  constructor() {}

  setMute(muted: boolean) {
    this.isMicMuted = muted
    // Voice pipeline is out of scope
  }

  async connect(): Promise<void> {
    try {
      await window.hermesDesktop.api({ path: '/api/status' })
      this.isConnected = true
      await hermesAdapter.connectGateway()
    } catch (e) {
      this.isConnected = false
      throw new Error('Failed to connect to Hermes backend')
    }
  }

  sendVideoFrame(base64Image: string): void {
    // Forward video frame to python engine if supported later
  }

  sendTextCommand(text: string): void {
    if (this.isConnected) {
      hermesAdapter.submitPrompt(text)
    }
  }

  setFile(filePath: string): void {
    // track file context for next prompt
  }

  disconnect(): void {
    this.isConnected = false
    hermesAdapter.disconnect()
  }
}

export const jarvisService = new GeminiLiveService()
