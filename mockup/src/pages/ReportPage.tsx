import { useNavigate } from 'react-router-dom';
import { ReportModal } from '@/components/ReportModal';

export function ReportPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <ReportModal open onClose={() => navigate('/')} />
    </div>
  );
}
