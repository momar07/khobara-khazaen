import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import { AppProvider, useApp } from './context/AppContext'
import './i18n/index.js'

import Home            from './pages/Home'
import ProductsPage    from './pages/Products'
import AboutPage       from './pages/About'
import ServicesPage    from './pages/Services'
import ContactPage     from './pages/Contact'
import LoginPage       from './pages/Login'
import DashboardLayout from './pages/Dashboard/DashboardLayout'
import Overview        from './pages/Dashboard/Overview'
import ManageProducts  from './pages/Dashboard/ManageProducts'
import ManageAds       from './pages/Dashboard/ManageAds'
import Settings        from './pages/Dashboard/Settings'

const ProtectedRoute = ({ children }) => {
  const { isAuth } = useApp()
  return isAuth ? children : <Navigate to="/login" replace />
}

function AppRoutes() {
  const { lang } = useApp()
  const isRTL = lang === 'ar'

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} lang={lang} className="min-h-screen">
      <Router>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about"    element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact"  element={<ContactPage />} />
          <Route path="/login"    element={<LoginPage />} />

          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index              element={<Overview />} />
            <Route path="products"   element={<ManageProducts />} />
            <Route path="ads"        element={<ManageAds />} />
            <Route path="settings"   element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      <Toaster position="top-center" toastOptions={{
        style: { fontFamily: 'Cairo, sans-serif', background:'#1a1a1a', color:'#C8973A', border:'1px solid #C8973A' }
      }}/>
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </HelmetProvider>
  )
}
