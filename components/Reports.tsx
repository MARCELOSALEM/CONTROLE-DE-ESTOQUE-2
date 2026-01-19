
import React from 'react';
import { InventoryItem, Movement } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';

interface ReportsProps {
  inventory: InventoryItem[];
  movements: Movement[];
}

const Reports: React.FC<ReportsProps> = ({ inventory, movements }) => {
  const categoryData = inventory.reduce((acc: any[], item) => {
    const existing = acc.find(a => a.name === item.category);
    if (existing) {
      existing.value += item.quantity;
    } else {
      acc.push({ name: item.category, value: item.quantity });
    }
    return acc;
  }, []);

  const COLORS = ['#137fec', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#f43f5e'];

  const movementSummary = [
    { name: 'Seg', entradas: 40, saídas: 24 },
    { name: 'Ter', entradas: 30, saídas: 13 },
    { name: 'Qua', entradas: 20, saídas: 38 },
    { name: 'Qui', entradas: 27, saídas: 39 },
    { name: 'Sex', entradas: 18, saídas: 48 },
    { name: 'Sáb', entradas: 23, saídas: 38 },
    { name: 'Dom', entradas: 34, saídas: 43 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Relatórios de Movimentação</h2>
        <p className="text-slate-500 text-base font-normal">Análise detalhada de fluxo de estoque e distribuição por categoria.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-[#1a222c] p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold mb-8">Distribuição por Categoria</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a222c', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a222c] p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold mb-8">Fluxo Semanal (Entradas vs Saídas)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={movementSummary}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d3a4a" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(19, 127, 236, 0.05)' }}
                  contentStyle={{ backgroundColor: '#1a222c', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="entradas" fill="#137fec" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saídas" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-2 bg-white dark:bg-[#1a222c] p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold mb-8">Evolução de Estoque (30 dias)</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={movementSummary}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d3a4a" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a222c', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="entradas" stroke="#137fec" strokeWidth={3} dot={{ r: 4, fill: '#137fec' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
