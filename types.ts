
export enum View {
  DASHBOARD = 'dashboard',
  INVENTORY = 'inventory',
  OPERATIONS = 'operations',
  MOVEMENTS = 'movements',
  REPORTS = 'reports',
  SETTINGS = 'settings'
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  lastUpdated: string;
  application: string;
  entryDate?: string;
}

export interface Movement {
  id: string;
  date: string;
  type: 'ENTRADA' | 'SAÍDA';
  itemName: string;
  sku: string;
  quantity: number;
  destination?: string;
  user: string;
  status: 'Concluído' | 'Pendente' | 'Crítico';
}

export interface CategoryDistribution {
  category: string;
  value: number;
}
