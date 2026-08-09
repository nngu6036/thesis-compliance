import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ReviewProvider, useReview } from '@/state/ReviewContext';
import { Footer } from '@/components/Shell';
import { LandingPage } from '@/pages/LandingPage';
import { ScanningPage } from '@/pages/ScanningPage';
import { ReportPage } from '@/pages/ReportPage';

function RequireConfig({ children }: { children: React.ReactNode }) {
  const { config } = useReview();
  if (!config) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function RequireScan({ children }: { children: React.ReactNode }) {
  const { config, current } = useReview();
  if (!config) return <Navigate to="/" replace />;
  if (!current) return <Navigate to="/scanning" replace />;
  return <>{children}</>;
}

function Shell() {
  return (
    <div className="min-h-screen flex flex-col bg-ink-50">
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/scanning" element={<RequireConfig><ScanningPage /></RequireConfig>} />
          <Route path="/report" element={<RequireScan><ReportPage /></RequireScan>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ReviewProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </ReviewProvider>
  );
}
