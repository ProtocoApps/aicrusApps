import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { AppConfig, FEATURES } from '../types';

// Na versão 5.x do jspdf-autotable, autoTable é uma função que recebe o doc como primeiro parâmetro

export function generateBudgetPDF(config: AppConfig, totalPrice: number, verificationCode?: string): jsPDF {
  const doc = new jsPDF();
  
  // Cores
  const primaryColor = [34, 197, 94]; // Verde
  const darkColor = [17, 24, 39]; // Preto
  
  // Título
  doc.setFontSize(24);
  doc.setTextColor(...primaryColor);
  doc.text('ORÇAMENTO DE APLICATIVO', 105, 20, { align: 'center' });
  
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, 105, 28, { align: 'center' });
  
  let yPosition = 40;
  
  // Informações do Projeto
  doc.setFontSize(14);
  doc.setTextColor(...darkColor);
  doc.text('INFORMAÇÕES DO PROJETO', 14, yPosition);
  
  yPosition += 10;
  
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  
  doc.text(`Tipo de Aplicativo:`, 14, yPosition);
  doc.setTextColor(...darkColor);
  doc.text(`${config.appType === 'mobile' ? 'App Mobile' : 'Web App'}`, 80, yPosition);
  
  yPosition += 7;
  doc.setTextColor(60, 60, 60);
  doc.text(`Número de Telas:`, 14, yPosition);
  doc.setTextColor(...darkColor);
  doc.text(`${config.screens === '20+' ? 'Mais de 20' : config.screens} telas`, 80, yPosition);
  
  yPosition += 7;
  doc.setTextColor(60, 60, 60);
  doc.text(`Complexidade de APIs:`, 14, yPosition);
  doc.setTextColor(...darkColor);
  const apiLabel = config.apis === 'none' ? 'Nenhuma' :
                   config.apis === '1-2' ? 'Básica (1-2 APIs)' :
                   config.apis === '3-5' ? 'Média (3-5 APIs)' : 'Alta (5+ APIs)';
  doc.text(apiLabel, 80, yPosition);
  
  yPosition += 15;
  
  // Funcionalidades Selecionadas
  if (config.selectedFeatures.length > 0) {
    doc.setFontSize(14);
    doc.setTextColor(...darkColor);
    doc.text('FUNCIONALIDADES SELECIONADAS', 14, yPosition);
    
    yPosition += 10;
    
    const selectedFeatures = FEATURES.filter(f => config.selectedFeatures.includes(f.id));
    
    const featuresData = selectedFeatures.map(feature => [
      feature.name,
      `R$ ${feature.price.toLocaleString('pt-BR')}`
    ]);
    
    autoTable(doc, {
      startY: yPosition,
      head: [['Funcionalidade', 'Preço']],
      body: featuresData,
      theme: 'striped',
      headStyles: {
        fillColor: primaryColor,
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      styles: {
        fontSize: 10,
        cellPadding: 3
      },
      columnStyles: {
        0: { cellWidth: 150 },
        1: { cellWidth: 30, halign: 'right' }
      }
    });
    
    yPosition = (doc as any).lastAutoTable.finalY + 15;
  }
  
  // Detalhamento de Preços
  doc.setFontSize(14);
  doc.setTextColor(...darkColor);
  doc.text('DETALHAMENTO DE PREÇOS', 14, yPosition);
  
  yPosition += 10;
  
  const basePrice = config.appType === 'mobile' ? 5000 : 4000;
  const screenPrice = config.screens === '5' ? 1000 :
                     config.screens === '10' ? 2500 :
                     config.screens === '20' ? 5000 : 8000;
  const apiPrice = config.apis === 'none' ? 0 :
                  config.apis === '1-2' ? 1500 :
                  config.apis === '3-5' ? 3000 : 6000;
  const featuresPrice = config.selectedFeatures.reduce((sum, id) => {
    const feature = FEATURES.find(f => f.id === id);
    return sum + (feature?.price || 0);
  }, 0);
  
  const pricingData = [
    ['Base (' + (config.appType === 'mobile' ? 'Mobile' : 'Web') + ')', `R$ ${basePrice.toLocaleString('pt-BR')}`],
    ['Telas (' + config.screens + ')', `R$ ${screenPrice.toLocaleString('pt-BR')}`],
  ];
  
  if (apiPrice > 0) {
    pricingData.push([`APIs (${apiLabel})`, `R$ ${apiPrice.toLocaleString('pt-BR')}`]);
  }
  
  if (featuresPrice > 0) {
    pricingData.push(['Funcionalidades', `R$ ${featuresPrice.toLocaleString('pt-BR')}`]);
  }
  
  autoTable(doc, {
    startY: yPosition,
    body: pricingData,
    theme: 'striped',
    styles: {
      fontSize: 10,
      cellPadding: 3
    },
    columnStyles: {
      0: { cellWidth: 140 },
      1: { cellWidth: 40, halign: 'right', fontStyle: 'bold' }
    }
  });
  
  yPosition = (doc as any).lastAutoTable.finalY + 10;
  
  // Total
  doc.setFontSize(16);
  doc.setTextColor(...primaryColor);
  doc.text('TOTAL:', 14, yPosition);
  doc.text(`R$ ${totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 140, yPosition, { align: 'right' });
  
  yPosition += 15;
  
  // Código de Verificação (se fornecido)
  if (verificationCode) {
    yPosition += 5;
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text('CÓDIGO DE VERIFICAÇÃO', 14, yPosition);
    
    yPosition += 8;
    doc.setFontSize(20);
    doc.setTextColor(...primaryColor);
    doc.setFont('courier', 'bold');
    doc.text(verificationCode, 105, yPosition, { align: 'center' });
    
    yPosition += 8;
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    doc.text('Use este código para continuar com o orçamento e realizar o pagamento', 105, yPosition, { align: 'center' });
    
    yPosition += 10;
  }
  
  // Observações
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text('*Valor aproximado. O preço final pode variar conforme especificações detalhadas.', 14, yPosition);
  
  return doc;
}

