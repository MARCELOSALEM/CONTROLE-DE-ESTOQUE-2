
import React, { useState } from 'react';
import { InventoryItem, Movement } from '../types';
import { generateFullReportPDF } from '../services/pdfExport';

interface InventoryProps {
  inventory: InventoryItem[];
  movements: Movement[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  onEntry: (item: Partial<InventoryItem>) => void;
  onDelete: (id: string) => void;
}

const Inventory: React.FC<InventoryProps> = ({ inventory, movements, onEntry, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<InventoryItem | null>(null);
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    name: '',
    sku: '',
    category: 'SALVATAGEM',
    quantity: 0,
    minQuantity: 10,
    unit: 'unidades',
    application: '',
    entryDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEntry(formData);
    setShowModal(false);
    setFormData({ 
      name: '', 
      sku: '', 
      category: 'SALVATAGEM', 
      quantity: 0, 
      minQuantity: 10, 
      unit: 'unidades',
      application: '',
      entryDate: new Date().toISOString().split('T')[0]
    });
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      onDelete(itemToDelete.id);
      setItemToDelete(null);
    }
  };

  const handleExportPDF = () => {
    generateFullReportPDF(inventory, movements);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap justify-between items-end gap-4">
        <div>
          <h2 className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Gestão de Inventário</h2>
          <p className="text-slate-500 text-base font-medium">Acompanhamento granular e controle de níveis de material.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 text-sm font-black text-slate-600 dark:text-slate-300 hover:border-primary/20 transition-all active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined text-xl text-primary material-symbols-fill">picture_as_pdf</span>
            Exportar Relatório Geral
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-white text-sm font-black shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-xl material-symbols-fill">add_circle</span>
            Registrar Material
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a222c] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-100/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Material Técnico</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Status do Estoque</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Crítico</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">Classificação</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {inventory.map((item) => {
                const percentage = Math.min(100, (item.quantity / (item.minQuantity * 2)) * 100);
                const isLow = item.quantity <= item.minQuantity;
                const isCritical = item.quantity <= (item.minQuantity * 0.2);

                const getCategoryStyles = (cat: string) => {
                  switch(cat) {
                    case 'SALVATAGEM': return 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-900/50';
                    case 'ACESSÓRIOS': return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/50';
                    case 'IDENTIFICAÇÃO': return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/50';
                    case 'ACABAMENTO': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50';
                    default: return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700';
                  }
                };

                return (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-900 dark:text-white leading-tight tracking-tight">{item.name}</span>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg text-slate-500 font-black tracking-widest border border-slate-200 dark:border-slate-700">SKU: {item.sku}</span>
                          <span className="text-[10px] text-slate-400 font-bold italic truncate max-w-[200px]" title={item.application}>
                            {item.application || 'Aplicação não informada'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-2 min-w-[220px]">
                        <div className="flex justify-between items-center px-1">
                          <span className="text-xs font-black text-slate-900 dark:text-white">
                            {item.quantity} <span className="text-[10px] text-slate-400 uppercase">{item.unit}</span>
                          </span>
                          <span className="text-[10px] font-black text-slate-400">{Math.round(percentage)}%</span>
                        </div>
                        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800/80 overflow-hidden shadow-inner p-0.5">
                          <div 
                            className={`h-full rounded-full transition-all duration-700 shadow-lg ${isCritical ? 'bg-rose-500 shadow-rose-500/50' : isLow ? 'bg-amber-500 shadow-amber-500/50' : 'bg-emerald-500 shadow-emerald-500/50'}`} 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="inline-flex flex-col items-center">
                         <span className="text-xs font-black text-slate-700 dark:text-slate-300">{item.minQuantity}</span>
                         <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Mínimo</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black tracking-widest border uppercase shadow-sm ${getCategoryStyles(item.category)}`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-3">
                        <button className="p-2.5 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all shadow-sm active:scale-95" title="Editar Material">
                          <span className="material-symbols-outlined text-lg material-symbols-fill">edit</span>
                        </button>
                        <button 
                          onClick={() => setItemToDelete(item)}
                          className="p-2.5 bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all shadow-sm active:scale-95" 
                          title="Remover Material"
                        >
                          <span className="material-symbols-outlined text-lg material-symbols-fill">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      {itemToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#1a222c] w-full max-w-md rounded-[32px] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 flex flex-col items-center text-center">
              <div className="size-20 bg-rose-500/10 text-rose-500 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-rose-500/10">
                <span className="material-symbols-outlined text-5xl material-symbols-fill">warning</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">Confirmar Exclusão?</h3>
              <p className="mt-3 text-slate-500 font-medium">
                Você está prestes a remover <span className="text-slate-900 dark:text-white font-black">"{itemToDelete.name}"</span> do inventário. Esta ação não pode ser desfeita.
              </p>
              
              <div className="grid grid-cols-2 gap-4 w-full mt-8">
                <button 
                  onClick={() => setItemToDelete(null)}
                  className="py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95"
                >
                  Cancelar
                </button>
                <button 
                  onClick={confirmDelete}
                  className="py-4 bg-rose-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-rose-500/20 hover:bg-rose-600 transition-all active:scale-95"
                >
                  Sim, Excluir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Entry Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#1a222c] w-full max-w-lg rounded-[32px] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-500">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary rounded-2xl text-white shadow-lg shadow-primary/30">
                   <span className="material-symbols-outlined text-2xl material-symbols-fill">add_box</span>
                </div>
                <div>
                  <h3 className="text-xl font-black leading-none">Novo Registro</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Dados Técnicos do Armazém</p>
                </div>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-500 rounded-xl transition-all">
                <span className="material-symbols-outlined text-3xl">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Data Registro</label>
                  <input 
                    type="date"
                    required
                    value={formData.entryDate}
                    onChange={e => setFormData({...formData, entryDate: e.target.value})}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identificador (SKU)</label>
                  <input 
                    required
                    value={formData.sku}
                    onChange={e => setFormData({...formData, sku: e.target.value})}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none uppercase placeholder:font-medium" 
                    placeholder="Ex: SLV-001"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Denominação do Material</label>
                <input 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none placeholder:font-medium" 
                  placeholder="Ex: Kit de Salvatagem Marítima"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Qtde Inicial</label>
                  <input 
                    type="number"
                    required
                    min="0"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none" 
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Alerta Mínimo</label>
                  <input 
                    type="number"
                    required
                    min="1"
                    value={formData.minQuantity}
                    onChange={e => setFormData({...formData, minQuantity: parseInt(e.target.value) || 0})}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none" 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Aplicação / Destinação</label>
                <textarea 
                  required
                  rows={2}
                  value={formData.application}
                  onChange={e => setFormData({...formData, application: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none resize-none placeholder:font-medium" 
                  placeholder="Informe onde este material será aplicado..."
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Classificação do Grupo</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-black focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all outline-none appearance-none cursor-pointer"
                >
                  <option value="SALVATAGEM">🚨 SALVATAGEM</option>
                  <option value="ACESSÓRIOS">⚙️ ACESSÓRIOS</option>
                  <option value="IDENTIFICAÇÃO">🏷️ IDENTIFICAÇÃO</option>
                  <option value="ACABAMENTO">✨ ACABAMENTO</option>
                </select>
              </div>

              <button type="submit" className="w-full mt-2 py-4.5 bg-primary text-white rounded-[20px] font-black text-lg shadow-2xl shadow-primary/40 hover:bg-primary/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 active:scale-95 group">
                <span className="material-symbols-outlined text-2xl material-symbols-fill group-hover:rotate-12 transition-transform">check_circle</span>
                Confirmar Registro Técnico
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
