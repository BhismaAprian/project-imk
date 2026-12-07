import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Lock, ShieldCheck, User } from 'lucide-react';
import { Modal } from '../components/Modal';
import { useAcademic } from '../context/AcademicContext';

const FEATURES = [
  'Alur Prasyarat FRS Jelas (UKT, IPD/IPM, SIKAP)',
  'Penyusunan Formulir Rencana Studi Cepat & Anti-Bentrok',
  'Pemantauan Poin SIKAP, Evaluasi Kelas & Transkrip Resmi',
  'Pendaftaran & Konversi MBKM Terhubung Dosen Wali',
];

export function LoginPage() {
  const { setActivePage } = useAcademic();
  const [nim, setNim] = useState('11241099');
  const [password, setPassword] = useState('gerbangitk2026');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('11241099@student.itk.ac.id');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setActivePage('dashboard');
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FAFAFA] lg:flex-row">
      {/* Left Branding Panel */}
      <div className="flex w-full flex-col justify-between bg-[#2563EB] p-10 text-white lg:w-[560px] lg:shrink-0 lg:p-12">
        <div className="flex flex-col gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2">
            <img src="/logo.png" alt="Logo ITK" className="h-12 w-12 object-contain" />
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight">Gerbang ITK</h1>
          <p className="text-[15px] leading-relaxed text-[#EFF6FF]">
            Sistem Informasi Akademik Terintegrasi Institut Teknologi Kalimantan. Akses layanan KRS,
            evaluasi IPD/IPM, SIKAP, dan program MBKM dalam satu pintu yang tenang dan terstruktur.
          </p>
        </div>

        <ul className="my-8 flex flex-col gap-4">
          {FEATURES.map((feat) => (
            <li key={feat} className="flex items-center gap-3 text-sm font-medium">
              <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-white" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-[#BFDBFE]">
          © 2026 Institut Teknologi Kalimantan • Kampus Karang Joang, Balikpapan
        </p>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[460px] flex-col gap-5 rounded-2xl bg-white p-8 sm:p-10"
        >
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#111111]">Masuk ke Akun Anda</h2>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Gunakan kredensial SSO ITK yang terdaftar.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="nim-input" className="text-[13px] font-semibold text-[#374151]">
              NIM / Username SSO
            </label>
            <div className="flex h-14 items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 focus-within:border-[#2563EB]">
              <User className="h-[18px] w-[18px] text-[#6B7280]" />
              <input
                id="nim-input"
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                className="w-full bg-transparent text-[15px] font-medium text-[#111111] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="pass-input" className="text-[13px] font-semibold text-[#374151]">
              Kata Sandi SSO
            </label>
            <div className="flex h-14 items-center justify-between gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 focus-within:border-[#2563EB]">
              <div className="flex flex-1 items-center gap-2.5">
                <Lock className="h-[18px] w-[18px] text-[#6B7280]" />
                <input
                  id="pass-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-[15px] font-medium text-[#111111] focus:outline-none"
                  required
                />
              </div>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="flex min-h-[44px] items-center gap-1 text-[13px] font-semibold text-[#2563EB]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{showPassword ? 'Sembunyikan' : 'Tampilkan'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[13px] font-medium text-[#4B5563]">
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#2563EB]" />
              <span>Ingat sesi masuk saya</span>
            </label>
            <button
              type="button"
              onClick={() => {
                setResetSent(false);
                setForgotOpen(true);
              }}
              className="min-h-[44px] text-[13px] font-semibold text-[#2563EB] hover:underline"
            >
              Lupa Kata Sandi?
            </button>
          </div>

          <button
            type="submit"
            className="h-14 w-full rounded-lg bg-[#2563EB] font-heading text-base font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Masuk ke Gerbang ITK
          </button>

          <div className="flex items-center gap-2.5 rounded-[10px] bg-[#EFF6FF] px-3.5 py-3 text-xs text-[#1E40AF]">
            <ShieldCheck className="h-[18px] w-[18px] shrink-0 text-[#2563EB]" />
            <span>Kendala SSO? Hubungi Helpdesk TIK ITK (helpdesk@itk.ac.id)</span>
          </div>
        </form>
      </div>

      {/* Modal 1A: Bantuan & Reset SSO */}
      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Atur Ulang Kata Sandi SSO"
        maxWidth="max-w-[520px]"
      >
        <div className="flex flex-col gap-4">
          <p className="text-[13px] leading-relaxed text-[#4B5563]">
            Masukkan email institusi ITK (<span className="font-semibold">@student.itk.ac.id</span>)
            untuk menerima tautan verifikasi pengaturan ulang kata sandi.
          </p>
          <input
            type="email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            className="h-[52px] w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none"
          />
          {resetSent && (
            <p className="rounded-lg bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#008A2E]">
              Tautan pemulihan berhasil dikirim ke {resetEmail}.
            </p>
          )}
          <button
            type="button"
            onClick={() => setResetSent(true)}
            className="h-12 w-full rounded-lg bg-[#2563EB] font-heading text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Kirim Tautan Pemulihan
          </button>
        </div>
      </Modal>
    </div>
  );
}
