import Navbar from './Navbar'
import Footer from './Footer'

export default function PageLayout({ children }) {
  return (
    <div className="bg-[#1a1a1a] min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
