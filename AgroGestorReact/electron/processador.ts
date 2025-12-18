/* eslint-disable @typescript-eslint/no-explicit-any */
// electron/processador.ts
import Papa from 'papaparse'
import { SimpleLinearRegression } from 'ml-regression'

// --- Interfaces (Não mudam) ---
export interface LancamentoFinanceiro {
  data: Date
  categoria: string
  descricao: string
  valor: number
}

export interface Cultura {
  nome: string
  lancamentos: LancamentoFinanceiro[]
  balanco: {
    receitas: number
    despesas: number
    lucro: number
  }
  projecaoCusto?: number
}

export interface Safra {
  nome: string
  culturas: { [key: string]: Cultura } 
}

// --- Função Principal ---
export function processarDadosCSV(csvContent: string, dataInicio: string, dataFim: string): Safra {
  const safra: Safra = {
    nome: "Safra",
    culturas: {} 
  }

  const dados = Papa.parse(csvContent, {
    header: true,
    skipEmptyLines: true
  }).data as any[]

  // 1. Loop de Leitura e Filtro (Não muda)
  for (const linha of dados) {
    const culturaNome = linha.cultura_nome
    const safraNome = linha.safra_id 
    if (!culturaNome) continue
    if (safraNome) safra.nome = safraNome
    const dataLancamento = new Date(linha.lancamento_data)
    if (dataInicio && dataLancamento < new Date(dataInicio)) continue
    if (dataFim && dataLancamento > new Date(dataFim)) continue
    if (!safra.culturas[culturaNome]) {
      safra.culturas[culturaNome] = {
        nome: culturaNome,
        lancamentos: [],
        balanco: { receitas: 0, despesas: 0, lucro: 0 }
      }
    }
    const cultura = safra.culturas[culturaNome]!
    let valor = parseFloat(linha.lancamento_valor)
    if (linha.lancamento_tipo === 'despesa') valor = -valor
    cultura.lancamentos.push({
      data: dataLancamento,
      categoria: linha.lancamento_categoria,
      descricao: linha.lancamento_descricao,
      valor: valor
    })
  }

  // 2. Loop de Cálculo de Balanço (Não muda)
  for (const cultura of Object.values(safra.culturas)) { 
    let receitas = 0
    let despesas = 0
    for (const lancamento of cultura.lancamentos) {
      if (lancamento.valor > 0) {
        receitas += lancamento.valor
      } else {
        despesas += lancamento.valor
      }
    }
    cultura.balanco.receitas = receitas
    cultura.balanco.despesas = despesas
    cultura.balanco.lucro = receitas + despesas
  }

  // --- 3. CÁLCULO DA PROJEÇÃO (LÓGICA CORRIGIDA) ---
  console.log('--- Calculando projeções de custo (v2) ---')
  for (const cultura of Object.values(safra.culturas)) {
    // Pega apenas as despesas. A ordenação por data não é mais estritamente necessária,
    // mas é uma boa prática.
    const despesas = cultura.lancamentos
      .filter(l => l.valor < 0)
      .sort((a, b) => a.data.getTime() - b.data.getTime());

    if (despesas.length < 2) {
      console.log(`Projeção pulada para ${cultura.nome}: dados insuficientes (${despesas.length})`);
      continue;
    }

    // --- A GRANDE MUDANÇA ESTÁ AQUI ---
    // x = índice do lançamento (0, 1, 2, 3...)
    // y = custo acumulado
    const x_indice: number[] = [];
    const y_custo_acumulado: number[] = [];
    let custoAcumulado = 0;

    // Usamos forEach para obter o 'index' (0, 1, 2...)
    despesas.forEach((despesa, index) => {
      custoAcumulado += Math.abs(despesa.valor);
      
      x_indice.push(index); // X agora é 0, 1, 2, 3...
      y_custo_acumulado.push(custoAcumulado);
    });
    // --- FIM DA MUDANÇA ---
    
    try {
      // Agora o 'x_indice' (0, 1, 2...) tem variação garantida
      const regressao = new SimpleLinearRegression(x_indice, y_custo_acumulado);
      
      // Vamos projetar o próximo "lote" de lançamentos.
      // Se temos 500 despesas (índice 0 a 499), vamos prever o custo
      // quando tivermos mais 10% de lançamentos (lançamento 550).
      const proximoPonto = despesas.length * 1.1; // Projeção 10% à frente
      
      const custoProjetado = regressao.predict(proximoPonto);
      
      cultura.projecaoCusto = custoProjetado; // Armazena o resultado
      console.log(`Projeção para ${cultura.nome} (10% mais lançamentos): R$ ${custoProjetado.toFixed(2)}`);

    } catch (err) {
      console.error(`Erro ao calcular regressão para ${cultura.nome}: ${err}`);
    }
  }
  // --- FIM DO LOOP DE PROJEÇÃO ---

  return safra
}