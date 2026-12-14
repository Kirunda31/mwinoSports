import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { AdminLayout } from './components/AdminLayout.jsx'
import { AuthProvider } from './components/AuthProvider.jsx'
import { Container } from './components/Container.jsx'
import { Footer } from './components/Footer.jsx'
import { Navbar } from './components/Navbar.jsx'
import { ProtectedRoute } from './components/ProtectedRoute.jsx'
import Contact from './pages/Contact.jsx'
import Events from './pages/Events.jsx'
import Gallery from './pages/Gallery.jsx'
import Home from './pages/Home.jsx'
import News from './pages/News.jsx'
import NewsPost from './pages/NewsPost.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import Enquiries from './pages/admin/Enquiries.jsx'
import EventsManager from './pages/admin/EventsManager.jsx'
import GalleryManager from './pages/admin/GalleryManager.jsx'
import ImpactManager from './pages/admin/ImpactManager.jsx'
import Login from './pages/admin/Login.jsx'
import { NewsEditor, NewsManager } from './pages/admin/NewsManager.jsx'

function NotFound() {
  return <main className="flex min-h-[55vh] items-center py-16"><Container><h1 className="font-display text-4xl font-bold text-brand-black">Page not found</h1><p className="mt-3 text-muted-dark">That page is not here. Let’s get you back on track.</p><Link className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-red" to="/">Go to the home page</Link></Container></main>
}

function SiteRoutes() {
  const location = useLocation()
  const isAdminPath = location.pathname.startsWith('/admin')
  return <div className="flex min-h-screen flex-col bg-brand-white text-brand-black">
    {!isAdminPath && <><a href="#main-content" className="skip-link">Skip to content</a><Navbar /></>}
    <div id="main-content" className="flex-1">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:slug" element={<NewsPost />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/news" element={<NewsManager />} />
            <Route path="/admin/news/new" element={<NewsEditor />} />
            <Route path="/admin/news/:id/edit" element={<NewsEditor />} />
            <Route path="/admin/gallery" element={<GalleryManager />} />
            <Route path="/admin/events" element={<EventsManager />} />
            <Route path="/admin/impact" element={<ImpactManager />} />
            <Route path="/admin/enquiries" element={<Enquiries />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
    {!isAdminPath && <Footer />}
  </div>
}

export default function App() {
  return <AuthProvider><SiteRoutes /></AuthProvider>
}
