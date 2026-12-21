import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import { useScrollManagement } from '../hooks/useScrollTop';

export default function MainLayout({ children }) {
  useScrollManagement();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="w-full pt-20 bg-surface flex-1">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}
