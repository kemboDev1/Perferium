import { MotionConfig } from 'framer-motion'
import { AppProvider, useApp } from './context/AppContext'
import { SnowCanvas } from './components/SnowCanvas'
import { DesktopRail } from './components/DesktopRail'
import { Navbar } from './components/Navbar'
import { AppSidebar } from './components/AppSidebar'
import { Hero } from './components/Hero'
import { MarqueeStrip } from './components/MarqueeStrip'
import { Collections } from './components/Collections'
import { Catalog } from './components/Catalog'
import { Spotlight } from './components/Spotlight'
import { StorySection } from './components/StorySection'
import { Footer } from './components/Footer'
import { FavoritesDrawer } from './components/FavoritesDrawer'
import { CartDrawer } from './components/CartDrawer'
import { QuickViewModal } from './components/QuickViewModal'
import { AdminLoginModal } from './components/AdminLoginModal'
import { AdminDashboard } from './components/AdminDashboard'
import { ToastContainer } from './components/ToastContainer'

function AppContent() {
  const { activeView, isAdminAuth } = useApp()

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SnowCanvas />

      {activeView === 'admin' && isAdminAuth ? (
        <AdminDashboard />
      ) : (
        <>
          <DesktopRail />
          <div className="lg:pl-[72px]">
            <Navbar />
            <main>
              <Hero />
              <MarqueeStrip />
              <Collections />
              <Catalog />
              <Spotlight />
              <StorySection />
            </main>
            <Footer />
          </div>
        </>
      )}

      {/* Global Slide-over Drawers & Modals */}
      <AppSidebar />
      <FavoritesDrawer />
      <CartDrawer />
      <QuickViewModal />
      <AdminLoginModal />
      <ToastContainer />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppContent />
      </AppProvider>
    </MotionConfig>
  )
}
