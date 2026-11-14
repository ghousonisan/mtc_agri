import { useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import About from './pages/About'
import Faculty from './pages/Faculty'
import Program from './pages/Program'
import Admission from './pages/Admission'
import AcademicCalendar from './pages/AcademicCalendar'
import ExamCell from './pages/ExamCell'
import Scholarships from './pages/Scholarships'
import Placement from './pages/Placement'
import ELearning from './pages/ELearning'
import Department from './pages/Department'
import Facilities from './pages/Facilities'
import Farm from './pages/Farm'
import News from './pages/News'
import Gallery from './pages/Gallery'
import Album from './pages/Album'
import Tours from './pages/Tours'
import Committees from './pages/Committees'
import Iqac from './pages/Iqac'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import ApplyProvider from './components/ApplyModal'
import useScrollReveal from './hooks/useScrollReveal'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const SITE_URL = 'https://www.motherterasaagricollege.com'

// Keeps the canonical <link> in <head> pointing at the current page's preferred URL.
function useCanonical(pathname) {
  useEffect(() => {
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''))
  }, [pathname])
}

function Layout() {
  const { pathname } = useLocation()
  useScrollReveal(pathname)
  useCanonical(pathname)

  return (
    <>
      <ScrollToTop />
      <Header />
      <main key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

const PAGES = {
  '/about': <About />,
  '/our-team': <Faculty />,
  '/academics/bsc-agriculture': <Program program="agriculture" />,
  '/academics/bsc-horticulture': <Program program="horticulture" />,
  '/academics/admission-procedure': <Admission />,
  '/academics/academic-calendar': <AcademicCalendar />,
  '/academics/examination-cell': <ExamCell />,
  '/academics/scholarships': <Scholarships />,
  '/academics/placement': <Placement />,
  '/academics/e-learning': <ELearning />,
  '/departments/crop-management': <Department department="crop-management" />,
  '/departments/crop-improvement': <Department department="crop-improvement" />,
  '/departments/horticulture': <Department department="horticulture" />,
  '/departments/crop-protection': <Department department="crop-protection" />,
  '/departments/social-sciences': <Department department="social-sciences" />,
  '/life/facilities': <Facilities />,
  '/life/farm': <Farm />,
  '/life/news-events': <News />,
  '/life/gallery': <Gallery />,
  '/life/gallery/:slug': <Album />,
  '/life/tours': <Tours />,
  '/accreditations/committees': <Committees />,
  '/accreditations/iqac': <Iqac />,
  '/contact': <Contact />,
  '/terms': <Legal page="terms" />,
  '/privacy': <Legal page="privacy" />,
  '/refund-policy': <Legal page="refund" />,
  '/cancellation-policy': <Legal page="cancellation" />,
}

export default function App() {
  return (
    <BrowserRouter>
      <ApplyProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            {Object.entries(PAGES).map(([path, page]) => (
              <Route key={path} path={path} element={page} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ApplyProvider>
    </BrowserRouter>
  )
}
