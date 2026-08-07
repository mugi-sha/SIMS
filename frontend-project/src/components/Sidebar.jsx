import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ArrowDownToLine, ArrowUpFromLine, FileText, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/spare-parts', label: 'Spare Parts', icon: Package },
  { to: '/stock-in', label: 'Stock In', icon: ArrowDownToLine },
  { to: '/stock-out', label: 'Stock Out', icon: ArrowUpFromLine },
  { to: '/reports', label: 'Reports', icon: FileText },
];

export default function Sidebar() {
  const { logout, user } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); toast.success('Logged out'); nav('/login'); };

  return (
    <>
      <button className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded" onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <aside className={`fixed inset-y-0 left-0 w-64 bg-indigo-700 text-white p-5 transform transition-transform z-40 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <h1 className="text-2xl font-bold mb-1">SIMS</h1>
        <p className="text-xs text-indigo-200 mb-6">SmartPark Stock</p>
        <nav className="space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg ${isActive ? 'bg-indigo-900' : 'hover:bg-indigo-600'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-indigo-600 mt-6">
            <LogOut size={18} /> Logout
          </button>
        </nav>
        <p className="absolute bottom-4 text-xs text-indigo-200">Signed in as {user?.username}</p>
      </aside>
    </>
  );
}
