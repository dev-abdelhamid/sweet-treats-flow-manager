import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from '@/components/ui/toaster';
import ProtectedRoute from './components/ProtectedRoute';
import Index from './pages/Index';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Branches from './pages/Branches';
import ProductDetails from './pages/ProductDetails';
import BranchDetails from './pages/BranchDetails';
import CustomCakeOrder from './pages/CustomCakeOrder';
import Gallery from './pages/Gallery';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

// Service Pages
import WeddingCakes from './pages/services/WeddingCakes';
import OccasionSweets from './pages/services/OccasionSweets';
import DeliveryService from './pages/services/DeliveryService';

// Admin Pages
import AddProduct from './pages/admin/AddProduct';
import EditProduct from './pages/admin/EditProduct';
import ProductsAdmin from './pages/admin/ProductsAdmin';
import OrdersAdmin from './pages/admin/OrdersAdmin';
import BranchesAdmin from './pages/admin/BranchesAdmin';
import ChefsAdmin from './pages/admin/ChefsAdmin';
import UsersAdmin from './pages/admin/UsersAdmin';
import OrderReviewAdmin from './pages/admin/OrderReviewAdmin';
import ReturnsManagement from './pages/admin/ReturnsManagement';
import ReportsDaily from './pages/admin/ReportsDaily';
import ReportsSales from './pages/admin/ReportsSales';
import ReportsInventory from './pages/admin/ReportsInventory';
import ReportsReturns from './pages/admin/ReportsReturns';
import ReportsCustomOrders from './pages/admin/ReportsCustomOrders';
import Settings from './pages/admin/Settings';
import Permissions from './pages/admin/Permissions';
import BranchSettings from './pages/admin/BranchSettings';
import ProductionDashboard from './pages/admin/ProductionDashboard';
import ProductionManagement from './pages/admin/ProductionManagement';

// Technical Pages
import TechnicalDashboard from './pages/technical/TechnicalDashboard';
import OrderApproval from './pages/technical/OrderApproval';

// Chef Pages
import ChefDashboard from './pages/chef/ChefDashboard';
import ApprovedOrders from './pages/chef/ApprovedOrders';
import OrdersManagement from './pages/chef/OrdersManagement';
import OrdersInProgress from './pages/chef/OrdersInProgress';
import CompletedOrders from './pages/chef/CompletedOrders';
import CustomOrdersChef from './pages/chef/CustomOrdersChef';

// Branch Pages
import BranchDashboard from './pages/branch/BranchDashboard';
import NewOrders from './pages/branch/NewOrders';
import Customers from './pages/branch/Customers';
import OrderTracking from './pages/branch/OrderTracking';
import InventoryManagement from './pages/branch/InventoryManagement';
import DailySales from './pages/branch/DailySales';
import CustomOrderCreate from './pages/branch/CustomOrderCreate';
import CustomOrdersManagement from './pages/branch/CustomOrdersManagement';
import CustomOrdersTracking from './pages/branch/CustomOrdersTracking';
import CustomerOrderTracking from './pages/OrderTracking';
import CreateOrder from './pages/branch/CreateOrder';
import POSSystem from './pages/branch/POSSystem';

// Admin Custom Orders
import CustomOrdersReview from './pages/admin/CustomOrdersReview';
import OrdersEditAdmin from './pages/admin/OrdersEditAdmin';
import WholesaleManagement from './pages/admin/WholesaleManagement';
import AvailableProductsManagement from './pages/admin/AvailableProductsManagement';
import FactoryInventory from './pages/admin/FactoryInventory';
import DepartmentsManagement from './pages/admin/DepartmentsManagement';
import ProductionReview from './pages/admin/ProductionReview';
import ProductionSchedule from './pages/admin/ProductionSchedule';
import InventoryMovements from './pages/admin/InventoryMovements';
import ProductChannelManagement from './pages/admin/ProductChannelManagement';
import PackingShipping from './pages/admin/PackingShipping';
import FactorySalesManagement from './pages/admin/FactorySalesManagement';
import LiveOperationsDashboard from './pages/admin/LiveOperationsDashboard';
// Chef Pages Extended
import ChefInventory from './pages/chef/ChefInventory';

