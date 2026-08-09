import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ScanLine, FileText, CheckCircle2, Ruler, Type, AlignLeft, Heading, Hash,
  Image, Table, ListChecks, BookMarked, Loader2,
} from 'lucide-react';
import { useReview } from '@/state/ReviewContext';
import { classNames } from '@/lib/ui';

interface ScanStep {
  id: string;
  label: string;
  icon: typeof Ruler;
  detail: string;
}

const STEPS: ScanStep[] = [
  { id: 'parse', label: 'Phân tích cấu trúc tài liệu', icon: FileText, detail: 'Đọc các mục, tiêu đề, và bố cục trang' },
  { id: 'margins', label: 'Kiểm tra lề trang', icon: Ruler, detail: 'Đo lề trên, dưới, trái, phải' },
  { id: 'fonts', label: 'Xác minh phông & cỡ chữ', icon: Type, detail: 'Phông nội dung và tiêu đề theo quy chuẩn' },
  { id: 'spacing', label: 'Kiểm tra giãn dòng', icon: AlignLeft, detail: 'Giãn cách đoạn và chiều cao dòng theo kiểu' },
  { id: 'headings', label: 'Phân tích tiêu đề', icon: Heading, detail: 'Lược đồ đánh số, cấp, và viết hoa' },
  { id: 'pagination', label: 'Xác thực đánh số trang', icon: Hash, detail: 'Định dạng phân trang phần đầu và phần thân' },
  { id: 'captions', label: 'Kiểm tra chú thích & bảng', icon: Table, detail: 'Định dạng và vị trí chú thích hình/bảng' },
  { id: 'figures', label: 'Xem xét hình ảnh', icon: Image, detail: 'Đối tượng ảnh, vị trí, và ghi nhãn' },
  { id: 'sections', label: 'Kiểm toán mục bắt buộc', icon: BookMarked, detail: 'Tóm tắt, tuyên bố, mục lục, tài liệu tham khảo' },
  { id: 'compile', label: 'Lập báo cáo tuân thủ', icon: ListChecks, detail: 'Chấm điểm phát hiện và xếp theo mức độ' },
];

export function ScanningPage() {
  const navigate = useNavigate();
  const { config, runScan } = useReview();
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<boolean[]>(STEPS.map(() => false));
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    let i = 0;
    const tick = () => {
      setActive(i);
      setDone((d) => d.map((v, idx) => (idx < i ? true : v)));
      i += 1;
      if (i < STEPS.length) {
        window.setTimeout(tick, 380 + Math.random() * 220);
      } else {
        setDone(STEPS.map(() => true));
        setActive(STEPS.length);
        window.setTimeout(() => {
          runScan();
          navigate('/report');
        }, 700);
      }
    };
    window.setTimeout(tick, 500);
  }, [runScan, navigate]);

  const progress = Math.round((done.filter(Boolean).length / STEPS.length) * 100);

  return (
    <div className="animate-fade-in">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-10">
          <div className="relative inline-flex items-center justify-center mb-5">
            <span className="absolute h-20 w-20 rounded-full bg-brand-400/30 animate-pulse-ring" />
            <span className="absolute h-20 w-20 rounded-full bg-brand-400/20 animate-pulse-ring" style={{ animationDelay: '0.6s' }} />
            <div className="relative h-20 w-20 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lift">
              <ScanLine className="h-9 w-9 text-white" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 tracking-tight">Đang quét khóa luận của bạn</h1>
          <p className="mt-2 text-ink-600">
            Xác thực <span className="font-semibold text-ink-800">{config?.fileName}</span> theo quy chuẩn{' '}
            <span className="font-semibold text-ink-800">{config?.programmeLabel}</span> · {config?.year}
          </p>
        </div>

        {/* Progress bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-ink-500 uppercase tracking-wide">Tiến độ</span>
            <span className="text-sm font-bold text-brand-600 tabular-nums">{progress}%</span>
          </div>
          <div className="h-2 w-full bg-ink-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {STEPS.map((step, idx) => {
            const isDone = done[idx];
            const isActive = active === idx;
            return (
              <div
                key={step.id}
                className={classNames(
                  'flex items-center gap-3.5 rounded-xl border px-4 py-3.5 transition-all duration-300',
                  isDone ? 'border-accent-200 bg-accent-50/60' : isActive ? 'border-brand-300 bg-brand-50 shadow-card' : 'border-ink-200 bg-white opacity-70'
                )}
              >
                <div
                  className={classNames(
                    'h-9 w-9 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                    isDone ? 'bg-accent-500 text-white' : isActive ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-400'
                  )}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : isActive ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className={classNames('text-sm font-semibold truncate', isDone ? 'text-accent-800' : isActive ? 'text-brand-800' : 'text-ink-600')}>
                    {step.label}
                  </div>
                  <div className="text-xs text-ink-500 truncate mt-0.5">{step.detail}</div>
                </div>
                {isDone && <span className="text-[10px] font-bold uppercase text-accent-600">Xong</span>}
                {isActive && <span className="text-[10px] font-bold uppercase text-brand-600">Đang quét</span>}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-ink-400 mt-8">Xử lý mô phỏng — không tài liệu nào được tải lên hay phân tích phía máy chủ.</p>
      </div>
    </div>
  );
}
