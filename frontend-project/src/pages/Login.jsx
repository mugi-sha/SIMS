import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.username, form.password);
      toast.success('Welcome!');
      nav('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      <form onSubmit={submit} className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">SIMS</h1>
        <p className="text-center text-gray-500 mb-6">SmartPark Stock Inventory</p>
        <label className="block mb-3">
          <span className="text-sm font-medium">Username</span>
          <input className="mt-1 w-full border rounded-lg px-3 py-2" required
            value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        </label>
        <label className="block mb-5">
          <span className="text-sm font-medium">Password</span>
          <input type="password" className="mt-1 w-full border rounded-lg px-3 py-2" required
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg flex items-center justify-center gap-2">
          <LogIn size={18} /> {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p className="text-xs text-gray-400 mt-4 text-center">Default: admin / Admin@123</p>
      </form>
    </div>
  );
}