// Sales Portal
import SalesPortal from './pages/sales/SalesPortal';

// Wholesale Portal
import WholesalePortal from './pages/wholesale/WholesalePortal';
import WholesaleProducts from './pages/wholesale/WholesaleProducts';

// Accountant Pages
import AccountantDashboard from './pages/accountant/AccountantDashboard';
import FinancialReports from './pages/accountant/FinancialReports';

import NotFound from './pages/NotFound';

const ADMIN_TECHNICAL = ['admin', 'technical'];
const BRANCH_ALL = ['branch_manager', 'cashier', 'sales', 'inventory_staff'];

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <Toaster />
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/branches/:id" element={<BranchDetails />} />
            <Route path="/custom-order" element={<CustomCakeOrder />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/login" element={<Login />} />
            <Route path="/wholesale-portal" element={<WholesalePortal />} />
            <Route path="/wholesale-products" element={<WholesaleProducts />} />
            
            {/* Service Pages */}
            <Route path="/services/wedding-cakes" element={<WeddingCakes />} />
            <Route path="/services/occasion-sweets" element={<OccasionSweets />} />
            <Route path="/services/delivery" element={<DeliveryService />} />
        
            {/* Admin Dashboard */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Dashboard />
              </ProtectedRoute>
            } />
        
            {/* Admin + Technical shared routes */}
            <Route path="/admin/production" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ProductionDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/production-management" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ProductionManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/factory-inventory" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <FactoryInventory />
              </ProtectedRoute>
            } />
            <Route path="/admin/production-review" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ProductionReview />
              </ProtectedRoute>
            } />
            <Route path="/admin/production-schedule" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ProductionSchedule />
              </ProtectedRoute>
            } />
            <Route path="/admin/factory-sales" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <FactorySalesManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/live-operations" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <LiveOperationsDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/inventory-movements" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <InventoryMovements />
              </ProtectedRoute>
            } />
            <Route path="/admin/departments" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <DepartmentsManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/available-products" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <AvailableProductsManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/product-channels" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ProductChannelManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/products" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ProductsAdmin />
              </ProtectedRoute>
            } />
            <Route path="/admin/add-product" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <AddProduct />
              </ProtectedRoute>
            } />
            <Route path="/admin/edit-product/:id" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <EditProduct />
              </ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <OrdersAdmin />
              </ProtectedRoute>
            } />
            <Route path="/admin/order-review" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <OrderReviewAdmin />
              </ProtectedRoute>
            } />
            <Route path="/admin/returns-management" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ReturnsManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/orders-edit" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <OrdersEditAdmin />
              </ProtectedRoute>
            } />
            
            {/* Admin only routes */}
            <Route path="/admin/wholesale" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <WholesaleManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/branches" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BranchesAdmin />
              </ProtectedRoute>
            } />
            <Route path="/admin/chefs" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ChefsAdmin />
              </ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <UsersAdmin />
              </ProtectedRoute>
            } />
        
            {/* Reports Routes */}
            <Route path="/admin/reports/daily" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ReportsDaily />
              </ProtectedRoute>
            } />
            <Route path="/admin/reports/sales" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ReportsSales />
              </ProtectedRoute>
            } />
            <Route path="/admin/reports/inventory" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ReportsInventory />
              </ProtectedRoute>
            } />
            <Route path="/admin/reports/returns" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ReportsReturns />
              </ProtectedRoute>
            } />
            <Route path="/admin/reports/custom-orders" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <ReportsCustomOrders />
              </ProtectedRoute>
            } />
        
            {/* Settings Routes */}
            <Route path="/admin/settings" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Settings />
              </ProtectedRoute>
            } />
            <Route path="/admin/permissions" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Permissions />
              </ProtectedRoute>
            } />
            <Route path="/admin/branch-settings" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BranchSettings />
              </ProtectedRoute>
            } />
        
            {/* Technical Routes - also accessible by admin */}
            <Route path="/technical/dashboard" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <TechnicalDashboard />
              </ProtectedRoute>
            } />
            <Route path="/technical/order-approval" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <OrderApproval />
              </ProtectedRoute>
            } />
        
            {/* Chef Routes */}
            <Route path="/chef/dashboard" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ChefDashboard />
              </ProtectedRoute>
            } />
            <Route path="/chef/orders-management" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <OrdersManagement />
              </ProtectedRoute>
            } />
            <Route path="/chef/approved-orders" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ApprovedOrders />
              </ProtectedRoute>
            } />
            <Route path="/chef/orders-in-progress" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <OrdersInProgress />
              </ProtectedRoute>
            } />
            <Route path="/chef/completed-orders" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <CompletedOrders />
              </ProtectedRoute>
            } />
            <Route path="/chef/recipes" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ChefDashboard />
              </ProtectedRoute>
            } />
            <Route path="/chef/inventory" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ChefInventory />
              </ProtectedRoute>
            } />
            <Route path="/chef/ingredients" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <ChefDashboard />
              </ProtectedRoute>
            } />
            <Route path="/chef/custom-orders" element={
              <ProtectedRoute allowedRoles={['chef']}>
                <CustomOrdersChef />
              </ProtectedRoute>
            } />
        
            {/* Branch Routes - all branch roles */}
            <Route path="/branch/dashboard" element={
              <ProtectedRoute allowedRoles={BRANCH_ALL}>
                <BranchDashboard />
              </ProtectedRoute>
            } />
            <Route path="/branch/pos" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'cashier']}>
                <POSSystem />
              </ProtectedRoute>
            } />
            <Route path="/branch/create-order" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'sales']}>
                <CreateOrder />
              </ProtectedRoute>
            } />
            <Route path="/branch/new-orders" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'sales']}>
                <NewOrders />
              </ProtectedRoute>
            } />
            <Route path="/branch/order-tracking" element={
              <ProtectedRoute allowedRoles={BRANCH_ALL}>
                <OrderTracking />
              </ProtectedRoute>
            } />
            <Route path="/branch/customers" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'cashier', 'sales']}>
                <Customers />
              </ProtectedRoute>
            } />
            <Route path="/branch/inventory" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'inventory_staff']}>
                <InventoryManagement />
              </ProtectedRoute>
            } />
            <Route path="/branch/daily-sales" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'cashier']}>
                <DailySales />
              </ProtectedRoute>
            } />
            <Route path="/branch/schedule" element={
              <ProtectedRoute allowedRoles={['branch_manager']}>
                <BranchDashboard />
              </ProtectedRoute>
            } />
            <Route path="/branch/custom-order" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'sales']}>
                <CustomOrderCreate />
              </ProtectedRoute>
            } />
            <Route path="/branch/custom-orders" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'sales']}>
                <CustomOrdersManagement />
              </ProtectedRoute>
            } />
            <Route path="/branch/custom-orders-tracking" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'sales']}>
                <CustomOrdersTracking />
              </ProtectedRoute>
            } />
            <Route path="/branch/custom-order-create" element={
              <ProtectedRoute allowedRoles={['branch_manager', 'sales']}>
                <CustomOrderCreate />
              </ProtectedRoute>
            } />

            {/* Admin Custom Orders Review */}
            <Route path="/admin/custom-orders" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <CustomOrdersReview />
              </ProtectedRoute>
            } />

            {/* Sales Portal - accessible by sales role and admin */}
            <Route path="/sales/portal" element={
              <ProtectedRoute allowedRoles={['admin', 'sales']}>
                <SalesPortal />
              </ProtectedRoute>
            } />

            {/* Accountant Routes */}
            <Route path="/accountant/dashboard" element={
              <ProtectedRoute allowedRoles={['accountant', 'admin']}>
                <AccountantDashboard />
              </ProtectedRoute>
            } />
            <Route path="/accountant/financial-reports" element={
              <ProtectedRoute allowedRoles={['accountant', 'admin']}>
                <FinancialReports />
              </ProtectedRoute>
            } />

            {/* Packing & Shipping */}
            <Route path="/admin/packing" element={
              <ProtectedRoute allowedRoles={ADMIN_TECHNICAL}>
                <PackingShipping />
              </ProtectedRoute>
            } />

            {/* Customer Order Tracking */}
            <Route path="/track-order" element={<CustomerOrderTracking />} />
            <Route path="/track-order/:orderId" element={<CustomerOrderTracking />} />
        
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;
