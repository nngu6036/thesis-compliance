import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Calendar, CheckCircle2, FileCheck2,
  FileText, GraduationCap, Languages, ScanLine, UploadCloud, X,
} from 'lucide-react';
import { Button, Card, Select } from '@/components/ui';
import type { SelectOption } from '@/components/ui/Select';
import { PROGRAMMES, THESIS_TYPES, LANGUAGES, getRegulations } from '@/data/regulations';
import { THESIS_FILE } from '@/data/thesis';
import { useReview } from '@/state/ReviewContext';
import type { ScanConfig } from '@/types';

export function LandingPage() {
  const navigate = useNavigate();
  const { setConfig, current } = useReview();

  const [programme, setProgramme] = useState('msc-cs');
  const [thesisType, setThesisType] = useState('master');
  const [language, setLanguage] = useState('en');
  const [year, setYear] = useState('2024');
  const [uploaded, setUploaded] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const programmeObj = PROGRAMMES.find((p) => p.id === programme)!;
  const regulations = useMemo(() => getRegulations(programme, year), [programme, year]);

  const programmeOptions: SelectOption[] = PROGRAMMES.map((p) => ({
    value: p.id,
    label: p.label,
    description: p.description,
  }));
  const typeOptions: SelectOption[] = THESIS_TYPES
    .filter((t) => programmeObj.thesisTypes.includes(t.label))
    .map((t) => ({ value: t.id, label: t.label }));
  const langOptions: SelectOption[] = LANGUAGES
    .filter((l) => programmeObj.languages.includes(l.label))
    .map((l) => ({ value: l.id, label: l.label }));
  const yearOptions: SelectOption[] = programmeObj.years.map((y) => ({ value: y, label: y }));

  function handleProgrammeChange(value: string) {
    setProgramme(value);
    const nextProgramme = PROGRAMMES.find((p) => p.id === value)!;

    if (!nextProgramme.thesisTypes.includes(THESIS_TYPES.find((t) => t.id === thesisType)?.label ?? '')) {
      setThesisType(THESIS_TYPES.find((t) => t.label === nextProgramme.thesisTypes[0])?.id ?? thesisType);
    }
    if (!nextProgramme.languages.includes(LANGUAGES.find((l) => l.id === language)?.label ?? '')) {
      setLanguage(LANGUAGES.find((l) => l.label === nextProgramme.languages[0])?.id ?? language);
    }
    if (!nextProgramme.years.includes(year)) setYear(nextProgramme.years[0]);
  }

  function handleStart() {
    const config: ScanConfig = {
      programme,
      programmeLabel: programmeObj.label,
      thesisType: THESIS_TYPES.find((t) => t.id === thesisType)?.label ?? thesisType,
      language: LANGUAGES.find((l) => l.id === language)?.label ?? language,
      year,
      fileName: THESIS_FILE.fileName,
      fileSize: THESIS_FILE.fileSize,
    };
    setConfig(config);
    navigate('/scanning');
  }

  return (
    <div className="animate-fade-in">
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-7 text-center">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
              Hanoi Medical University
            </p>
            <p className="mt-1 text-sm font-semibold text-ink-600">Trường Đại học Y Hà Nội</p>
          </div>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <ScanLine className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
            Kiểm tra định dạng khóa luận
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            Chọn quy chuẩn và tải lên tệp Word để tạo báo cáo.
          </p>
        </div>

        {current && (
          <button
            type="button"
            onClick={() => navigate('/report')}
            className="mb-4 flex w-full items-center gap-3 rounded-xl border border-accent-200 bg-accent-50 px-4 py-3 text-left transition-colors hover:bg-accent-100/70"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-600" />
            <span className="flex-1 text-sm font-semibold text-accent-800">Báo cáo gần nhất đã sẵn sàng</span>
            <span className="text-xs font-bold text-accent-700">Xem báo cáo</span>
          </button>
        )}

        <Card padding="lg" className="border-ink-200 shadow-card">
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Khoa"
              icon={<GraduationCap className="h-4 w-4" />}
              value={programme}
              options={programmeOptions}
              onChange={handleProgrammeChange}
            />
            <Select
              label="Loại khóa luận"
              icon={<FileText className="h-4 w-4" />}
              value={thesisType}
              options={typeOptions}
              onChange={setThesisType}
            />
            <Select
              label="Ngôn ngữ"
              icon={<Languages className="h-4 w-4" />}
              value={language}
              options={langOptions}
              onChange={setLanguage}
            />
            <Select
              label="Năm quy chuẩn"
              icon={<Calendar className="h-4 w-4" />}
              value={year}
              options={yearOptions}
              onChange={setYear}
            />
          </div>

          <div className="my-5">
            {!uploaded ? (
              <button
                type="button"
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragOver(false);
                  setUploaded(true);
                }}
                onClick={() => setUploaded(true)}
                className={`w-full rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all focus-ring ${
                  dragOver
                    ? 'border-brand-400 bg-brand-50'
                    : 'border-ink-200 hover:border-brand-300 hover:bg-brand-50/40'
                }`}
              >
                <UploadCloud className="mx-auto h-8 w-8 text-brand-600" />
                <span className="mt-3 block text-sm font-bold text-ink-800">
                  Thả tệp .docx hoặc nhấp để chọn
                </span>
                <span className="mt-1 block text-xs text-ink-500">Tối đa 20 MB</span>
              </button>
            ) : (
              <div className="flex items-center gap-3 rounded-2xl border border-accent-200 bg-accent-50 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-accent-600">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink-900">{THESIS_FILE.fileName}</p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    {THESIS_FILE.fileSize} · {THESIS_FILE.pageCount} trang
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setUploaded(false)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-400 hover:bg-white hover:text-ink-700 focus-ring"
                  aria-label="Xóa tệp"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="mb-5 rounded-xl border border-ink-100 bg-ink-50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-brand-500" />
              <span className="text-xs font-bold text-ink-700">
                {programmeObj.label} · {year}
              </span>
              <span className="ml-auto text-[11px] font-semibold text-ink-400">
                {regulations.rules.length} quy tắc
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Lề trang', value: regulations.summary.margins },
                { label: 'Phông', value: regulations.summary.font },
                { label: 'Giãn dòng', value: regulations.summary.lineSpacing },
                { label: 'Số trang', value: regulations.summary.pageNumbers },
              ].map((item) => (
                <div key={item.label}>
                  <span className="text-[10px] font-bold uppercase text-ink-400">{item.label}</span>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug text-ink-600">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <Button
            size="lg"
            fullWidth
            disabled={!uploaded}
            onClick={handleStart}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Tạo báo cáo tuân thủ
          </Button>
        </Card>
      </section>
    </div>
  );
}
