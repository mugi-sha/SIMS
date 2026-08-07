import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SpareParts from './pages/SpareParts';
import AddSparePart from './pages/AddSparePart';
import StockIn from './pages/StockIn';
import AddStockIn from './pages/AddStockIn';
import StockOut from './pages/StockOut';
import AddStockOut from './pages/AddStockOut';
import Reports from './pages/Reports';
import PrivateRoute from './components/PrivateRoute';
import Sidebar from './components/Sidebar';

function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 md:ml-64">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Layout><Dashboard /></Layout>} />
        <Route path="/spare-parts" element={<Layout><SpareParts /></Layout>} />
        <Route path="/spare-parts/add" element={<Layout><AddSparePart /></Layout>} />
        <Route path="/stock-in" element={<Layout><StockIn /></Layout>} />
        <Route path="/stock-in/add" element={<Layout><AddStockIn /></Layout>} />
        <Route path="/stock-out" element={<Layout><StockOut /></Layout>} />
        <Route path="/stock-out/add" element={<Layout><AddStockOut /></Layout>} />
        <Route path="/reports" element={<Layout><Reports /></Layout>} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
