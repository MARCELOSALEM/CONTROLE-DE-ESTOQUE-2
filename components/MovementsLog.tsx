
import React, { useState } from 'react';
import { Movement } from '../types';

interface MovementsLogProps {
  movements: Movement[];
}

const MovementsLog: React.FC<MovementsLogProps> = ({ movements }) => {
  const [filter, setFilter] = useState<'TODAS' | 'ENTRADA' | 'SAÍDA'>('TODAS');

  const filteredMovements = movements.filter(m => filter === 'TODAS' || m.type === filter);

  const totalEntradas = movements.filter(m => m.type === 'ENTRADA').reduce((acc, curr) => acc + curr.quantity, 0);
  const totalSaidas = movements.filter(m => m.type === 'SAÍDA').reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight">Histórico de Fluxo</h2>
          <p className="text-slate-500 text-base font-medium">Registro completo de auditoria para todas as operações do armazém.</p>
        </div>

        <div className="flex bg-white dark:bg-[#1a222c] p-1.5 rounded-2xl border-2 border-slate-100 dark:border-slate-800 shadow-sm">
          {(['TODAS', 'ENTRADA', 'SAÍDA'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                filter === type 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-500/10 border-2 border-emerald-500/20 p-6 rounded-3xl flex items-center gap-5">
          <div className="size-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
            <span className="material-symbols-outlined text-3xl material-symbols-fill">add_circle</span>
          </div>
          <div>
            <p className="text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest">Total de Entradas</p>
            <p className="text-slate-900 dark:text-white text-3xl font-black">{totalEntradas.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-rose-500/10 border-2 border-rose-500/20 p-6 rounded-3xl flex items-center gap-5">
          <div className="size-14 bg-rose-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-rose-500/30">
            <span className="material-symbols-outlined text-3xl material-symbols-fill">remove_circle</span>
          </div>
          <div>
            <p className="text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase tracking-widest">Total de Saídas</p>
            <p className="text-slate-900 dark:text-white text-3xl font-black">{totalSaidas.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a222c] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Data e Hora</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Operação</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Material / SKU</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Volume</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Origem / Destino</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Responsável</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {filteredMovements.length > 0 ? filteredMovements.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all group">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className="text-xs font-bold text-slate-500 group-hover:text-primary transition-colors">{m.date}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 w-fit border-2 ${
                      m.type === 'ENTRADA' 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
                    }`}>
                      <span className="material-symbols-outlined text-sm material-symbols-fill">
                        {m.type === 'ENTRADA' ? 'south_west' : 'north_east'}
                      </span>
                      {m.type}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-900 dark:text-white leading-none">{m.itemName}</span>
                      <span className="text-[10px] text-slate-400 font-bold mt-1 tracking-wider">SKU: {m.sku}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-lg font-black ${m.type === 'ENTRADA' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {m.type === 'ENTRADA' ? '+' : '-'}{m.quantity}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    {m.type === 'SAÍDA' ? (
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg">
                          <span className="material-symbols-outlined text-sm material-symbols-fill">location_on</span>
                        </div>
                        <span className="text-xs font-black uppercase tracking-tighter text-blue-600 dark:text-blue-400">
                          {m.destination}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-lg">
                          <span className="material-symbols-outlined text-sm material-symbols-fill">warehouse</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400 uppercase italic">Recepção Geral</span>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                        <span className="material-symbols-outlined text-xs text-slate-500 material-symbols-fill">person</span>
                      </div>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{m.user}</span>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-4 text-slate-300">
                      <span className="material-symbols-outlined text-6xl opacity-20">find_in_page</span>
                      <p className="text-sm font-black uppercase tracking-widest opacity-40">Nenhuma movimentação encontrada</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MovementsLog;
