
import React, { useState, useEffect } from 'react';
import { View, InventoryItem, Movement } from '../types';
import { analyzeInventory } from '../services/gemini';
import { generateFullReportPDF } from '../services/pdfExport';

interface DashboardProps {
  inventory: InventoryItem[];
  movements: Movement[];
  onNavigate: (v: View) => void;
}

const StatCard: React.FC<{ 
  title: string, 
  value: string | number, 
  trend: string, 
  trendType: 'up' | 'down', 
  icon: string, 
  color: string,
  bgColor: string
}> = ({ title, value, trend, trendType, icon, color, bgColor }) => (
  <div className="bg-white dark:bg-[#1a222c] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
    <div className="flex justify-between items-start mb-4">
      <p className="text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-widest">{title}</p>
      <div className={`p-3 rounded-xl ${bgColor} ${color} flex items-center justify-center shadow-md`}>
        <span className="material-symbols-outlined text-2xl material-symbols-fill">{icon}</span>
      </div>
    </div>
    <p className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">{value}</p>
    <div className={`flex items-center gap-1 text-[11px] font-black mt-2 uppercase tracking-wide ${trendType === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
      <span className="material-symbols-outlined text-sm font-black">{trendType === 'up' ? 'arrow_upward' : 'arrow_downward'}</span>
      <span>{trend}</span>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ inventory, movements, onNavigate }) => {
  const [aiInsights, setAiInsights] = useState<any[]>([]);
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      setLoadingInsights(true);
      const data = await analyzeInventory(inventory);
      setAiInsights(data.insights || []);
      setLoadingInsights(false);
    }
    fetchInsights();
  }, [inventory]);

  const lowStockCount = inventory.filter(i => i.quantity <= i.minQuantity).length;
  const criticalItems = inventory.filter(i => i.quantity <= (i.minQuantity * 0.2)).length;

  const handleExportPDF = () => {
    generateFullReportPDF(inventory, movements);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight">Painel de Controle</h2>
          <p className="text-slate-500 text-base font-medium">Monitore a saúde do seu armazém em tempo real.</p>
        </div>
        <button 
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl text-sm font-black text-slate-700 dark:text-slate-200 shadow-sm hover:border-primary/30 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-xl text-primary material-symbols-fill">picture_as_pdf</span>
          Gerar Relatório Completo (PDF)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Estoque Total" 
          value={inventory.reduce((acc, curr) => acc + curr.quantity, 0).toLocaleString()} 
          trend="+1.2% este mês" 
          trendType="up" 
          icon="inventory_2" 
          color="text-blue-500"
          bgColor="bg-blue-50 dark:bg-blue-900/20"
        />
        <StatCard 
          title="Alertas Ativos" 
          value={lowStockCount} 
          trend={`${criticalItems} em nível crítico`} 
          trendType="down" 
          icon="report_problem" 
          color="text-amber-500"
          bgColor="bg-amber-50 dark:bg-amber-900/20"
        />
        <StatCard 
          title="Fluxo do Dia" 
          value={movements.length} 
          trend="+15 movimentações" 
          trendType="up" 
          icon="sync_alt" 
          color="text-emerald-500"
          bgColor="bg-emerald-50 dark:bg-emerald-900/20"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4 flex flex-col gap-6">
          <div className="bg-white dark:bg-[#1a222c] rounded-3xl border border-slate-200 dark:border-slate-800 p-8 flex flex-col h-full shadow-lg">
            <div className="flex items-center gap-3 mb-8 bg-primary/5 p-4 rounded-2xl border border-primary/10">
              <span className="material-symbols-outlined text-primary text-3xl material-symbols-fill">auto_awesome</span>
              <div>
                <h3 className="text-lg font-black leading-none">Análise Gemini AI</h3>
                <p className="text-[10px] text-primary uppercase font-black tracking-widest mt-1">Inteligência Logística</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-5 overflow-y-auto max-h-[450px] pr-2 custom-scrollbar">
              {loadingInsights ? (
                <div className="flex flex-col gap-4 py-16 items-center justify-center text-slate-400">
                  <div className="w-12 h-12 border-[5px] border-primary/20 border-t-primary rounded-full animate-spin shadow-inner"></div>
                  <p className="text-sm font-black uppercase tracking-widest">Processando Dados...</p>
                </div>
              ) : aiInsights.length > 0 ? (
                aiInsights.map((insight, idx) => (
                  <div key={idx} className={`p-5 rounded-2xl border-2 transition-all hover:scale-[1.02] ${
                    insight.severity === 'critical' ? 'bg-rose-50 dark:bg-rose-900/10 border-rose-100 dark:border-rose-900/30' : 
                    insight.severity === 'warning' ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900/30' : 
                    'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`material-symbols-outlined text-xl material-symbols-fill ${
                        insight.severity === 'critical' ? 'text-rose-500' : 
                        insight.severity === 'warning' ? 'text-amber-500' : 
                        'text-blue-500'
                      }`}>
                        {insight.severity === 'critical' ? 'dangerous' : insight.severity === 'warning' ? 'warning' : 'info'}
                      </span>
                      <p className="font-black text-sm uppercase tracking-tight">{insight.title}</p>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{insight.description}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/20 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                   <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">sentiment_neutral</span>
                   <p className="text-slate-400 text-xs font-black uppercase italic">Sem insights disponíveis</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="xl:col-span-8 flex flex-col gap-6">
          <div className="bg-white dark:bg-[#1a222c] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg flex flex-col h-full">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/20">
              <h3 className="text-lg font-black flex items-center gap-3">
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                  <span className="material-symbols-outlined text-2xl material-symbols-fill">history</span>
                </div>
                Últimas Atividades
              </h3>
              <button onClick={() => onNavigate(View.REPORTS)} className="px-4 py-2 bg-primary/10 text-primary text-xs font-black rounded-xl hover:bg-primary transition-all hover:text-white uppercase tracking-widest">
                Histórico Completo
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-100/50 dark:bg-slate-800/50 text-[10px] font-black uppercase tracking-widest text-slate-500">
                  <tr>
                    <th className="px-8 py-5">Registro</th>
                    <th className="px-8 py-5">Material</th>
                    <th className="px-8 py-5">Tipo</th>
                    <th className="px-8 py-5">Quantidade</th>
                    <th className="px-8 py-5">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {movements.slice(0, 6).map((m, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                      <td className="px-8 py-5 whitespace-nowrap text-xs font-bold text-slate-500">{m.date}</td>
                      <td className="px-8 py-5">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-slate-900 dark:text-white">{m.itemName}</span>
                          <span className="text-[10px] text-slate-500 font-bold mt-0.5">#{m.sku}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit ${
                          m.type === 'ENTRADA' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400'
                        }`}>
                          <span className="material-symbols-outlined text-xs">{m.type === 'ENTRADA' ? 'add_circle' : 'remove_circle'}</span>
                          {m.type}
                        </span>
                      </td>
                      <td className={`px-8 py-5 text-sm font-black ${m.type === 'ENTRADA' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {m.type === 'ENTRADA' ? '+' : '-'}{m.quantity}
                      </td>
                      <td className="px-8 py-5">
                        <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase text-slate-500 tracking-wider">
                          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                          {m.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
