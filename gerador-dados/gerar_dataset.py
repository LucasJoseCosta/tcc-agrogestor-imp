import csv
import random
from datetime import date, timedelta
import os

# --- Configurações ---
# Lista com as quantidades de linhas que você precisa para o TCC
TAMANHOS_PARA_TESTE = [1000, 10000, 100000] 

SAFRAS = {
    "2024-2025": {
        "Soja TMG 7062": 50.5,
        "Milho Safrinha": 30.0,
        "Trigo Tremez": 25.0
    }
}
CATEGORIAS_DESPESA = ["Insumos", "Mao de Obra", "Combustivel", "Manutencao", "Impostos"]
CATEGORIAS_RECEITA = ["Venda Cooperativa", "Venda Direta"]

# --- Lógica de Geração ---
def gerar_dataset(qtd_linhas):
    # Define o nome do arquivo baseado no tamanho (ex: dataset_1k.csv)
    nome_arquivo = f"dataset_{int(qtd_linhas/1000)}k.csv"
    
    cabecalho = [
        "safra_id", "cultura_nome", "cultura_area_hectares", "lancamento_id", 
        "lancamento_data", "lancamento_tipo", "lancamento_categoria", 
        "lancamento_descricao", "lancamento_valor"
    ]
    
    print(f"Gerando {nome_arquivo} com {qtd_linhas} linhas... aguarde.")

    with open(nome_arquivo, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f, delimiter=';')
        writer.writerow(cabecalho)

        for i in range(1, qtd_linhas + 1):
            safra_id = "2024-2025"
            cultura_nome = random.choice(list(SAFRAS[safra_id].keys()))
            cultura_area = SAFRAS[safra_id][cultura_nome]
            
            lancamento_id = i
            
            start_date = date(2024, 8, 1)
            end_date = date(2025, 7, 31)
            random_date = start_date + timedelta(days=random.randint(0, (end_date - start_date).days))
            lancamento_data = random_date.strftime('%Y-%m-%d')
            
            lancamento_tipo = random.choices(['despesa', 'receita'], weights=[0.75, 0.25], k=1)[0]
            
            if lancamento_tipo == 'despesa':
                lancamento_categoria = random.choice(CATEGORIAS_DESPESA)
                lancamento_descricao = f"Despesa genérica para {lancamento_categoria}"
                lancamento_valor = round(random.uniform(100.0, 5000.0), 2)
            else: 
                lancamento_categoria = random.choice(CATEGORIAS_RECEITA)
                lancamento_descricao = f"Receita de {cultura_nome}"
                lancamento_valor = round(random.uniform(10000.0, 150000.0), 2)
            
            writer.writerow([
                safra_id, cultura_nome, cultura_area, lancamento_id,
                lancamento_data, lancamento_tipo, lancamento_categoria,
                lancamento_descricao, lancamento_valor
            ])

    print(f"✅ Sucesso! Arquivo '{nome_arquivo}' criado.")

if __name__ == "__main__":
    # Loop para gerar os 3 arquivos sequencialmente
    for tamanho in TAMANHOS_PARA_TESTE:
        gerar_dataset(tamanho)
    
    print("\n--- TODOS OS ARQUIVOS FORAM GERADOS ---")