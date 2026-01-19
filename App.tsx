
import React, { useState, useEffect, useCallback } from 'react';
import { View, InventoryItem, Movement } from './types';
import { INITIAL_INVENTORY, INITIAL_MOVEMENTS, AVATAR_URL } from './constants';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import StockOperations from './components/StockOperations';
import Reports from './components/Reports';
import MovementsLog from './components/MovementsLog';

const SidebarItem: React.FC<{ 
  view: View, 
  activeView: View, 
  onClick: (v: View) => void, 
  icon: string, 
  label: string,
  iconColor: string
}> = ({ view, activeView, onClick, icon, label, iconColor }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={`flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all ${
        isActive 
          ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
      }`}
    >
      <span className={`material-symbols-outlined text-2xl transition-colors ${isActive ? 'text-white material-symbols-fill' : iconColor} material-symbols-fill`}>
        {icon}
      </span>
      <p className={`text-sm tracking-wide ${isActive ? 'font-bold' : 'font-semibold'}`}>{label}</p>
    </button>
  );
};

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [movements, setMovements] = useState<Movement[]>(INITIAL_MOVEMENTS);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleDelete = (id: string) => {
    setInventory(prev => prev.filter(item => item.id !== id));
  };

  const handleStockAction = (sku: string, qty: number, type: 'ENTRADA' | 'SAÍDA', destination?: string) => {
    setInventory(prev => prev.map(item => {
      if (item.sku === sku) {
        const newQty = type === 'ENTRADA' ? item.quantity + qty : Math.max(0, item.quantity - qty);
        return { ...item, quantity: newQty, lastUpdated: new Date().toISOString().split('T')[0] };
      }
      return item;
    }));

    const item = inventory.find(i => i.sku === sku);
    if (item) {
      const newMovement: Movement = {
        id: `#TX-${Math.floor(Math.random() * 10000)}`,
        date: new Date().toLocaleString('pt-BR'),
        type: type,
        itemName: item.name,
        sku: item.sku,
        quantity: qty,
        destination: destination,
        user: 'Alex Rivera',
        status: 'Concluído'
      };
      setMovements(prev => [newMovement, ...prev]);
    }
  };

  const handleEntry = (newItem: Partial<InventoryItem>) => {
    setInventory(prev => {
      const existing = prev.find(i => i.sku === newItem.sku);
      if (existing) {
        return prev.map(i => 
          i.sku === newItem.sku ? { 
            ...i, 
            quantity: i.quantity + (newItem.quantity || 0),
            lastUpdated: new Date().toISOString().split('T')[0]
          } : i
        );
      }
      return [...prev, {
        id: Math.random().toString(),
        sku: newItem.sku || 'SKU-000',
        name: newItem.name || 'Novo Item',
        category: newItem.category || 'Geral',
        quantity: newItem.quantity || 0,
        minQuantity: newItem.minQuantity || 10,
        unit: newItem.unit || 'unidades',
        application: newItem.application || '',
        lastUpdated: new Date().toISOString().split('T')[0]
      }];
    });

    const newMovement: Movement = {
      id: `#TX-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toLocaleString('pt-BR'),
      type: 'ENTRADA',
      itemName: newItem.name || 'Novo Item',
      sku: newItem.sku || 'SKU-000',
      quantity: newItem.quantity || 0,
      user: 'Alex Rivera',
      status: 'Concluído'
    };
    setMovements(prev => [newMovement, ...prev]);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden dark:bg-background-dark">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a222c] px-4 md:px-8 py-3 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-600/30">
              <span className="material-symbols-outlined text-2xl material-symbols-fill">anchor</span>
            </div>
            <h2 className="text-orange-600 text-2xl font-black leading-tight tracking-tight italic">{`{ SEASAFETY }`}</h2>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => setActiveView(View.DASHBOARD)} className={`text-sm font-bold transition-colors py-1 ${activeView === View.DASHBOARD ? 'text-primary border-b-2 border-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>Painel</button>
            <button onClick={() => setActiveView(View.INVENTORY)} className={`text-sm font-bold transition-colors py-1 ${activeView === View.INVENTORY ? 'text-primary border-b-2 border-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>Inventário</button>
            <button onClick={() => setActiveView(View.REPORTS)} className={`text-sm font-bold transition-colors py-1 ${activeView === View.REPORTS ? 'text-primary border-b-2 border-primary' : 'text-slate-500 dark:text-slate-400 hover:text-primary'}`}>Relatórios</button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-amber-500 dark:text-amber-400 shadow-sm transition-all hover:scale-110">
            <span className="material-symbols-outlined material-symbols-fill">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
          </button>
          <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 p-1 pr-4 rounded-full border border-slate-200 dark:border-slate-700">
            <div className="size-10 rounded-full bg-cover bg-center border-2 border-white dark:border-slate-600 shadow-sm" style={{ backgroundImage: `url("${AVATAR_URL}")` }}></div>
            <p className="hidden lg:block text-sm font-bold text-slate-900 dark:text-white">Alex Rivera</p>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a222c] p-6 hidden lg:flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <SidebarItem view={View.DASHBOARD} activeView={activeView} onClick={setActiveView} icon="grid_view" label="Painel de Controle" iconColor="text-blue-500" />
            <SidebarItem view={View.INVENTORY} activeView={activeView} onClick={setActiveView} icon="inventory_2" label="Gestão de Estoque" iconColor="text-emerald-500" />
            <SidebarItem view={View.OPERATIONS} activeView={activeView} onClick={setActiveView} icon="swap_horizontal_circle" label="Centro de Operações" iconColor="text-amber-500" />
            <SidebarItem view={View.MOVEMENTS} activeView={activeView} onClick={setActiveView} icon="history" label="Histórico de Fluxo" iconColor="text-purple-500" />
            <SidebarItem view={View.REPORTS} activeView={activeView} onClick={setActiveView} icon="monitoring" label="Relatórios e Análises" iconColor="text-amber-500" />
            <SidebarItem view={View.SETTINGS} activeView={activeView} onClick={setActiveView} icon="settings" label="Configurações" iconColor="text-indigo-500" />
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-[#0d141b]">
          <div className="p-8 max-w-[1400px] mx-auto w-full h-full">
            {activeView === View.DASHBOARD && <Dashboard inventory={inventory} movements={movements} onNavigate={setActiveView} />}
            {activeView === View.INVENTORY && <Inventory inventory={inventory} movements={movements} setInventory={setInventory} onEntry={handleEntry} onDelete={handleDelete} />}
            {activeView === View.OPERATIONS && <StockOperations inventory={inventory} onAction={handleStockAction} />}
            {activeView === View.MOVEMENTS && <MovementsLog movements={movements} />}
            {activeView === View.REPORTS && <Reports inventory={inventory} movements={movements} />}
            {activeView === View.SETTINGS && <div className="text-center p-20">Em desenvolvimento...</div>}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;