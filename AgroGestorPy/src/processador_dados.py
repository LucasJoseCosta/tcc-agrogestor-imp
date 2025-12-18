import csv
from datetime import datetime
import time
import os
import numpy as np
from sklearn.linear_model import LinearRegression

# --- Definição das Classes do Modelo de Dados ---
# Estas classes representam a estrutura hierárquica que definimos na metodologia.
class LancamentoFinanceiro:
    def __init__(self, id, data, tipo, categoria, descricao, valor):
        self.id = int(id)
        # Converte a string de data do CSV para um objeto datetime
        self.data = datetime.strptime(data, '%Y-%m-%d').date()
        self.tipo = tipo
        self.categoria = categoria
        self.descricao = descricao
        self.valor = float(valor)

class Cultura:
    def __init__(self, nome, area_hectares):
        self.nome = nome
        self.area_hectares = float(area_hectares)
        self.lancamentos = []
        # Atributos para armazenar os resultados calculados
        self.total_receitas = 0.0
        self.total_despesas = 0.0
        self.balanco_final = 0.0
        self.balanco_por_hectare = 0.0
        self.despesas_por_categoria = {}
        self.projecao_custo_30_dias = 0.0

    def adicionar_lancamento(self, lancamento):
        self.lancamentos.append(lancamento)

    def calcular_balanco_e_projecao(self):
        """Limpa os resultados anteriores para reprocessamento"""
        self.total_receitas = 0.0
        self.total_despesas = 0.0
        self.despesas_por_categoria = {}
        
        for lanc in self.lancamentos:
            if lanc.tipo == 'receita':
                self.total_receitas += lanc.valor
            else: # despesa
                self.total_despesas += lanc.valor
                # Agrupa despesas por categoria
                if lanc.categoria not in self.despesas_por_categoria:
                    self.despesas_por_categoria[lanc.categoria] = 0.0
                self.despesas_por_categoria[lanc.categoria] += lanc.valor
        
        self.balanco_final = self.total_receitas - self.total_despesas
        
        # Evita divisão por zero caso a área não seja informada
        if self.area_hectares > 0:
            self.balanco_por_hectare = self.balanco_final / self.area_hectares
        
        # Projeção de custo para os próximos 30 dias
        self.projecao_custo_30_dias = self._calcular_projecao_custo()
    
    def _calcular_projecao_custo(self):
        despesas = [lanc for lanc in self.lancamentos if lanc.tipo == 'despesa']
        
        if len(despesas) < 2:
            return 0.0 # Dados insuficientes para projeção
        
        # Prepara os dados para a regressão
        despesas.sort(key=lambda x: x.data)
        primeira_data = despesas[0].data
        
        # X: dias desde a primeira despesa, Y: valor da despesa
        x = np.array([(d.data - primeira_data).days for d in despesas]).reshape(-1, 1)
        y = np.array([d.valor for d in despesas])
        
        # Cria e treina o modelo de regressão linear
        modelo = LinearRegression()
        modelo.fit(x, y)
        
        # Projeta o custo para 30 dias
        ultimo_dia = (despesas[-1].data - primeira_data).days
        dias_futuros = np.arange(ultimo_dia + 1, ultimo_dia + 31).reshape(-1, 1)
        projecoes = modelo.predict(dias_futuros)
        
        return max(0.0, np.sum(projecoes)) # Garante que a projeção não seja negativa
        
class Safra:
    def __init__(self, identificador):
        self.identificador = identificador
        # Usamos um dicionário para acesso rápido às culturas pelo nome
        self.culturas = {}

    def obter_ou_criar_cultura(self, nome, area_hectares):
        """Evita criar culturas duplicadas. Se já existe, retorna; senão, cria."""
        if nome not in self.culturas:
            self.culturas[nome] = Cultura(nome, area_hectares)
        return self.culturas[nome]

    def calcular_resultados_safra(self):
        """Chama o cálculo para cada cultura dentro da safra."""
        for cultura in self.culturas.values():
            cultura.calcular_balanco_e_projecao()

class ProcessadorDeDados:
    def __init__(self):
        self.safra = None
    
    def carregar_e_analisar(self, caminho_arquivo, data_inicio_str=None, data_fim_str=None, progress_callback=None):
        """
        Método principal que orquestra a leitura, filtragem e análise dos dados.
        """
        data_inicio = datetime.strptime(data_inicio_str, '%Y-%m-%d').date() if data_inicio_str else None
        data_fim = datetime.strptime(data_fim_str, '%Y-%m-%d').date() if data_fim_str else None
        
        self.safra = Safra("Safra analisada")
        try:
            with open(caminho_arquivo, 'r', encoding='utf-8') as f:
                total_linhas = sum(1 for row in f) - 1
            
            with open(caminho_arquivo, 'r', encoding='utf-8') as f:
                leitor = csv.reader(f, delimiter=';')
                next(leitor)
                
                for i, linha in enumerate(leitor):
                    lanc_data_obj = datetime.strptime(linha[4], '%Y-%m-%d').date()
                    if(data_inicio and lanc_data_obj < data_inicio) or \
                      (data_fim and lanc_data_obj > data_fim):
                        continue
                    
                    if progress_callback and i % 100 == 0:
                        progress_callback(i / total_linhas)
                        
                    (safra_id, cultura_nome, cultura_area, lanc_id,
                     lanc_data, lanc_tipo, lanc_categoria,
                     lanc_desc, lanc_valor) = linha
                    
                    cultura_obj = self.safra.obter_ou_criar_cultura(cultura_nome, cultura_area)
                    lancamento_obj = LancamentoFinanceiro(lanc_id, lanc_data, lanc_tipo, lanc_categoria, lanc_desc, lanc_valor)
                    cultura_obj.adicionar_lancamento(lancamento_obj)
                
                self.safra.calcular_resultados_safra()
                
                if progress_callback:
                    progress_callback(1.0)
                    
                return self.safra
        except Exception as e:
            print(f"Erro ao processar o arquivo {e}")
            return None

             