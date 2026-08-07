import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Plus } from 'lucide-react';

export default function SpareParts() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/spare-parts').then(r => setRows(r.data)); }, []);
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Spare Parts</h1>
        <Link to="/spare-parts/add" className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={18}/>Add</Link>
      </div>
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left"><tr>
            <th className="p-3">#</th><th className="p-3">Name</th><th className="p-3">Category</th>
            <th className="p-3">Quantity</th><th className="p-3">Unit Price</th><th className="p-3">Total</th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{i+1}</td><td className="p-3">{r.Name}</td><td className="p-3">{r.Category}</td>
                <td className="p-3">{r.Quantity}</td><td className="p-3">{Number(r.UnitPrice).toFixed(2)}</td>
                <td className="p-3">{Number(r.TotalPrice).toFixed(2)}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan="6" className="p-6 text-center text-gray-400">No spare parts yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
