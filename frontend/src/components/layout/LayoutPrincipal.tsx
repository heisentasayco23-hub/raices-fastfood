import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './Navbar';
import Footer from './Footer';
import BottomNav from './BottomNav';
import PageTransition from './PageTransition';

export default function LayoutPrincipal() {
  const location = useLocation();
  const esInicio = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-crema">
      <Navbar />
      <main className={`flex-1 pb-16 lg:pb-0 ${esInicio ? '' : 'pt-20 lg:pt-24'}`}>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <BottomNav />

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#3E2614',
            color: '#FFE8AA',
            fontWeight: 600,
          },
        }}
      />
    </div>
  );
}
