import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';

export default function StockOut() {
  const [rows, setRows] = useState([]);
  const [edit, setEdit] = useState(null);

  const load = () => api.get('/stock-out').then(r => setRows(r.data));
  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!confirm('Delete this record?')) return;
    try { await api.delete(`/stock-out/${id}`); toast.success('Deleted'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Error'); }
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/stock-out/${edit.id}`, {
        StockOutQuantity: edit.StockOutQuantity,
        StockOutUnitPrice: edit.StockOutUnitPrice,
        StockOutDate: edit.StockOutDate
      });
      toast.success('Updated'); setEdit(null); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Stock Out</h1>
        <Link to="/stock-out/add" className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={18}/>Add</Link>
      </div>
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left"><tr>
            <th className="p-3">#</th><th className="p-3">Spare Part</th><th className="p-3">Qty</th>
            <th className="p-3">Unit Price</th><th className="p-3">Total</th><th className="p-3">Date</th><th className="p-3">Actions</th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{i+1}</td><td className="p-3">{r.SparePartName}</td>
                <td className="p-3">{r.StockOutQuantity}</td>
                <td className="p-3">{Number(r.StockOutUnitPrice).toFixed(2)}</td>
                <td className="p-3">{Number(r.StockOutTotalPrice).toFixed(2)}</td>
                <td className="p-3">{String(r.StockOutDate).slice(0,10)}</td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => setEdit({ ...r, StockOutDate: String(r.StockOutDate).slice(0,10) })} className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Pencil size={16}/></button>
                  <button onClick={() => del(r.id)} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16}/></button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan="7" className="p-6 text-center text-gray-400">No records</td></tr>}
          </tbody>
        </table>
      </div>

      {edit && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form onSubmit={save} className="bg-white rounded-xl p-6 w-full max-w-md space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Edit Stock Out</h2>
              <button type="button" onClick={() => setEdit(null)}><X/></button>
            </div>
            <p className="text-sm text-gray-500">Spare Part: <b>{edit.SparePartName}</b></p>
            <label className="block"><span className="text-sm">Quantity</span>
              <input type="number" min="1" required className="mt-1 w-full border rounded-lg px-3 py-2"
                value={edit.StockOutQuantity} onChange={(e) => setEdit({ ...edit, StockOutQuantity: e.target.value })}/></label>
            <label className="block"><span className="text-sm">Unit Price</span>
              <input type="number" min="0" step="0.01" required className="mt-1 w-full border rounded-lg px-3 py-2"
                value={edit.StockOutUnitPrice} onChange={(e) => setEdit({ ...edit, StockOutUnitPrice: e.target.value })}/></label>
            <label className="block"><span className="text-sm">Date</span>
              <input type="date" required className="mt-1 w-full border rounded-lg px-3 py-2"
                value={edit.StockOutDate} onChange={(e) => setEdit({ ...edit, StockOutDate: e.target.value })}/></label>
            <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">Save Changes</button>
          </form>
        </div>
      )}
    </div>
  );
}
