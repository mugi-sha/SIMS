import { useEffect, useState } from 'react';
import api from '../services/api';
import { Package, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ parts: 0, stockIn: 0, stockOut: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/spare-parts'),
      api.get('/stock-in'),
      api.get('/stock-out')
    ]).then(([a, b, c]) => setStats({ parts: a.data.length, stockIn: b.data.length, stockOut: c.data.length }))
      .catch(() => {});
  }, []);

  const cards = [
    { label: 'Spare Parts', value: stats.parts, icon: Package, color: 'bg-blue-500' },
    { label: 'Stock In', value: stats.stockIn, icon: ArrowDownToLine, color: 'bg-green-500' },
    { label: 'Stock Out', value: stats.stockOut, icon: ArrowUpFromLine, color: 'bg-rose-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
            <div className={`${color} text-white p-3 rounded-lg`}><Icon size={24} /></div>
            <div>
              <p className="text-gray-500 text-sm">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
