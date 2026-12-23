import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'अपेक्षित त्रुटी आली.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Maratha Seva Sangh app render error:', error);
    const msg = String(error?.message || '').toLowerCase();
    if (
      msg.includes('failed to fetch dynamically imported module') ||
      msg.includes('error loading dynamically imported module') ||
      msg.includes('importing a module script failed')
    ) {
      try {
        const last = Number(sessionStorage.getItem('mss_eb_chunk_reload') || 0);
        if (!Number.isFinite(last) || Date.now() - last > 15000) {
          sessionStorage.setItem('mss_eb_chunk_reload', String(Date.now()));
          this.handleRecover();
        }
      } catch {
        // fallback to manual button
      }
    }
  }

  handleRecover = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.allSettled(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.allSettled(keys.map((k) => caches.delete(k)));
      }
    } catch {
      // ignore cleanup failures
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFFBF5] text-[#0F172A] px-4 py-10">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center shadow-lg">
            <img
              src={`${import.meta.env.BASE_URL || '/'}mss-logo.svg`}
              alt="मराठा सेवा संघ"
              className="w-16 h-16 rounded-xl mx-auto mb-4 bg-[#F8D200] border-2 border-[#EA580C] object-contain"
            />
            <h1 className="font-serifDevanagari text-xl font-extrabold text-[#0F172A]">
              मराठा सेवा संघ महाराष्ट्र राज्य
            </h1>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              तात्पुरत्या तांत्रिक कारणामुळे पान लोड होऊ शकले नाही. कृपया खालील बटण दाबून पुन्हा प्रयत्न करा.
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="mt-5 w-full bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold py-3 px-5 rounded-xl text-sm transition-colors cursor-pointer"
            >
              पेज पुन्हा लोड करा
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

if (typeof window !== 'undefined') {
  // Mark app script started so the HTML boot watchdog knows JS executed cleanly
  (window as unknown as { __MSS_BOOT_STARTED__?: boolean }).__MSS_BOOT_STARTED__ = true;

  // Register Service Worker with immediate update check so stale caches never freeze the app
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      const baseUrl = import.meta.env.BASE_URL || '/';
      navigator.serviceWorker
        .register(`${baseUrl}sw.js`, { scope: baseUrl, updateViaCache: 'none' })
        .then((registration) => {
          registration.update().catch(() => {});
        })
        .catch((err) => {
          console.warn('Mahasangh Service Worker registration failed:', err);
        });
    });
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
