
import React, { useState } from 'react';
import { InventoryItem } from '../types';

interface StockOperationsProps {
  inventory: InventoryItem[];
  onAction: (sku: string, qty: number, type: 'ENTRADA' | 'SAÍDA', destination?: string) => void;
}

const StockOperations: React.FC<StockOperationsProps> = ({ inventory, onAction }) => {
  const [entrySku, setEntrySku] = useState(inventory[0]?.sku || '');
  const [entryQty, setEntryQty] = useState(0);
  
  const [exitSku, setExitSku] = useState(inventory[0]?.sku || '');
  const [exitQty, setExitQty] = useState(0);
  const [exitDest, setExitDest] = useState('');
  
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);

  const showMsg = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entrySku || entryQty <= 0) return;
    onAction(entrySku, entryQty, 'ENTRADA');
    showMsg(`Entrada de ${entryQty} unidades realizada com sucesso!`, 'success');
    setEntryQty(0);
  };

  const handleExit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = inventory.find(i => i.sku === exitSku);
    if (!exitSku || exitQty <= 0 || !exitDest.trim()) return;
    if (item && exitQty > item.quantity) {
      showMsg("Estoque insuficiente para esta saída.", "error");
      return;
    }
    onAction(exitSku, exitQty, 'SAÍDA', exitDest.toUpperCase());
    showMsg(`Saída de ${exitQty} unidades para ${exitDest} concluída!`, 'success');
    setExitQty(0);
    setExitDest('');
  };

  const getPreview = (sku: string, qty: number, type: 'ENTRADA' | 'SAÍDA') => {
    const item = inventory.find(i => i.sku === sku);
    if (!item) return null;
    const result = type === 'ENTRADA' ? item.quantity + qty : item.quantity - qty;
    return { current: item.quantity, next: Math.max(0, result), unit: item.unit };
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col">
        <h2 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight">Centro de Movimentação</h2>
        <p className="text-slate-500 text-base font-medium">Gerencie entradas e saídas de estoque de forma centralizada.</p>
      </div>

      {message && (
        <div className={`p-4 rounded-2xl border-2 flex items-center gap-3 animate-bounce ${
          message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600' : 'bg-rose-500/10 border-rose-500/20 text-rose-600'
        }`}>
          <span className="material-symbols-outlined material-symbols-fill">
            {message.type === 'success' ? 'check_circle' : 'error'}
          </span>
          <p className="font-black text-sm uppercase tracking-widest">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ENTRADA DE MATERIAL */}
        <div className="bg-white dark:bg-[#1a222c] rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="bg-emerald-500 p-8 text-white flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Entrada de Material</h3>
              <p className="text-emerald-100 text-xs font-bold">Reposição e abastecimento de estoque.</p>
            </div>
            <span className="material-symbols-outlined text-5xl opacity-30 material-symbols-fill">add_business</span>
          </div>
          
          <form onSubmit={handleEntry} className="p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selecionar Material</label>
              <select 
                value={entrySku}
                onChange={e => setEntrySku(e.target.value)}
                className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-bold text-slate-700 dark:text-white focus:border-emerald-500 outline-none transition-all"
              >
                {inventory.map(i => <option key={i.id} value={i.sku}>{i.name} ({i.sku})</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantidade a Adicionar</label>
              <input 
                type="number"
                min="1"
                value={entryQty}
                onChange={e => setEntryQty(parseInt(e.target.value) || 0)}
                className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-black text-xl focus:border-emerald-500 outline-none transition-all"
                placeholder="0"
              />
            </div>

            {entryQty > 0 && (
              <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 flex justify-between items-center">
                <span className="text-xs font-black text-emerald-600 uppercase">Novo Saldo Previsto:</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through text-sm font-bold">{getPreview(entrySku, entryQty, 'ENTRADA')?.current}</span>
                  <span className="material-symbols-outlined text-emerald-500 text-sm">trending_up</span>
                  <span className="text-emerald-600 font-black text-lg">{getPreview(entrySku, entryQty, 'ENTRADA')?.next} {getPreview(entrySku, entryQty, 'ENTRADA')?.unit}</span>
                </div>
              </div>
            )}

            <button type="submit" className="w-full h-16 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-emerald-500/30 transition-all active:scale-95 flex items-center justify-center gap-3">
              <span className="material-symbols-outlined material-symbols-fill">add_circle</span>
              Confirmar Entrada
            </button>
          </form>
        </div>

        {/* SAÍDA DE MATERIAL */}
        <div className="bg-white dark:bg-[#1a222c] rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="bg-rose-500 p-8 text-white flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Saída de Material</h3>
              <p className="text-rose-100 text-xs font-bold">Distribuição para setores e projetos.</p>
            </div>
            <span className="material-symbols-outlined text-5xl opacity-30 material-symbols-fill">local_shipping</span>
          </div>
          
          <form onSubmit={handleExit} className="p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selecionar Material</label>
              <select 
                value={exitSku}
                onChange={e => setExitSku(e.target.value)}
                className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-bold text-slate-700 dark:text-white focus:border-rose-500 outline-none transition-all"
              >
                {inventory.map(i => <option key={i.id} value={i.sku}>{i.name} ({i.sku})</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quantidade</label>
                <input 
                  type="number"
                  min="1"
                  value={exitQty}
                  onChange={e => setExitQty(parseInt(e.target.value) || 0)}
                  className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-black text-xl focus:border-rose-500 outline-none transition-all"
                  placeholder="0"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Destino</label>
                <input 
                  type="text"
                  value={exitDest}
                  onChange={e => setExitDest(e.target.value)}
                  className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-bold focus:border-rose-500 outline-none transition-all uppercase"
                  placeholder="LOCAL OU DEPARTAMENTO"
                />
              </div>
            </div>

            {exitQty > 0 && (
              <div className={`p-4 rounded-2xl border flex justify-between items-center transition-all ${
                (getPreview(exitSku, exitQty, 'SAÍDA')?.next || 0) < 5 ? 'bg-rose-50 dark:bg-rose-900/10 border-rose-200' : 'bg-slate-50 dark:bg-slate-800 border-slate-100'
              }`}>
                <span className="text-xs font-black text-rose-600 uppercase">Novo Saldo Previsto:</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through text-sm font-bold">{getPreview(exitSku, exitQty, 'SAÍDA')?.current}</span>
                  <span className="material-symbols-outlined text-rose-500 text-sm">trending_down</span>
                  <span className="text-rose-600 font-black text-lg">{getPreview(exitSku, exitQty, 'SAÍDA')?.next} {getPreview(exitSku, exitQty, 'SAÍDA')?.unit}</span>
                </div>
              </div>
            )}

            <button type="submit" className="w-full h-16 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-rose-500/30 transition-all active:scale-95 flex items-center justify-center gap-3">
              <span className="material-symbols-outlined material-symbols-fill">remove_circle</span>
              Validar Saída
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StockOperations;
