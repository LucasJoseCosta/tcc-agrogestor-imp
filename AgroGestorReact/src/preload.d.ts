export interface IElectronAPI {
  selecionarArquivo: () => Promise<string | null>,
  processarCSV: (args: { 
    caminho: string; 
    dataInicio: string; 
    dataFim: string; 
  }) => Promise<Safra | null>
}

declare global {
  interface Window {
    electronAPI: IElectronAPI
  }
}