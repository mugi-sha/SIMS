import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function AddStockIn() {
  const nav = useNavigate();
  const [parts, setParts] = useState([]);
  const [f, setF] = useState({ spare_part_id: '', StockInQuantity: 1, StockInDate: new Date().toISOString().slice(0,10) });
  useEffect(() => { api.get('/spare-parts').then(r => setParts(r.data)); }, []);
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/stock-in', f);
      toast.success('Stock In recorded');
      nav('/stock-in');
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };
  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold mb-4">Add Stock In</h1>
      <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Spare Part</span>
          <select required className="mt-1 w-full border rounded-lg px-3 py-2"
            value={f.spare_part_id} onChange={(e) => setF({ ...f, spare_part_id: e.target.value })}>
            <option value="">Select...</option>
            {parts.map(p => <option key={p.id} value={p.id}>{p.Name} ({p.Category})</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Quantity</span>
          <input type="number" min="1" required className="mt-1 w-full border rounded-lg px-3 py-2"
            value={f.StockInQuantity} onChange={(e) => setF({ ...f, StockInQuantity: e.target.value })} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Date</span>
          <input type="date" required className="mt-1 w-full border rounded-lg px-3 py-2"
            value={f.StockInDate} onChange={(e) => setF({ ...f, StockInDate: e.target.value })} />
        </label>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Save</button>
      </form>
    </div>
  );
}
