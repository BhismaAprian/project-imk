import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';

const QUESTIONS = [
  '1. Kejelasan penyampaian materi perkuliahan & RPS di awal semester',
  '2. Ketepatan waktu kehadiran dosen dan efektivitas diskusi kelas',
  '3. Objektivitas penilaian tugas, UTS, UAS, dan umpan balik',
];

const SCALE_LABELS = [
  '1 - Sangat Kurang',
  '2 - Kurang',
  '3 - Cukup',
  '4 - Baik',
  '5 - Sangat Baik',
];

export function IpdFormPage() {
  const { activeIpdCourse, completeIpdCourse, navigate } = useAcademic();
  const [answers, setAnswers] = useState([5, 4, 5]);
  const [feedback, setFeedback] = useState('');

  const handleSelect = (qIndex, value) => {
    setAnswers((prev) => prev.map((v, i) => (i === qIndex ? value : v)));
  };

  const handleSave = () => {
    completeIpdCourse(activeIpdCourse.code);
    navigate('ipd-list');
  };

  return (
    <AppShell
      breadcrumb="Beranda  /  Angket IPD & IPM  /  Form Kuesioner"
      title="Kuesioner Evaluasi Dosen"
    >
      <div className="flex flex-col gap-5 rounded-2xl bg-white p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-[17px] font-bold text-[#111111]">
              {activeIpdCourse.code} — {activeIpdCourse.name}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6B7280]">
              Dosen: {activeIpdCourse.lecturer} • Identitas Anda dirahasiakan
            </p>
          </div>
          <StatusBadge label="Pertanyaan 1–3 dari 3" variant="info" />
        </div>

        <div className="flex flex-col gap-5">
          {QUESTIONS.map((qText, qIdx) => (
            <div key={qText} className="flex flex-col gap-2.5">
              <p className="text-[13px] font-semibold text-[#111111]">{qText}</p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                {SCALE_LABELS.map((label, sIdx) => {
                  const val = sIdx + 1;
                  const selected = answers[qIdx] === val;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => handleSelect(qIdx, val)}
                      className={`h-12 rounded-lg border px-3 text-xs transition-colors ${
                        selected
                          ? 'border-[#2563EB] bg-[#EFF6FF] font-semibold text-[#2563EB]'
                          : 'border-[#E5E7EB] bg-[#F9FAFB] font-medium text-[#4B5563] hover:bg-[#F3F4F6]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-semibold text-[#374151]">
            Saran & Masukan Konstruktif (Opsional)
          </label>
          <textarea
            rows={3}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tuliskan masukan Anda mengenai metode pembelajaran atau materi..."
            className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('ipd-list')}
            className="flex h-12 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Daftar MK</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="h-12 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Simpan Evaluasi & Lanjut
          </button>
        </div>
      </div>
    </AppShell>
  );
}
