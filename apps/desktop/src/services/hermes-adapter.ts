export class HermesAdapter {
  private socket: WebSocket | null = null
  private currentSessionId: string | null = null
  private messageBuffer = ''

  async getConnectionInfo() {
    const conn = await window.hermesDesktop.getConnection(null)
    const wsUrlResult = await window.hermesDesktop.getGatewayWsUrl(null)
    
    let wsUrl = ''
    if (typeof wsUrlResult === 'string') {
      wsUrl = wsUrlResult
    } else if (wsUrlResult && typeof wsUrlResult === 'object' && wsUrlResult.ok) {
      wsUrl = wsUrlResult.wsUrl
    } else {
      const base = conn.baseUrl.replace(/^http/, 'ws')
      wsUrl = `${base}/api/ws?token=${encodeURIComponent(conn.token)}`
    }
    
    return { ...conn, wsUrl }
  }

  async connectGateway() {
    if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
      return
    }

    const { wsUrl } = await this.getConnectionInfo()

    return new Promise<void>((resolve, reject) => {
      this.socket = new WebSocket(wsUrl)
      
      this.socket.onopen = () => resolve()
      
      this.socket.onerror = (err) => reject(err)
      
      this.socket.onmessage = (event) => {
        try {
          const frame = JSON.parse(event.data)
          if (frame.method === 'event' && frame.params) {
            this.handleGatewayEvent(frame.params)
          }
        } catch (e) {
          // ignore invalid frames
        }
      }
      
      this.socket.onclose = () => {
        this.socket = null
      }
    })
  }

  private handleGatewayEvent(event: any) {
    if (event.type === 'message.delta' || event.type === 'agent.message_chunk') {
      window.dispatchEvent(new CustomEvent('jarvis-state', { detail: 'SPEAKING' }))
      if (event.payload?.text) {
        this.messageBuffer += event.payload.text
      }
    } else if (event.type === 'message.complete' || event.type === 'agent.complete') {
      window.dispatchEvent(new CustomEvent('jarvis-state', { detail: 'LISTEN' }))
      if (this.messageBuffer.trim()) {
        this.saveMessage('model', this.messageBuffer.trim())
        this.messageBuffer = ''
      }
    } else if (event.type === 'tool.start') {
      window.dispatchEvent(new CustomEvent('jarvis-state', { detail: 'PROCESSING' }))
    }
  }

  async getOrCreateSession() {
    if (this.currentSessionId) {
      return this.currentSessionId
    }

    try {
      const response = await window.hermesDesktop.api({
        path: '/api/sessions',
        method: 'POST',
        body: {}
      })
      this.currentSessionId = (response as any).id
      return this.currentSessionId
    } catch (e) {
      console.error('Failed to create session:', e)
      throw e
    }
  }

  async saveMessage(role: 'user' | 'model' | 'jarvis', text: string) {
    if (!text) return
    const safeRole = role === 'jarvis' ? 'assistant' : role === 'model' ? 'assistant' : role
    
    // We only need to manually save to Hermes if it's not already in the session
    // But since `submitPrompt` pushes to the session, we mostly rely on Hermes.
    // For Jarvis UI, maybe we just dispatch an event or rely on `getHistory`.
    // Let's implement storing in IPC for Jarvis UI just in case it relies on it locally.
    try {
      await window.electron.ipcRenderer.invoke('add-message', {
        role: role === 'jarvis' ? 'model' : role,
        parts: [{ text }]
      })
    } catch (e) {
      // ignore
    }
  }

  async getHistory() {
    if (!this.currentSessionId) return []
    try {
      const response = await window.hermesDesktop.api({
        path: `/api/sessions/${this.currentSessionId}/messages`,
        method: 'GET'
      })
      
      const messages = (response as any).messages || []
      return messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : m.role,
        parts: [{ text: m.content }]
      }))
    } catch (e) {
      return []
    }
  }

  async clearHistory() {
    if (this.currentSessionId) {
      try {
        await window.hermesDesktop.api({
          path: `/api/sessions/${this.currentSessionId}`,
          method: 'DELETE'
        })
      } catch (e) {
        // ignore
      }
      this.currentSessionId = null
    }
    
    try {
      await window.electron.ipcRenderer.invoke('clear-history')
      return true
    } catch (e) {
      return false
    }
  }

  async submitPrompt(text: string) {
    const sessionId = await this.getOrCreateSession()
    
    await this.connectGateway()
    
    // Save locally
    await this.saveMessage('user', text)
    
    window.dispatchEvent(new CustomEvent('jarvis-state', { detail: 'PROCESSING' }))
    
    try {
      await window.hermesDesktop.api({
        path: `/api/sessions/${sessionId}/messages`,
        method: 'POST',
        body: { content: text },
        timeoutMs: 1800000
      })
    } catch (e) {
      console.error('Failed to submit prompt:', e)
      window.dispatchEvent(new CustomEvent('jarvis-state', { detail: 'LISTEN' }))
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close()
      this.socket = null
    }
  }
}

export const hermesAdapter = new HermesAdapter()
