// src/components/GraficoDespesas.tsx
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Safra } from '../../electron/processador'; // Importa a 'Safra'

// --- MUDANÇA 1: A prop agora é a SAFRA inteira ---
interface GraficoProps {
  safra: Safra;
}

const GraficoDespesas = ({ safra }: GraficoProps) => {
  // 1. Processar os dados da SAFRA para o gráfico
  const despesasMap = new Map<string, number>();

  // --- MUDANÇA 2: Loop em CADA CULTURA da safra ---
  for (const cultura of Object.values(safra.culturas)) {
    cultura.lancamentos
      .filter(lanc => lanc.valor < 0) // Pega apenas despesas
      .forEach(despesa => {
        const valorPositivo = Math.abs(despesa.valor);
        const total = despesasMap.get(despesa.categoria) || 0;
        despesasMap.set(despesa.categoria, total + valorPositivo);
      });
  }

  // 2. Formatar os dados (isto não muda)
  const dataParaGrafico = Array.from(despesasMap.entries()).map(([nome, valor]) => ({
    name: nome,
    value: parseFloat(valor.toFixed(2)),
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];

  if (dataParaGrafico.length === 0) {
    return <p style={{ margin: '10px 0', fontStyle: 'italic' }}>(Sem dados de despesa para o gráfico)</p>;
  }

  // 3. Renderizar o gráfico (o JSX não muda, só a prop do label)
  return (
    <div style={{ width: '100%', height: 300, marginTop: '15px' }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={dataParaGrafico}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            labelLine={false}
            label={{ 
              fill: 'var(--cor-texto-principal)', 
              fontSize: '12px' 
            }}
          >
            {dataParaGrafico.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          
          <Tooltip 
            formatter={(value: number) => `R$ ${value.toFixed(2)}`}
            contentStyle={{ 
              backgroundColor: 'var(--cor-fundo-secundario)', 
              borderColor: 'var(--cor-borda)',
              color: 'var(--cor-texto-principal)' 
            }} 
            itemStyle={{ color: 'var(--cor-texto-principal)' }}
          />
          <Legend wrapperStyle={{ color: 'var(--cor-texto-principal)' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraficoDespesas;