using AgroGestorWPF.Models;
using AgroGestorWPF.Services;
using Microsoft.Win32;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Diagnostics;

namespace AgroGestorWPF
{
    public partial class MainWindow : Window
    {
        private readonly ProcessadorDeDados _processador;
        private string _caminhoArquivoSelecionado;

        public MainWindow()
        {
            InitializeComponent();
            _processador = new ProcessadorDeDados();
            WpfPlot1.Plot.Title("Distribuição de Despesas por Categoria");
        }

        private void SelectFileButton_Click(object sender, RoutedEventArgs e)
        {
            OpenFileDialog openFileDialog = new OpenFileDialog
            {
                Filter = "Arquivos CSV (*.csv)|*.csv|Todos os arquivos (*.*)|*.*",
                Title = "Selecione o arquivo de dados"
            };

            if (openFileDialog.ShowDialog() == true)
            {
                _caminhoArquivoSelecionado = openFileDialog.FileName;
                FileNameLabel.Text = Path.GetFileName(_caminhoArquivoSelecionado);
                FileNameLabel.Foreground = System.Windows.Media.Brushes.White;
            }
        }

        private async void ProcessButton_Click(object sender, RoutedEventArgs e)
        {
            if (string.IsNullOrEmpty(_caminhoArquivoSelecionado))
            {
                StatusLabel.Text = "Erro: Por favor, selecione um arquivo CSV primeiro.";
                return;
            }

            // Prepara a UI para o processamento
            ProcessButton.IsEnabled = false;
            StatusLabel.Text = "Processando...";
            ResultTextBox.Text = "";
            MainProgressBar.Value = 0;

            var dataInicio = StartDatePicker.SelectedDate.HasValue ? DateOnly.FromDateTime(StartDatePicker.SelectedDate.Value) : (DateOnly?)null;
            var dataFim = EndDatePicker.SelectedDate.HasValue ? DateOnly.FromDateTime(EndDatePicker.SelectedDate.Value) : (DateOnly?)null;

            // Define o callback para o progresso
            Action<double> progressCallback = p =>
            {
                // Garante que a atualização da UI ocorra na thread principal
                Dispatcher.Invoke(() => MainProgressBar.Value = p * 100);
            };

            var stopwatch = new Stopwatch();
            stopwatch.Start();

            // Executa o trabalho pesado em uma thread separada para não travar a UI
            Safra safraResultante = await Task.Run(() =>
                _processador.CarregarEAnalisar(_caminhoArquivoSelecionado, dataInicio, dataFim, progressCallback));

            stopwatch.Stop();
            long tempoTotalMs = stopwatch.ElapsedMilliseconds;

            // Atualiza a UI com os resultados
            AtualizarResultados(safraResultante, tempoTotalMs);
            ProcessButton.IsEnabled = true;
            StatusLabel.Text = "Processamento concluído com sucesso!";
        }

        private void AtualizarResultados(Safra safra, long tempoTotalMs)
        {
            if (safra == null || safra.Culturas.Count == 0)
            {
                ResultTextBox.Text = "Nenhum dado encontrado para o período selecionado.";
                WpfPlot1.Plot.Clear();
                WpfPlot1.Plot.Title("Nenhum dado para exibir");
                WpfPlot1.Refresh();
                return;
            }

            var sb = new StringBuilder();
            sb.AppendLine($"Resultados para a Safra: {safra.Identificador}");
            sb.AppendLine(new string('=', 50));
            foreach (var cultura in safra.Culturas.Values.OrderBy(c => c.Nome))
            {
                sb.AppendLine($"Cultura: {cultura.Nome}");
                sb.AppendLine($"  - Balanço Final: {cultura.BalancoFinal:C}");
                sb.AppendLine($"  - Projeção de Custo (30 dias): {cultura.ProjecaoCusto30Dias:C}");
                sb.AppendLine(new string('-', 50));
            }

            sb.AppendLine();
            sb.AppendLine($"--- TEMPO DE PROCESSAMENTO: {tempoTotalMs} ms ---");

            ResultTextBox.Text = sb.ToString();

            var despesasAgregadas = safra.Culturas.Values
                .SelectMany(c => c.DespesasPorCategoria)
                .GroupBy(kvp => kvp.Key)
                .ToDictionary(g => g.Key, g => g.Sum(kvp => kvp.Value));

            WpfPlot1.Plot.Clear();

            if (despesasAgregadas.Any())
            {
                var pie = WpfPlot1.Plot.Add.Pie(despesasAgregadas.Values.ToArray());
                pie.SliceLabelDistance = 0.6;

                var labels = despesasAgregadas.Keys.ToArray();
                double totalDespesas = despesasAgregadas.Values.Sum();

                for (int i = 0; i < pie.Slices.Count; i++)
                {
                    pie.Slices[i].Label = labels[i];
                    pie.Slices[i].LegendText = $"{labels[i]} ({pie.Slices[i].Value / totalDespesas:P1})";
                }
               
                WpfPlot1.Plot.ShowLegend(ScottPlot.Alignment.LowerRight);
                WpfPlot1.Plot.Title("Distribuição de Despesas (Todas as Culturas)");
       
                WpfPlot1.Plot.Axes.SetLimits(-100, 150, -5, 5);
                WpfPlot1.Plot.Axes.AutoScale();
                WpfPlot1.Plot.Axes.Frameless(); 
                WpfPlot1.Plot.HideGrid();
                WpfPlot1.Refresh();
            }
            else
            {
                WpfPlot1.Plot.Title("Nenhuma despesa no período");
            }

            WpfPlot1.Refresh();
        }
    }
}