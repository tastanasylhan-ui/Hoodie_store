import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import Store from './pages/Store.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Dashboard from './pages/Dashboard.jsx'
import DashboardStats from './pages/DashboardStats.jsx'
import DashboardManage from './pages/DashboardManage.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import CartPage from './pages/Cart.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AuthGuard from './components/AuthGuard.jsx'

function App() {
  return (
    <StoreProvider>
      <div className="appShell">
        <Routes>
          <Route element={<MainLayout />}>
            {/* Public routes — тек кіру бетіне рұқсат */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Барлық қалған беттер AuthGuard арқылы өтеді */}
            <Route
              path="/"
              element={
                <AuthGuard>
                  <Home />
                </AuthGuard>
              }
            />
            <Route
              path="/products"
              element={
                <AuthGuard>
                  <Store />
                </AuthGuard>
              }
            />
            <Route
              path="/products/:id"
              element={
                <AuthGuard>
                  <ProductDetails />
                </AuthGuard>
              }
            />
            <Route
              path="/about"
              element={
                <AuthGuard>
                  <About />
                </AuthGuard>
              }
            />
            <Route
              path="/contact"
              element={
                <AuthGuard>
                  <Contact />
                </AuthGuard>
              }
            />
            <Route
              path="/cart"
              element={
                <AuthGuard>
                  <CartPage />
                </AuthGuard>
              }
            />
            <Route
              path="/dashboard"
              element={
                <AuthGuard>
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                </AuthGuard>
              }
            >
              <Route index element={<Navigate to="stats" replace />} />
              <Route path="stats" element={<DashboardStats />} />
              <Route
                path="manage"
                element={
                  <ProtectedRoute requireRole="admin">
                    <DashboardManage />
                  </ProtectedRoute>
                }
              />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </StoreProvider>
  )
}

export default App
