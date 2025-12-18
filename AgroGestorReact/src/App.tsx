/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// src/App.tsx
import { useState } from 'react'
// --- CORREÇÃO 1: Removemos 'Cultura' daqui ---
import { Safra } from '../electron/processador'
import GraficoDespesas from './components/GraficoDespesas'
import './App.css'

// Função helper (não muda)
function formatarResultadosTexto(safra: Safra, tempoMs: number | null): string {
  let texto = `Resultados da ${safra.nome}:\n`
  texto += "===================================\n\n"

  const culturasArray = Object.values(safra.culturas)

  if (culturasArray.length === 0) {
    return "Nenhuma cultura encontrada nos filtros."
  }

  for (const cultura of culturasArray) {
    texto += `Cultura: ${cultura.nome}\n`
    
    texto += `  Receitas: R$ ${cultura.balanco.receitas.toFixed(2)}\n`
    texto += `  Despesas: R$ ${cultura.balanco.despesas.toFixed(2)}\n`
    texto += `  Balanço:  R$ ${cultura.balanco.lucro.toFixed(2)}\n`

    // --- ESTE É O "PASSO 3" QUE FALTAVA ---
    // Ele verifica se o backend calculou e enviou a projeção
    if (cultura.projecaoCusto) {
      texto += `  PROJEÇÃO DE CUSTO (30 dias): R$ ${cultura.projecaoCusto.toFixed(2)}\n`
    } else {
      // Se não houver dados suficientes, o backend não envia, e mostramos isso
      texto += `  (Projeção de custo indisponível: dados insuficientes)\n`
    }
    // --- FIM DA ADIÇÃO ---

    if (tempoMs !== null) {
      texto += `\n\n--- TEMPO DE PROCESSAMENTO: ${tempoMs.toFixed(2)} ms ---`;
    }
    
    texto += `  (Total de ${cultura.lancamentos.length} lançamentos)\n\n`
  }

  return texto
}


function App(): JSX.Element {
  // Estados (não mudam)
  const [caminhoArquivo, setCaminhoArquivo] = useState<string>('')
  const [dataInicio, setDataInicio] = useState<string>('')
  const [dataFim, setDataFim] = useState<string>('')

  const [safra, setSafra] = useState<Safra | null>(null)
  const [textoResultado, setTextoResultado] = useState<string>('')
  const [erro, setErro] = useState<string | null>(null)
  const [status, setStatus] = useState<string>('Pronto.')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const [_tempoDeProcessamento, setTempoDeProcessamento] = useState<number | null>(null);



  // --- CORREÇÃO 2: A FUNÇÃO QUE FALTAVA ---
  // Ação para o botão "Selecionar Arquivo"
  const handleSelecionarArquivo = async () => {
    setStatus('Selecionando arquivo...')
    const caminho = await window.electronAPI.selecionarArquivo()
    if (caminho) {
      setCaminhoArquivo(caminho) // Agora o setCaminhoArquivo é usado (Erro 2 corrigido)
      setStatus(`Arquivo selecionado: ${caminho}`)
    } else {
      setStatus('Seleção de arquivo cancelada.')
    }
  }
  // --- FIM DA CORREÇÃO 2 ---


  // Ação para o botão "Processar" (não muda)
  const handleProcessar = async () => {
    if (!caminhoArquivo) {
      setErro('Por favor, selecione um arquivo CSV primeiro.')
      setStatus('Erro: Nenhum arquivo selecionado.')
      return
    }

    setErro(null)
    setSafra(null)
    setTextoResultado('')
    setTempoDeProcessamento(null);
    setIsLoading(true)
    setStatus('Processando dados...')

    try {
      const startTime = performance.now();

      const safraProcessada = await window.electronAPI.processarCSV({
        caminho: caminhoArquivo,
        dataInicio: dataInicio,
        dataFim: dataFim
      })

      const endTime = performance.now();
      const duracaoMs = endTime - startTime;
      setTempoDeProcessamento(duracaoMs);

      console.log('React: Dados recebidos:', safraProcessada)

      if (safraProcessada && Object.keys(safraProcessada.culturas).length > 0) {
        setSafra(safraProcessada)
        setTextoResultado(formatarResultadosTexto(safraProcessada, duracaoMs))
        setStatus('Processamento concluído com sucesso.')
      } else if (safraProcessada) {
        setErro('Processado, mas nenhum dado de cultura foi encontrado no arquivo ou nos filtros selecionados.')
        setStatus('Processamento concluído, mas sem dados.')
      } else {
        setErro('Ocorreu um erro no backend ao processar o arquivo.')
        setStatus('Erro no processamento.')
      }

    } catch (error: any) {
      setErro(`Erro: ${error.message}`)
      setStatus('Falha no processamento.')
    }

    setIsLoading(false)
  }

  // Função de renderização (não muda)
  const renderizarResultados = () => {
    if (erro) {
      return <p className="textoErro">{erro}</p>
    }
    if (isLoading) {
      return <p className="textoPlaceholder">Processando, por favor aguarde...</p>
    }
    if (!safra) {
      return <p className="textoPlaceholder">Os resultados da análise aparecerão aqui.</p>
    }

    return (
      <>
        <h3>Gráfico de Despesas (Geral da Safra)</h3>
        <GraficoDespesas safra={safra} />

        <h3>Resultados Detalhados</h3>
        <textarea 
          className="resultsTextArea" 
          readOnly 
          value={textoResultado} 
        />
      </>
    )
  }

  // O JSX (Layout) (não muda)
  return (
    <div className="appContainer">
      <div className="appBody">

        <div className="controlsColumn">
          <h2>Controles</h2>

          <div className="formGroup">
            <label>Arquivo CSV</label>
            {/* Este botão agora encontra a função (Erro 3 corrigido) */}
            <button onClick={handleSelecionarArquivo}>Selecionar Arquivo</button>
            {caminhoArquivo && 
              <p style={{fontSize: '12px', wordBreak: 'break-all'}}>{caminhoArquivo}</p>
            }
          </div>

          <div className="formGroup">
            <label htmlFor="dataInicio">Data Início (Filtro)</label>
            <input 
              type="date" 
              id="dataInicio"
              className="formInput"
              value={dataInicio}
              onChange={(e) => setDataInicio(e.target.value)}
            />
          </div>

          <div className="formGroup">
            <label htmlFor="dataFim">Data Fim (Filtro)</label>
            <input 
              type="date" 
              id="dataFim"
              className="formInput"
              value={dataFim}
              onChange={(e) => setDataFim(e.target.value)}
            />
          </div>

          <button onClick={handleProcessar} className="processButton" disabled={isLoading}>
            {isLoading ? 'Processando...' : 'Processar Dados'}
          </button>
          
          {isLoading && <progress className="loadingBar"></progress>}
        </div>

        <div className="resultsColumn">
          {renderizarResultados()}
        </div>
      </div>

      <footer className="appFooter">
        {status}
      </footer>
    </div>
  )
}

export default App