
import { InventoryItem, Movement } from './types';

export const INITIAL_INVENTORY: InventoryItem[] = [
  { 
    id: '1', 
    sku: 'SLV-001', 
    name: 'Kit de Primeiros Socorros Industrial', 
    category: 'SALVATAGEM', 
    quantity: 50, 
    minQuantity: 10, 
    unit: 'unidades', 
    lastUpdated: '2023-10-27',
    application: 'Equipamento de segurança obrigatório para galpões.'
  },
  { 
    id: '2', 
    sku: 'ACS-202-X', 
    name: 'Suporte Articulado Reforçado', 
    category: 'ACESSÓRIOS', 
    quantity: 45, 
    minQuantity: 15, 
    unit: 'unidades', 
    lastUpdated: '2023-10-26',
    application: 'Montagem de prateleiras e racks técnicos.'
  },
  { 
    id: '3', 
    sku: 'IDT-010-R', 
    name: 'Etiquetas de Patrimônio Alumínio', 
    category: 'IDENTIFICAÇÃO', 
    quantity: 1000, 
    minQuantity: 200, 
    unit: 'unidades', 
    lastUpdated: '2023-10-27',
    application: 'Marcação permanente de ativos fixos.'
  },
  { 
    id: '4', 
    sku: 'ACB-992-W', 
    name: 'Perfil de Alumínio Escovado', 
    category: 'ACABAMENTO', 
    quantity: 120, 
    minQuantity: 30, 
    unit: 'metros', 
    lastUpdated: '2023-10-25',
    application: 'Finalização estética de painéis de controle.'
  },
  { 
    id: '5', 
    sku: 'ACS-TECH-001', 
    name: 'Cabo HDMI Blindado 3m', 
    category: 'ACESSÓRIOS', 
    quantity: 35, 
    minQuantity: 10, 
    unit: 'unidades', 
    lastUpdated: '2023-10-27',
    application: 'Conexão de monitores na sala de monitoramento.'
  },
  { 
    id: '6', 
    sku: 'SLV-882', 
    name: 'Extintor de Incêndio CO2 6kg', 
    category: 'SALVATAGEM', 
    quantity: 8, 
    minQuantity: 4, 
    unit: 'unidades', 
    lastUpdated: '2023-10-26',
    application: 'Proteção contra incêndios em áreas elétricas.'
  }
];

export const INITIAL_MOVEMENTS: Movement[] = [
  { id: '#TX-9482', date: '2023-10-24 10:45 AM', type: 'ENTRADA', itemName: 'Extintores CO2', sku: 'SLV-882', quantity: 12, user: 'Alex Johnson', status: 'Concluído' },
  { id: '#TX-9479', date: '2023-10-24 09:12 AM', type: 'SAÍDA', itemName: 'Perfis de Alumínio', sku: 'ACB-992-W', quantity: 5, destination: 'ENGENHARIA', user: 'Sarah Miller', status: 'Concluído' },
  { id: '#TX-9475', date: '2023-10-23 04:30 PM', type: 'ENTRADA', itemName: 'Suportes Articulados', sku: 'ACS-202-X', quantity: 25, user: 'Alex Johnson', status: 'Concluído' },
  { id: '#TX-9470', date: '2023-10-23 01:20 PM', type: 'SAÍDA', itemName: 'Etiquetas Alumínio', sku: 'IDT-010-R', quantity: 100, destination: 'PROJETO X', user: 'Mike Peters', status: 'Concluído' }
];

export const AVATAR_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuAbuo72wMcKqiQjXpuUJtHsaUKxPKuyz-LudI3RoYFeWwFDO6xtu5RBearOVeL5unb0wRsrQV2nW9WYqREK4_D_70Oo_nlnr8BJ6UDqotXnhPPOKxR62K4Kg5R89Y5gSs83yEDDD6cn_uu2GppQ3DmvHU3cuWkaycuKCynH0DlJ5jorobEVuEZqPFmNdfJ51VNPxnmij0xCMLMFZX3ClRJewgPhJGovukZlLycpZWnyAU59SD5tkCd_TiDPilXXvwJA5Ahgd51U9Dtn";
