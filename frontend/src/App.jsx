import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';

const PackagesPage = lazy(() => import('./pages/PackagesPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const BookYourDatePage = lazy(() => import('./pages/BookYourDatePage'));

function PageLoader() {
  return (
    <div className="w-full min-h-[60vh] flex items-center justify-center bg-surface">
      <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-secondary animate-pulse">
        SHOTHOUSE WEDDINGS
      </span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/book" element={<BookYourDatePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
