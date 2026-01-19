
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { InventoryItem, Movement } from '../types';

export const generateFullReportPDF = (inventory: InventoryItem[], movements: Movement[]) => {
  const doc = new jsPDF();
  const dateStr = new Date().toLocaleString('pt-BR');

  // Cabeçalho
  doc.setFontSize(22);
  doc.setTextColor(255, 107, 0); // Cor Laranja SEASAFETY
  doc.setFont('helvetica', 'bold');
  doc.text('{ SEASAFETY } - Relatório Consolidado', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.setFont('helvetica', 'normal');
  doc.text(`Gerado em: ${dateStr}`, 14, 30);
  doc.text(`Responsável: Alex Rivera`, 14, 35);

  // Resumo Rápido
  const totalStock = inventory.reduce((acc, curr) => acc + curr.quantity, 0);
  const lowStock = inventory.filter(i => i.quantity <= i.minQuantity).length;

  doc.setFontSize(14);
  doc.setTextColor(0);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Resumo do Inventário', 14, 50);
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Total de Itens em Estoque: ${totalStock}`, 14, 58);
  doc.text(`Itens com Alerta de Reposição: ${lowStock}`, 14, 63);
  doc.text(`Categorias Ativas: ${new Set(inventory.map(i => i.category)).size}`, 14, 68);

  // Tabela de Inventário
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('2. Detalhamento de Itens', 14, 85);

  autoTable(doc, {
    startY: 90,
    head: [['SKU', 'Material', 'Categoria', 'Qtd', 'Unid', 'Min']],
    body: inventory.map(item => [
      item.sku,
      item.name,
      item.category,
      item.quantity,
      item.unit,
      item.minQuantity
    ]),
    headStyles: { fillStyle: 'F', fillColor: [255, 107, 0], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 90 }
  });

  // Tabela de Movimentações Recentes (Nova Página se necessário)
  const finalY = (doc as any).lastAutoTable.finalY || 150;
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('3. Últimas Movimentações', 14, finalY + 15);

  autoTable(doc, {
    startY: finalY + 20,
    head: [['Data', 'Tipo', 'Material', 'Volume', 'Destino']],
    body: movements.slice(0, 20).map(m => [
      m.date,
      m.type,
      m.itemName,
      m.quantity,
      m.destination || 'N/A'
    ]),
    headStyles: { fillStyle: 'F', fillColor: [37, 99, 235], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [245, 247, 250] }
  });

  // Rodapé
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`SEASAFETY - Gestão Marítima Inteligente | Página ${i} de ${pageCount}`, 14, 285);
  }

  doc.save(`relatorio-seasafety-${new Date().getTime()}.pdf`);
};