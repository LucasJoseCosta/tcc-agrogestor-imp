using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AgroGestorWPF.Models
{
    public class Safra
    {
        public string Identificador { get; set; }
        public Dictionary<string, Cultura> Culturas { get; set; } = new Dictionary<string, Cultura>();

        public Safra(string identificador)
        {
            Identificador = identificador;
        }

        public Cultura ObterOuCriarCultura(string nome, double areaHectares)
        {
            if (!Culturas.ContainsKey(nome))
            {
                Culturas[nome] = new Cultura(nome, areaHectares);
            }
            return Culturas[nome];
        }

        public void CalcularResultadosSafra()
        {
            foreach (var cultura in Culturas.Values)
            {
                cultura.CalcularBalancoEProjecao();
            }
        }
    }
}
