
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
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
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<ProductsAdmin />} />
            <Route path="branches" element={<BranchesAdmin />} />
            <Route path="chefs" element={<ChefsAdmin />} />
            <Route path="departments" element={<DepartmentsManagement />} />
            <Route path="orders" element={<OrdersAdmin />} />
            <Route path="sales" element={<SalesAdmin />} />
            <Route path="returns" element={<ReturnsManagement />} />
            <Route path="inventory" element={<InventoryAdmin />} />
            <Route path="reports/sales" element={<ReportsSales />} />
            <Route path="reports/returns" element={<ReportsReturns />} />
          </Route>

          {/* Branch Routes */}
          <Route path="/branch" element={<ProtectedRoute allowedRoles={['branch']} />}>
            <Route index element={<BranchDashboard />} />
            <Route path="create-order" element={<CreateOrder />} />
            <Route path="new-orders" element={<NewOrders />} />
            <Route path="daily-sales" element={<DailySales />} />
            <Route path="sales-registration" element={<SalesRegistration />} />
            <Route path="returns" element={<BranchReturns />} />
            <Route path="inventory" element={<InventoryManagement />} />
          </Route>

          {/* Chef Routes */}
          <Route path="/chef" element={<ProtectedRoute allowedRoles={['chef']} />}>
            <Route index element={<ChefDashboard />} />
            <Route path="tasks" element={<ChefTasks />} />
          </Route>

          {/* Production Routes */}
          <Route path="/production" element={<ProtectedRoute allowedRoles={['production']} />}>
            <Route index element={<ProductionDashboard />} />
            <Route path="orders" element={<ProductionOrders />} />
            <Route path="returns" element={<ProductionReturns />} />
            <Route path="inventory" element={<ProductionInventory />} />
          </Route>
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
