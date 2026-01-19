
import React, { useState } from 'react';
import { InventoryItem } from '../types';

interface WithdrawalProps {
  inventory: InventoryItem[];
  onWithdraw: (sku: string, qty: number, destination: string) => void;
}

const Withdrawal: React.FC<WithdrawalProps> = ({ inventory, onWithdraw }) => {
  const [selectedSku, setSelectedSku] = useState(inventory[0]?.sku || '');
  const [quantity, setQuantity] = useState(0);
  const [destination, setDestination] = useState('');
  const [success, setSuccess] = useState(false);

  const selectedItem = inventory.find(i => i.sku === selectedSku);
  const isLowStock = selectedItem ? (selectedItem.quantity - quantity) <= selectedItem.minQuantity : false;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSku || quantity <= 0 || !destination.trim()) return;
    onWithdraw(selectedSku, quantity, destination.toUpperCase());
    setSuccess(true);
    setQuantity(0);
    setDestination('');
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      <div className="flex flex-col">
        <nav className="flex items-center gap-3 text-xs font-black uppercase tracking-widest mb-3">
          <span className="text-primary bg-primary/10 px-3 py-1 rounded-lg">Módulo Operacional</span>
          <span className="material-symbols-outlined text-sm text-slate-300">chevron_right</span>
          <span className="text-slate-900 dark:text-white">Movimentação</span>
        </nav>
        <h2 className="text-slate-900 dark:text-white text-4xl font-black leading-tight tracking-tight">Movimentação</h2>
        <p className="text-slate-500 text-base font-medium">Registro oficial de retirada de componentes técnicos. Informe o destino manualmente.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 flex flex-col gap-6">
          <div className="bg-white dark:bg-[#1a222c] rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-xl p-10">
            
            {success && (
              <div className="mb-8 p-6 bg-emerald-500/10 border-2 border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-6 duration-500">
                <div className="p-2 bg-emerald-500 rounded-xl text-white shadow-lg shadow-emerald-500/30">
                  <span className="material-symbols-outlined text-2xl material-symbols-fill">verified</span>
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-widest">Sucesso Operacional</p>
                  <p className="text-xs font-bold opacity-80 mt-0.5">A saída foi processada e o destino registrado com sucesso.</p>
                </div>
              </div>
            )}

            {isLowStock && (
              <div className="mb-8 p-6 rounded-2xl border-2 border-amber-500/30 bg-amber-500/5 flex gap-5 items-center animate-pulse duration-[3s]">
                <div className="p-3 bg-amber-500 rounded-xl text-white shadow-lg shadow-amber-500/40">
                  <span className="material-symbols-outlined text-3xl material-symbols-fill">warning</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-amber-700 dark:text-amber-400 text-lg font-black leading-none uppercase tracking-tight">Atenção: Nível de Reposição</p>
                  <p className="text-amber-800/70 dark:text-amber-300/60 text-xs font-bold mt-1">
                    Esta ação deixará "{selectedItem?.name}" abaixo do limite crítico estabelecido.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Especificação do Material</label>
                  <div className="relative group">
                    <select 
                      value={selectedSku}
                      onChange={e => setSelectedSku(e.target.value)}
                      className="w-full h-16 pl-6 pr-12 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 dark:text-white appearance-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-black text-lg outline-none cursor-pointer"
                    >
                      {inventory.map(item => (
                        <option key={item.id} value={item.sku} className="font-bold py-2">
                          {item.name} [{item.sku}]
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-4 p-1 bg-white dark:bg-slate-800 rounded-lg shadow-sm pointer-events-none text-primary">
                       <span className="material-symbols-outlined text-2xl">expand_more</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Volume de Saída</label>
                  <div className="relative flex items-center group">
                    <input 
                      type="number"
                      required
                      min="1"
                      max={selectedItem?.quantity}
                      value={quantity}
                      onChange={e => setQuantity(parseInt(e.target.value) || 0)}
                      className="w-full h-16 px-6 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 dark:text-white focus:ring-4 focus:ring-primary/10 focus:border-primary text-2xl font-black outline-none transition-all" 
                      placeholder="0"
                    />
                    <div className="absolute right-6 px-3 py-1.5 bg-primary/10 dark:bg-primary/20 rounded-xl text-[10px] font-black text-primary uppercase border border-primary/20">
                      Máximo: {selectedItem?.quantity} {selectedItem?.unit}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Local de Destino / Departamento</label>
                <div className="relative flex items-center group">
                  <div className="absolute left-6 text-primary">
                    <span className="material-symbols-outlined text-2xl material-symbols-fill">location_on</span>
                  </div>
                  <input 
                    type="text"
                    required
                    value={destination}
                    onChange={e => setDestination(e.target.value)}
                    className="w-full h-16 pl-16 pr-6 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 dark:text-white focus:ring-4 focus:ring-primary/10 focus:border-primary text-xl font-bold outline-none transition-all placeholder:font-medium uppercase" 
                    placeholder="DIGITE O DEPARTAMENTO OU PROJETO DESTINO"
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-bold ml-1 italic">* O destino agora deve ser informado manualmente para cada retirada.</p>
              </div>

              <button 
                type="submit" 
                disabled={quantity <= 0 || !destination.trim() || (selectedItem ? quantity > selectedItem.quantity : true)}
                className="w-full h-20 bg-primary hover:bg-primary/90 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-3xl font-black text-2xl shadow-2xl shadow-primary/30 transition-all flex items-center justify-center gap-4 mt-6 active:scale-[0.98] group"
              >
                <span className="material-symbols-outlined text-3xl material-symbols-fill group-hover:translate-x-1 transition-transform">send_to_mobile</span>
                Validar Saída de Material
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Withdrawal;
