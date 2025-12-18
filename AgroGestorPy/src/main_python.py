from src.processador_dados import ProcessadorDeDados
import customtkinter as ctk
from tkinter import filedialog
import time
from matplotlib.figure import Figure
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
import threading
import queue


# --- Classe Principal da Aplicação ---
class App(ctk.CTk):
    def __init__(self):
        super().__init__()
        self.processador = ProcessadorDeDados()
        self.caminho_arquivo_selecionado = None

        # --- Configurações da Janela ---
        self.title("AgroGestor - Análise de Safra (Python/CustomTkinter)")
        self.geometry("1000x700")
        
        self.result_queue = queue.Queue()
        
        self.grid_columnconfigure(1, weight=1) # Coluna do gráfico/texto expande
        self.grid_rowconfigure(1, weight=1)    # Linha do conteúdo principal expande

        # --- SEÇÃO 1: PAINEL DE CONTROLE (LADO ESQUERDO) ---
        self.control_frame = ctk.CTkFrame(self, width=250)
        self.control_frame.grid(row=0, column=0, rowspan=2, padx=10, pady=10, sticky="ns")
        
        ctk.CTkLabel(self.control_frame, text="Filtros de Análise", font=ctk.CTkFont(size=16, weight="bold")).pack(pady=10)
        
        self.upload_button = ctk.CTkButton(self.control_frame, text="Selecionar Arquivo CSV", command=self.selecionar_arquivo)
        self.upload_button.pack(pady=10, padx=20, fill="x")
        self.file_label = ctk.CTkLabel(self.control_frame, text="Nenhum arquivo selecionado.", text_color="gray")
        self.file_label.pack(pady=5, padx=20)

        ctk.CTkLabel(self.control_frame, text="Data Início (AAAA-MM-DD):").pack(pady=(10, 5))
        self.start_date_entry = ctk.CTkEntry(self.control_frame, placeholder_text="2024-08-01")
        self.start_date_entry.pack(pady=5)

        ctk.CTkLabel(self.control_frame, text="Data Fim (AAAA-MM-DD):").pack(pady=(10, 5))
        self.end_date_entry = ctk.CTkEntry(self.control_frame, placeholder_text="2025-07-31")
        self.end_date_entry.pack(pady=5)

        self.process_button = ctk.CTkButton(self.control_frame, text="Filtrar e Processar", command=self.iniciar_processamento)
        self.process_button.pack(pady=20, padx=20, fill="x")
        
        self.progress_bar = ctk.CTkProgressBar(self.control_frame)
        self.progress_bar.set(0)
        self.progress_bar.pack(pady=10, padx=20, fill="x")

        # --- SEÇÃO 2: PAINEL DE RESULTADOS (LADO DIREITO) ---
        self.main_frame = ctk.CTkFrame(self)
        self.main_frame.grid(row=1, column=1, padx=10, pady=(0, 10), sticky="nsew")
        self.main_frame.grid_rowconfigure(0, weight=1) # Faz a área do gráfico expandir
        self.main_frame.grid_rowconfigure(1, weight=1) # Faz a área do texto expandir
        self.main_frame.grid_columnconfigure(0, weight=1)
        
        # Gráfico
        fig = Figure(figsize=(5, 4), dpi=100)
        self.canvas = FigureCanvasTkAgg(fig, master=self.main_frame)
        self.canvas.get_tk_widget().grid(row=0, column=0, padx=5, pady=5, sticky="nsew")
        self.ax = fig.add_subplot(111)
        
        # Caixa de Texto
        self.result_textbox = ctk.CTkTextbox(self.main_frame, wrap="none")
        self.result_textbox.grid(row=1, column=0, padx=5, pady=5, sticky="nsew")
        
         # --- SEÇÃO 3: STATUS BAR (RODAPÉ) ---
        self.status_frame = ctk.CTkFrame(self)
        self.status_frame.grid(row=2, column=0, columnspan=2, padx=10, pady=(0, 10), sticky="ew")
        self.status_frame.grid_columnconfigure(0, weight=1)
        self.status_label = ctk.CTkLabel(self.status_frame, text="Pronto para processar. Insira as datas e clique no botão.", justify="left")
        self.status_label.grid(row=0, column=0, padx=10, pady=5, sticky="w")
        
        # Inicia o "ouvinte" da fila de resultados
        self.verificar_fila_resultados()
    
    def selecionar_arquivo(self):
        """Abre a janela para o usuário escolher um arquivo .csv"""
        self.caminho_arquivo_selecionado = filedialog.askopenfilename(
             title="Selecione o arquivp de dados",
             filetypes=(("Arquivos CSV", "*.csv"), ("Todos os arquivos", "*.*"))
         )
        if self.caminho_arquivo_selecionado:
             nome_arquivo = self.caminho_arquivo_selecionado.split("/")[-1]
             self.file_label.configure(text=nome_arquivo, text_color="white")
        else:
            self.file_label.configure(text="Nenhum arquivo selecionado.", text_color="gray")

    def iniciar_processamento(self):
        if not self.caminho_arquivo_selecionado:
            self.status_label.configure(text="Erro: Por favor, selecione um arquivo CSV primeiro.")
            return
        
        self.process_button.configure(state="disabled")
        self.status_label.configure(text="Processando...")
        self.progress_bar.set(0)
        self.result_textbox.delete("1.0", "end")
        self.ax.clear()
        self.canvas.draw()
        
        data_inicio = self.start_date_entry.get() or None
        data_fim = self.end_date_entry.get() or None
        
        thread = threading.Thread(target=self.tarefa_worker, args=(data_inicio, data_fim))
        thread.start()
        
    def tarefa_worker(self, data_inicio, data_fim):
        def progress_callback(progresso):
            self.result_queue.put(("progresso", progresso))
            
        start_time = time.perf_counter()
        
        safra_processada = self.processador.carregar_e_analisar(self.caminho_arquivo_selecionado, data_inicio, data_fim, progress_callback)
        
        end_time = time.perf_counter()
        tempo_total_ms = (end_time - start_time) * 1000
        
        self.result_queue.put(("resultado", (safra_processada, tempo_total_ms)))
        
    def verificar_fila_resultados(self):
        try:
            while not self.result_queue.empty():
                tipo_msg, dados = self.result_queue.get(block=False)
                 
                if tipo_msg == "progresso":
                    self.progress_bar.set(dados)
                
                elif tipo_msg == "resultado":
                    safra_processada, tempo_total_ms = dados
                    texto_resultado = self.formatar_resultados_texto(safra_processada)
                    
                    if tempo_total_ms is not None:
                        texto_resultado += f"\n\n--- TEMPO DE PROCESSAMENTO: {tempo_total_ms:.2f} ms ---"
                    
                    self.result_textbox.insert("1.0", texto_resultado)
                    self.atualizar_grafico(safra_processada)
                    
                    self.status_label.configure(text="Processamento concluído com sucesso!")
                    self.process_button.configure(state="normal")     
        finally:
            self.after(100, self.verificar_fila_resultados)
                    
    def atualizar_grafico(self, safra):
        self.ax.clear()
        if not safra or not safra.culturas:
            self.ax.set_title("Nenhum dado para exibir")
            self.canvas.draw()
            return
        
        # Agrega despesas de todas as culturas
        despesas_agregadas = {}
        for cultura in safra.culturas.values():
            for categoria, valor in cultura.despesas_por_categoria.items():
                if categoria not in despesas_agregadas:
                    despesas_agregadas[categoria] = 0.0
                despesas_agregadas[categoria] += valor
            
        if not despesas_agregadas:
            self.ax.set_title("Nenhum dado para exibir")
            self.canvas.draw()
            return
        
        labels = despesas_agregadas.keys()
        sizes = despesas_agregadas.values()
        
        self.ax.pie(sizes, labels=labels, autopct='%1.1f%%', startangle=90)
        self.ax.axis('equal')
        self.ax.set_title("Distribuição de Despesas (Todas as Culturas)")
        self.canvas.draw()

    # --- Função auxiliar para formatar a saída ---
    def formatar_resultados_texto(self, safra):
        if not safra:
            return "Erro ao processar os dados."
        
        output_string = f"Resultados para a Safra: {safra.identificador}\n"
        output_string += "+" * 50 + "\n\n"
        
        if not safra.culturas:
            output_string += "Nenhuma dado encontrado para o período selecionado."
        
        for nome_cultura, cultura_obj in sorted(safra.culturas.items()):
            output_string += f"Cultura: {nome_cultura}\n"
            output_string += f" - Balanço Final: R$ {cultura_obj.balanco_final:,.2f}\n"
            output_string += f" - Projeção de Custo (30 dias): R$ {cultura_obj.projecao_custo_30_dias:,.2f}\n"
            output_string += "-" * 50 + "\n\n"
            
        return output_string

# --- Ponto de Entrada da Aplicação ---
# Este bloco cria a janela e inicia o programa
if __name__ == "__main__":
    app = App()
    app.mainloop()