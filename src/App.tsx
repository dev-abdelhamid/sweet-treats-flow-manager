
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Login from '@/pages/Login';
import ProtectedRoute from '@/components/ProtectedRoute';

// Admin pages
import AdminDashboard from '@/pages/admin/AdminDashboard';
import ProductsAdmin from '@/pages/admin/ProductsAdmin';
import BranchesAdmin from '@/pages/admin/BranchesAdmin';
import ChefsAdmin from '@/pages/admin/ChefsAdmin';
import DepartmentsManagement from '@/pages/admin/DepartmentsManagement';
import OrdersAdmin from '@/pages/admin/OrdersAdmin';
import SalesAdmin from '@/pages/admin/SalesAdmin';
import ReturnsManagement from '@/pages/admin/ReturnsManagement';
import InventoryAdmin from '@/pages/admin/InventoryAdmin';
import ReportsSales from '@/pages/admin/ReportsSales';
import ReportsReturns from '@/pages/admin/ReportsReturns';

// Branch pages
import BranchDashboard from '@/pages/branch/BranchDashboard';
import CreateOrder from '@/pages/branch/CreateOrder';
import NewOrders from '@/pages/branch/NewOrders';
import DailySales from '@/pages/branch/DailySales';
import SalesRegistration from '@/pages/branch/SalesRegistration';
import BranchReturns from '@/pages/branch/BranchReturns';
import InventoryManagement from '@/pages/branch/InventoryManagement';

// Chef pages
import ChefDashboard from '@/pages/chef/ChefDashboard';
import ChefTasks from '@/pages/chef/ChefTasks';

// Production pages
import ProductionDashboard from '@/pages/production/ProductionDashboard';
import ProductionOrders from '@/pages/production/ProductionOrders';
import ProductionReturns from '@/pages/production/ProductionReturns';
import ProductionInventory from '@/pages/production/ProductionInventory';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" />} />
          
          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']}><Outlet /></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<ProductsAdmin />} />
            <Route path="/admin/branches" element={<BranchesAdmin />} />
            <Route path="/admin/chefs" element={<ChefsAdmin />} />
            <Route path="/admin/departments" element={<DepartmentsManagement />} />
            <Route path="/admin/orders" element={<OrdersAdmin />} />
            <Route path="/admin/sales" element={<SalesAdmin />} />
            <Route path="/admin/returns" element={<ReturnsManagement />} />
            <Route path="/admin/inventory" element={<InventoryAdmin />} />
            <Route path="/admin/reports/sales" element={<ReportsSales />} />
            <Route path="/admin/reports/returns" element={<ReportsReturns />} />
          </Route>

          {/* Branch Routes */}
          <Route element={<ProtectedRoute allowedRoles={['branch']}><Outlet /></ProtectedRoute>}>
            <Route path="/branch" element={<BranchDashboard />} />
            <Route path="/branch/create-order" element={<CreateOrder />} />
            <Route path="/branch/new-orders" element={<NewOrders />} />
            <Route path="/branch/daily-sales" element={<DailySales />} />
            <Route path="/branch/sales-registration" element={<SalesRegistration />} />
            <Route path="/branch/returns" element={<BranchReturns />} />
            <Route path="/branch/inventory" element={<InventoryManagement />} />
          </Route>

          {/* Chef Routes */}
          <Route element={<ProtectedRoute allowedRoles={['chef']}><Outlet /></ProtectedRoute>}>
            <Route path="/chef" element={<ChefDashboard />} />
            <Route path="/chef/tasks" element={<ChefTasks />} />
          </Route>

          {/* Production Routes */}
          <Route element={<ProtectedRoute allowedRoles={['production']}><Outlet /></ProtectedRoute>}>
            <Route path="/production" element={<ProductionDashboard />} />
            <Route path="/production/orders" element={<ProductionOrders />} />
            <Route path="/production/returns" element={<ProductionReturns />} />
            <Route path="/production/inventory" element={<ProductionInventory />} />
          </Route>
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
