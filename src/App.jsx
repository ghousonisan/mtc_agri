import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
const About = lazy(() => import('./pages/About'))
const Faculty = lazy(() => import('./pages/Faculty'))
const Program = lazy(() => import('./pages/Program'))
const Admission = lazy(() => import('./pages/Admission'))
const AcademicCalendar = lazy(() => import('./pages/AcademicCalendar'))
const ExamCell = lazy(() => import('./pages/ExamCell'))
const Scholarships = lazy(() => import('./pages/Scholarships'))
const Placement = lazy(() => import('./pages/Placement'))
const ELearning = lazy(() => import('./pages/ELearning'))
const Department = lazy(() => import('./pages/Department'))
const Facilities = lazy(() => import('./pages/Facilities'))
const Farm = lazy(() => import('./pages/Farm'))
const News = lazy(() => import('./pages/News'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Album = lazy(() => import('./pages/Album'))
const Tours = lazy(() => import('./pages/Tours'))
const Committees = lazy(() => import('./pages/Committees'))
const Iqac = lazy(() => import('./pages/Iqac'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
import ApplyProvider from './components/ApplyModal'
import useScrollReveal from './hooks/useScrollReveal'
import { SEO, albumSeo } from './data/seo'
import { ALBUMS } from './data/gallery'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const SITE_URL = 'https://www.motherterasaagricollege.com'

// Keeps the canonical <link>, <title> and meta description in <head> in step with the current page.
function useCanonical(pathname) {
  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const slug = path.startsWith('/life/gallery/') ? path.split('/')[3] : null
    const album = slug && ALBUMS.find((a) => a.slug === slug)
    const meta = SEO[path] || (album && albumSeo(album.label))
    if (meta) {
      document.title = meta.title
      let desc = document.head.querySelector('meta[name="description"]')
      if (!desc) {
        desc = document.createElement('meta')
        desc.name = 'description'
        document.head.appendChild(desc)
      }
      desc.content = meta.description
    }
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''))
    // Tell Google Tag Manager about this in-app page change (the browser doesn't reload on navigation).
    window.dataLayer?.push({ event: 'virtual_pageview', page_path: path, page_title: document.title })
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
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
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
