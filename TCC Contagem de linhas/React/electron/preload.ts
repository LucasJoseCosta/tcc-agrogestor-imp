
import { contextBridge, ipcRenderer } from 'electron'
import { Safra } from './processador'

// Este é o 'contrato' da nossa API.
const api = {
  // NOVA FUNÇÃO:
  // O React vai chamar 'window.electronAPI.ping()'
  // Isso vai invocar 'ping' no main process e retornar a resposta (Promise).
  selecionarArquivo: (): Promise<string | null> => ipcRenderer.invoke('dialog:abrirArquivo'),
  processarCSV: (args: { caminho: string; dataInicio: string; dataFim: string }): Promise<Safra | null> => ipcRenderer.invoke('processar:csv', args)
}

// --- A MÁGICA ---
// Isso expõe a 'api' para o React sob o nome 'window.electronAPI'
// com segurança.
contextBridge.exposeInMainWorld('electronAPI', api)
