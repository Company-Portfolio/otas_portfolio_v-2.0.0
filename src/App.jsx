import { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, useLocation, useMatch } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { SEO } from "@/components/SEO"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Home } from "@/pages/Home"
import { About } from "@/pages/About"
import { Services } from "@/pages/Services"
import { Projects } from "@/pages/Projects"
import { Clients } from "@/pages/Clients"
import Contact from "@/pages/Contact"
import { BlogList } from "@/pages/BlogList"
import { BlogDetail } from "@/pages/BlogDetail"

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function DefaultSEO() {
  const about = useMatch("/about")
  const article = useMatch("/blog/:slug")
  return about || article ? null : <SEO />
}

function App() {
  return (
    <Router>
      <Toaster position="bottom-right" reverseOrder={false} />
      <ScrollToTop />
      <DefaultSEO />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 pt-15">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
