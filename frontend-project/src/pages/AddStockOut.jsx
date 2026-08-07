import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function AddStockOut() {
  const nav = useNavigate();
  const [parts, setParts] = useState([]);
  const [f, setF] = useState({ spare_part_id: '', StockOutQuantity: 1, StockOutUnitPrice: 0, StockOutDate: new Date().toISOString().slice(0,10) });
  useEffect(() => { api.get('/spare-parts').then(r => setParts(r.data)); }, []);

  const onPart = (id) => {
    const p = parts.find(x => String(x.id) === String(id));
    setF({ ...f, spare_part_id: id, StockOutUnitPrice: p ? p.UnitPrice : 0 });
  };

  const submit = async (e) => {
    e.preventDefault();
    try { await api.post('/stock-out', f); toast.success('Stock Out recorded'); nav('/stock-out'); }
    catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold mb-4">Add Stock Out</h1>
      <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Spare Part</span>
          <select required className="mt-1 w-full border rounded-lg px-3 py-2" value={f.spare_part_id} onChange={(e) => onPart(e.target.value)}>
            <option value="">Select...</option>
            {parts.map(p => <option key={p.id} value={p.id}>{p.Name} (avail: {p.Quantity})</option>)}
          </select>
        </label>
        <label className="block"><span className="text-sm font-medium">Quantity</span>
          <input type="number" min="1" required className="mt-1 w-full border rounded-lg px-3 py-2"
            value={f.StockOutQuantity} onChange={(e) => setF({ ...f, StockOutQuantity: e.target.value })} /></label>
        <label className="block"><span className="text-sm font-medium">Unit Price</span>
          <input type="number" min="0" step="0.01" required className="mt-1 w-full border rounded-lg px-3 py-2"
            value={f.StockOutUnitPrice} onChange={(e) => setF({ ...f, StockOutUnitPrice: e.target.value })} /></label>
        <label className="block"><span className="text-sm font-medium">Date</span>
          <input type="date" required className="mt-1 w-full border rounded-lg px-3 py-2"
            value={f.StockOutDate} onChange={(e) => setF({ ...f, StockOutDate: e.target.value })} /></label>
        <p className="text-sm text-gray-500">Total: <b>{(f.StockOutQuantity * f.StockOutUnitPrice).toFixed(2)}</b></p>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Save</button>
      </form>
    </div>
  );
}
