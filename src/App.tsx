import { useEffect, useState, lazy, Suspense } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';

// Lazy load pages for better performance
const LandingPage = lazy(() => import('./pages/LandingPage').then(m => ({ default: m.LandingPage })));
const AuthPage = lazy(() => import('./pages/AuthPage').then(m => ({ default: m.AuthPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const ScannerPage = lazy(() => import('./pages/ScannerPage').then(m => ({ default: m.ScannerPage })));
const WalletPage = lazy(() => import('./pages/WalletPage').then(m => ({ default: m.WalletPage })));

type Page = 'home' | 'auth' | 'dashboard' | 'scanner' | 'wallet';
type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';

  const stored = window.localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') return stored;

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  return 'light';
};

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo(0, 0);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const renderPage = () => {
    const LoadingSpinner = () => (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-green-400">Loading...</p>
        </div>
      </div>
    );

    switch (currentPage) {
      case 'home':
        return <Suspense fallback={<LoadingSpinner />}><LandingPage onNavigate={handleNavigate} /></Suspense>;
      case 'auth':
        return <Suspense fallback={<LoadingSpinner />}><AuthPage onNavigate={handleNavigate} /></Suspense>;
      case 'dashboard':
        return <Suspense fallback={<LoadingSpinner />}><DashboardPage onNavigate={handleNavigate} /></Suspense>;
      case 'scanner':
        return <Suspense fallback={<LoadingSpinner />}><ScannerPage onNavigate={handleNavigate} /></Suspense>;
      case 'wallet':
        return <Suspense fallback={<LoadingSpinner />}><WalletPage onNavigate={handleNavigate} /></Suspense>;
      default:
        return <Suspense fallback={<LoadingSpinner />}><LandingPage onNavigate={handleNavigate} /></Suspense>;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-black text-gray-100 dark:bg-black dark:text-gray-100 transition-colors duration-300">
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        {renderPage()}
      </div>
    </AuthProvider>
  );
}

export default App;
