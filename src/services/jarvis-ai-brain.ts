import { hermesAdapter } from './hermes-adapter'

export interface ChatMessage {
  role: 'user' | 'model'
  parts: [{ text: string }]
}

export const saveMessage = async (role: 'user' | 'model' | 'jarvis', text: string) => {
  return hermesAdapter.saveMessage(role, text)
}

export const getHistory = async (): Promise<ChatMessage[]> => {
  return hermesAdapter.getHistory()
}

export const clearHistory = async (): Promise<boolean> => {
  return hermesAdapter.clearHistory()
}

export const saveCoreMemory = async (fact: string): Promise<string> => {
  try {
    const success = await window.hermesDesktop.api({
      path: '/api/memory',
      method: 'POST',
      body: { content: fact }
    })

    if (success) {
      return `✅ Successfully committed to permanent memory: "${fact}"`
    }
    return '❌ System failure: Could not save to permanent memory.'
  } catch (error) {
    return `❌ System failure: ${String(error)}`
  }
}

export const retrieveCoreMemory = async (): Promise<string> => {
  try {
    const memories = await window.hermesDesktop.api({
      path: '/api/memory',
      method: 'GET'
    })

    if (memories && (memories as any).length > 0) {
      return `Here is the permanent memory bank data:\n${JSON.stringify(memories)}`
    }
    return 'The permanent memory bank is currently empty.'
  } catch (error) {
    return `❌ System failure: ${String(error)}`
  }
}
