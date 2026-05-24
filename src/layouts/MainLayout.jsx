import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { useStore } from '../hooks/useStore.js'

export default function MainLayout() {
  const { totalProducts, totalValue } = useStore()

  return (
    <div className="page">
      <Header totalProducts={totalProducts} totalValue={totalValue} />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

