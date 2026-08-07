import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportStockOutDailyPDF(date, rows) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('SmartPark - Daily Stock Out Report', 14, 18);
  doc.setFontSize(11);
  doc.text(`Date: ${date}`, 14, 26);
  autoTable(doc, {
    startY: 32,
    head: [['#', 'Spare Part', 'Category', 'Qty', 'Unit Price', 'Total', 'Date']],
    body: rows.map((r, i) => [
      i + 1, r.SparePartName, r.Category, r.StockOutQuantity,
      Number(r.StockOutUnitPrice).toFixed(2),
      Number(r.StockOutTotalPrice).toFixed(2),
      String(r.StockOutDate).slice(0, 10)
    ])
  });
  doc.save(`stock-out-${date}.pdf`);
}

export function exportStockStatusPDF(date, rows) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('SmartPark - Daily Stock Status', 14, 18);
  doc.setFontSize(11);
  doc.text(`As of: ${date}`, 14, 26);
  autoTable(doc, {
    startY: 32,
    head: [['#', 'Spare Part', 'Category', 'Stored Qty', 'Stock Out', 'Remaining']],
    body: rows.map((r, i) => [
      i + 1, r.Name, r.Category, r.StoredQuantity, r.StockOut, r.RemainingQuantity
    ])
  });
  doc.save(`stock-status-${date}.pdf`);
}
