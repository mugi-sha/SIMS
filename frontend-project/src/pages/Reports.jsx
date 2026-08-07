import { useState } from 'react';
import api from '../services/api';
import { exportStockOutDailyPDF, exportStockStatusPDF } from '../services/reportService';
import { FileDown } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Reports() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [stockOut, setStockOut] = useState([]);
  const [status, setStatus] = useState([]);

  const loadStockOut = async () => {
    try {
      const { data } = await api.get(`/reports/stock-out-daily?date=${date}`);
      setStockOut(data.rows); toast.success(`${data.rows.length} record(s)`);
    } catch { toast.error('Failed'); }
  };
  const loadStatus = async () => {
    try {
      const { data } = await api.get(`/reports/stock-status?date=${date}`);
      setStatus(data.rows); toast.success(`${data.rows.length} spare part(s)`);
    } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Reports</h1>
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-wrap gap-3 items-end">
        <label>
          <span className="block text-sm">Date</span>
          <input type="date" className="border rounded-lg px-3 py-2" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <button onClick={loadStockOut} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Load Stock Out</button>
        <button onClick={loadStatus} className="bg-emerald-600 text-white px-4 py-2 rounded-lg">Load Stock Status</button>
      </div>

      <section className="bg-white rounded-xl shadow mb-6 overflow-x-auto">
        <div className="flex justify-between items-center p-4">
          <h2 className="text-xl font-bold">Daily Stock Out — {date}</h2>
          <button disabled={!stockOut.length} onClick={() => exportStockOutDailyPDF(date, stockOut)}
            className="bg-rose-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50">
            <FileDown size={16}/> PDF
          </button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left"><tr>
            <th className="p-3">#</th><th className="p-3">Spare Part</th><th className="p-3">Qty</th>
            <th className="p-3">Unit Price</th><th className="p-3">Total</th>
          </tr></thead>
          <tbody>
            {stockOut.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{i+1}</td><td className="p-3">{r.SparePartName}</td>
                <td className="p-3">{r.StockOutQuantity}</td>
                <td className="p-3">{Number(r.StockOutUnitPrice).toFixed(2)}</td>
                <td className="p-3">{Number(r.StockOutTotalPrice).toFixed(2)}</td>
              </tr>
            ))}
            {!stockOut.length && <tr><td colSpan="5" className="p-6 text-center text-gray-400">Click "Load Stock Out"</td></tr>}
          </tbody>
        </table>
      </section>

      <section className="bg-white rounded-xl shadow overflow-x-auto">
        <div className="flex justify-between items-center p-4">
          <h2 className="text-xl font-bold">Stock Status (as of {date})</h2>
          <button disabled={!status.length} onClick={() => exportStockStatusPDF(date, status)}
            className="bg-rose-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50">
            <FileDown size={16}/> PDF
          </button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left"><tr>
            <th className="p-3">#</th><th className="p-3">Spare Part</th><th className="p-3">Stored Qty</th>
            <th className="p-3">Stock Out</th><th className="p-3">Remaining</th>
          </tr></thead>
          <tbody>
            {status.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{i+1}</td><td className="p-3">{r.Name}</td>
                <td className="p-3">{r.StoredQuantity}</td><td className="p-3">{r.StockOut}</td>
                <td className="p-3 font-semibold">{r.RemainingQuantity}</td>
              </tr>
            ))}
            {!status.length && <tr><td colSpan="5" className="p-6 text-center text-gray-400">Click "Load Stock Status"</td></tr>}
          </tbody>
        </table>
      </section>
    </div>
  );
}
