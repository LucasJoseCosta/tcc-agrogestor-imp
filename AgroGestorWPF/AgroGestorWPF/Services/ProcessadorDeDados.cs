using AgroGestorWPF.Models;
using CsvHelper;
using CsvHelper.Configuration;
using System;
using System.Globalization;
using System.IO;

namespace AgroGestorWPF.Services
{
    public class ProcessadorDeDados
    {
        public Safra Safra { get; private set; }

        public Safra CarregarEAnalisar(string caminhoArquivo, DateOnly? dataInicio, DateOnly? dataFim, Action<double> progressCallback)
        {
            Safra = new Safra("Safra Analisada");

            var records = new System.Collections.Generic.List<dynamic>();
            var config = new CsvConfiguration(CultureInfo.InvariantCulture) { Delimiter = ";" };

            using (var reader = new StreamReader(caminhoArquivo))
            using (var csv = new CsvReader(reader, config))
            {
                records = new System.Collections.Generic.List<dynamic>(csv.GetRecords<dynamic>());
            }

            for (int i = 0; i < records.Count; i++)
            {
                var record = records[i];
                var lancData = DateOnly.Parse(record.lancamento_data);

                if ((dataInicio.HasValue && lancData < dataInicio.Value) ||
                    (dataFim.HasValue && lancData > dataFim.Value))
                {
                    continue;
                }

                if (i % 100 == 0)
                {
                    progressCallback?.Invoke((double)i / records.Count);
                }

                var cultura = Safra.ObterOuCriarCultura(record.cultura_nome, double.Parse(record.cultura_area_hectares));
                cultura.Lancamentos.Add(new LancamentoFinanceiro
                {
                    Id = int.Parse(record.lancamento_id),
                    Data = lancData,
                    Tipo = record.lancamento_tipo,
                    Categoria = record.lancamento_categoria,
                    Descricao = record.lancamento_descricao,
                    Valor = double.Parse(record.lancamento_valor)
                });
            }

            Safra.CalcularResultadosSafra();
            progressCallback?.Invoke(1.0);
            return Safra;
        }
    }
}