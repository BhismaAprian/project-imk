import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { STUDENT_PROFILE, UKT_HISTORY } from '../data/mockData';

export function UktPaymentPage() {
  const { uktPaid, setUktPaid, navigate } = useAcademic();

  return (
    <AppShell breadcrumb="Biaya Pendidikan  /  Tagihan & Histori UKT" title="Biaya Pendidikan (UKT)">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-5">
        <div>
          <h2 className="font-heading text-lg font-bold text-[#111111]">
            Tagihan UKT Semester Gasal 2026/2027
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7280]">
            {STUDENT_PROFILE.uktGroup} • Nominal: {STUDENT_PROFILE.uktNominal} • Prasyarat Wajib Pembukaan Formulir Rencana Studi (FRS)
          </p>
        </div>
        <StatusBadge
          label={uktPaid ? 'Lunas & Terverifikasi' : 'Menunggu Pembayaran'}
          variant={uktPaid ? 'success' : 'error'}
        />
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-6 lg:col-span-6">
          <h3 className="font-heading text-[15px] font-bold text-[#111111]">
            Rincian Pembayaran Terakhir
          </h3>
          <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
            <div className="flex justify-between py-2.5">
              <span className="text-[#6B7280]">Nomor Virtual Account (BTN)</span>
              <span className="font-semibold text-[#111111]">988112410990005</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-[#6B7280]">Tanggal Pembayaran</span>
              <span className="font-semibold text-[#111111]">
                {uktPaid ? '08 Agustus 2026, 09:42 WITA' : 'Belum dibayarkan'}
              </span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-[#6B7280]">Metode Pembayaran</span>
              <span className="font-semibold text-[#111111]">BTN Mobile Banking (Virtual Account)</span>
            </div>
            <div className="flex justify-between py-2.5">
              <span className="text-[#6B7280]">Total Tagihan</span>
              <span className="font-semibold text-[#111111]">{STUDENT_PROFILE.uktNominal}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#EFF6FF] p-6 lg:col-span-6">
          <div>
            <h3 className="font-heading text-[15px] font-bold text-[#1E3A8A]">
              {uktPaid ? 'Prasyarat UKT Terpenuhi' : 'Selesaikan Pembayaran UKT'}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#1E40AF]">
              {uktPaid
                ? 'Pembayaran UKT Anda telah lunas. Lanjutkan ke tahap berikutnya yaitu pengisian Angket IPD/IPM dan Perencanaan SIKAP agar Formulir FRS dapat dibuka.'
                : 'Pembayaran melalui Virtual Account BTN/BNI/Mandiri akan terverifikasi otomatis dalam 5 menit dan langsung membuka kunci prasyarat UKT.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {uktPaid ? (
              <button
                type="button"
                onClick={() => navigate('ipd-list')}
                className="h-12 rounded-lg bg-[#2563EB] px-5 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Lanjut Isi Angket IPD/IPM
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setUktPaid(true)}
                className="h-12 rounded-lg bg-[#2563EB] px-5 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Konfirmasi Pembayaran VA
              </button>
            )}
            <button
              type="button"
              onClick={() => setUktPaid((prev) => !prev)}
              className="h-12 rounded-lg border border-[#BFDBFE] bg-white px-4 text-xs font-semibold text-[#2563EB] hover:bg-[#F9FAFB]"
            >
              {uktPaid ? 'Simulasi: Belum Bayar' : 'Simulasi: Tandai Lunas'}
            </button>
          </div>
        </div>
      </section>

      {/* Payment History */}
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-6">
        <h3 className="font-heading text-[15px] font-bold text-[#111111]">
          Riwayat Pembayaran UKT per Semester
        </h3>
        <div className="flex flex-col divide-y divide-[#F3F4F6]">
          {UKT_HISTORY.map((item, idx) => {
            const paid = idx === 0 ? uktPaid : true;
            return (
              <div
                key={item.semester}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-[13px]"
              >
                <span className="min-w-[240px] font-semibold text-[#111111]">{item.semester}</span>
                <span className="text-[#4B5563]">{item.amount}</span>
                <span className="text-[#6B7280]">{paid ? item.date : '—'}</span>
                <StatusBadge
                  label={paid ? item.status : 'Belum Bayar'}
                  variant={paid ? 'success' : 'error'}
                />
              </div>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
