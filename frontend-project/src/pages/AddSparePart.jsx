import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function AddSparePart() {
  const nav = useNavigate();
  const [f, setF] = useState({ Name: '', Category: '', Quantity: 0, UnitPrice: 0 });
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/spare-parts', f);
      toast.success('Spare part added');
      nav('/spare-parts');
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };
  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-bold mb-4">Add Spare Part</h1>
      <form onSubmit={submit} className="bg-white p-6 rounded-xl shadow space-y-4">
        {['Name','Category'].map(k => (
          <label key={k} className="block">
            <span className="text-sm font-medium">{k}</span>
            <input className="mt-1 w-full border rounded-lg px-3 py-2" required value={f[k]}
              onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          </label>
        ))}
        {['Quantity','UnitPrice'].map(k => (
          <label key={k} className="block">
            <span className="text-sm font-medium">{k}</span>
            <input type="number" min="0" step="0.01" className="mt-1 w-full border rounded-lg px-3 py-2" required value={f[k]}
              onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          </label>
        ))}
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Save</button>
      </form>
    </div>
  );
}
