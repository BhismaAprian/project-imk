import { AcademicProvider, useAcademic } from './context/AcademicContext';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { DashboardPage } from './pages/DashboardPage';
import { EvaluasiKelasPage } from './pages/EvaluasiKelasPage';
import { IpdFormPage } from './pages/IpdFormPage';
import { IpdListPage } from './pages/IpdListPage';
import { KhsPage } from './pages/KhsPage';
import { KrsLockedPage } from './pages/KrsLockedPage';
import { KrsPickerPage } from './pages/KrsPickerPage';
import { LoginPage } from './pages/LoginPage';
import { MbkmStatusPage } from './pages/MbkmStatusPage';
import { MbkmWizardPage } from './pages/MbkmWizardPage';
import { ProfilePage } from './pages/ProfilePage';
import { RankingPage } from './pages/RankingPage';
import { SchedulePage } from './pages/SchedulePage';
import { SikapPage } from './pages/SikapPage';
import { StatusHistoryPage } from './pages/StatusHistoryPage';
import { TranscriptPage } from './pages/TranscriptPage';
import { UktPaymentPage } from './pages/UktPaymentPage';

function PageRouter() {
  const { activePage } = useAcademic();

  switch (activePage) {
    case 'login':
      return <LoginPage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'ukt':
      return <UktPaymentPage />;
    case 'pengumuman':
      return <AnnouncementsPage />;
    case 'sikap':
      return <SikapPage />;
    case 'ipd-list':
      return <IpdListPage />;
    case 'ipd-form':
      return <IpdFormPage />;
    case 'krs':
      return <KrsPickerPage />;
    case 'krs-locked':
      return <KrsLockedPage />;
    case 'kurikulum':
      return <CurriculumPage />;
    case 'jadwal':
      return <SchedulePage />;
    case 'evaluasi':
      return <EvaluasiKelasPage />;
    case 'ranking':
      return <RankingPage />;
    case 'status-history':
      return <StatusHistoryPage />;
    case 'mbkm':
      return <MbkmWizardPage />;
    case 'mbkm-status':
      return <MbkmStatusPage />;
    case 'khs':
      return <KhsPage />;
    case 'transkrip':
      return <TranscriptPage />;
    case 'profil':
      return <ProfilePage />;
    default:
      return <DashboardPage />;
  }
}

export default function App() {
  return (
    <AcademicProvider>
      <PageRouter />
    </AcademicProvider>
  );
}
