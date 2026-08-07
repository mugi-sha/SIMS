import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Plus } from 'lucide-react';

export default function StockIn() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/stock-in').then(r => setRows(r.data)); }, []);
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Stock In</h1>
        <Link to="/stock-in/add" className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={18}/>Add</Link>
      </div>
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left"><tr>
            <th className="p-3">#</th><th className="p-3">Spare Part</th><th className="p-3">Category</th>
            <th className="p-3">Quantity</th><th className="p-3">Date</th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{i+1}</td><td className="p-3">{r.SparePartName}</td><td className="p-3">{r.Category}</td>
                <td className="p-3">{r.StockInQuantity}</td><td className="p-3">{String(r.StockInDate).slice(0,10)}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan="5" className="p-6 text-center text-gray-400">No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
