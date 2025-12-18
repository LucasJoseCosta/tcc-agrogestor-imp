
import { contextBridge, ipcRenderer } from 'electron'
import { Safra } from './processador'

const api = {
  selecionarArquivo: (): Promise<string | null> => ipcRenderer.invoke('dialog:abrirArquivo'),
  processarCSV: (args: { caminho: string; dataInicio: string; dataFim: string }): Promise<Safra | null> => ipcRenderer.invoke('processar:csv', args)
}

contextBridge.exposeInMainWorld('electronAPI', api)
