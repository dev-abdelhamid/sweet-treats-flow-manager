
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Branches from './pages/Branches';
import ProductDetails from './pages/ProductDetails';
import BranchDetails from './pages/BranchDetails';
import AddProduct from './pages/admin/AddProduct';
import ProductsAdmin from './pages/admin/ProductsAdmin';
import OrdersAdmin from './pages/admin/OrdersAdmin';
import BranchesAdmin from './pages/admin/BranchesAdmin';
import ChefsAdmin from './pages/admin/ChefsAdmin';
import UsersAdmin from './pages/admin/UsersAdmin';
import OrderReviewAdmin from './pages/admin/OrderReviewAdmin';
import ReportsDaily from './pages/admin/ReportsDaily';
import ChefDashboard from './pages/chef/ChefDashboard';
import BranchDashboard from './pages/branch/BranchDashboard';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/branches/:id" element={<BranchDetails />} />
        
        {/* Admin Routes */}
        <Route path="/admin/products" element={<ProductsAdmin />} />
        <Route path="/admin/add-product" element={<AddProduct />} />
        <Route path="/admin/orders" element={<OrdersAdmin />} />
        <Route path="/admin/branches" element={<BranchesAdmin />} />
        <Route path="/admin/chefs" element={<ChefsAdmin />} />
        <Route path="/admin/users" element={<UsersAdmin />} />
        <Route path="/admin/order-review" element={<OrderReviewAdmin />} />
        <Route path="/admin/reports/daily" element={<ReportsDaily />} />
        
        {/* Chef Routes */}
        <Route path="/chef/dashboard" element={<ChefDashboard />} />
        
        {/* Branch Routes */}
        <Route path="/branch/dashboard" element={<BranchDashboard />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
