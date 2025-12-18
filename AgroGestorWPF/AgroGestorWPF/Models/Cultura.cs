using MathNet.Numerics;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AgroGestorWPF.Models
{
    public class Cultura
    {
        public string Nome { get; set; }
        public double AreaHectares { get; set; }
        public List<LancamentoFinanceiro> Lancamentos { get; set; } = new List<LancamentoFinanceiro>();

        // Propriedades para os resultados calculados
        public double TotalReceitas { get; private set; }
        public double TotalDespesas { get; private set; }
        public double BalancoFinal { get; private set; }
        public double BalancoPorHectare { get; private set; }
        public Dictionary<string, double> DespesasPorCategoria { get; private set; } = new Dictionary<string, double>();
        public double ProjecaoCusto30Dias { get; private set; }

        public Cultura(string nome, double areaHectares)
        {
            Nome = nome;
            AreaHectares = areaHectares;
        }

        public void CalcularBalancoEProjecao()
        {
            TotalReceitas = Lancamentos
                .Where(l => string.Equals(l.Tipo, "receita", StringComparison.OrdinalIgnoreCase))
                .Sum(l => l.Valor);
            TotalDespesas = Lancamentos
                .Where(l => string.Equals(l.Tipo, "despesa", StringComparison.OrdinalIgnoreCase))
                .Sum(l => l.Valor);

            BalancoFinal = TotalReceitas - TotalDespesas;
            BalancoPorHectare = AreaHectares > 0 ? BalancoFinal / AreaHectares : 0;

            DespesasPorCategoria = Lancamentos
                .Where(l => string.Equals(l.Tipo, "despesa", StringComparison.OrdinalIgnoreCase))
                .GroupBy(l => l.Categoria)
                .ToDictionary(g => g.Key, g => g.Sum(l => l.Valor));

            ProjecaoCusto30Dias = CalcularProjecaoCustos();
        }

        private double CalcularProjecaoCustos()
        {
            var despesas = Lancamentos.Where(l => l.Tipo == "despesa").OrderBy(l => l.Data).ToList();

            // --- CORREÇÃO ADICIONADA AQUI ---
            // Se tivermos menos de 2 despesas (0 ou 1), é impossível fazer
            // uma regressão linear. Então, retornamos 0 e paramos a execução.
            if (despesas.Count < 2)
            {
                return 0.0;
            }
            // --- FIM DA CORREÇÃO ---

            var primeiraData = despesas.First().Data;
            var dias = despesas.Select(d => (double)(d.Data.DayNumber - primeiraData.DayNumber)).ToArray();
            var valores = despesas.Select(d => d.Valor).ToArray();

            // Fit.Line calcula a regressão linear (y = a + bx)
            // intercept = a, slope = b
            var (intercept, slope) = Fit.Line(dias, valores);

            var ultimoDia = dias.Last();
            double projecaoTotal = 0;
            for (int i = 1; i <= 30; i++)
            {
                var diaFuturo = ultimoDia + i;
                var valorProjetado = intercept + (slope * diaFuturo);
                projecaoTotal += valorProjetado;
            }

            // Garante que não retornaremos uma projeção de custo negativa.
            return projecaoTotal > 0 ? projecaoTotal : 0;
        }
    }
}
