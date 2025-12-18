using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AgroGestorWPF.Models
{
    public class LancamentoFinanceiro
    {
        public int Id { get; set; }
        public DateOnly Data { get; set; }
        public string Tipo { get; set; }
        public string Categoria { get; set; }
        public string Descricao { get; set; }
        public double Valor { get; set; }
    }
}
