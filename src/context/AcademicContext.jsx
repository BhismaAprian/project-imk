import { createContext, useContext, useMemo, useState } from 'react';
import { IPD_COURSES, KRS_COURSES } from '../data/mockData';

const AcademicContext = createContext(null);

export function AcademicProvider({ children }) {
  const [activePage, setActivePage] = useState('login');
  const [searchQuery, setSearchQuery] = useState('');

  // Prasyarat KRS (Anti-Dependency Trap State)
  const [uktPaid, setUktPaid] = useState(true);
  const [ipdCompletedIds, setIpdCompletedIds] = useState(['IF2201', 'IF2203']);
  const [activeIpdCourse, setActiveIpdCourse] = useState(IPD_COURSES[3]);
  const [sikapRealisasiSaved, setSikapRealisasiSaved] = useState(true);
  const [sikapPlanned, setSikapPlanned] = useState(false);

  // KRS & Modals
  const [selectedCourseCodes, setSelectedCourseCodes] = useState(['IF2514502', 'IF2514501', 'IF2514503']);
  const [selectedClassMap, setSelectedClassMap] = useState({});
  const [detailCourse, setDetailCourse] = useState(null);
  const [participantsCourse, setParticipantsCourse] = useState(null);

  // MBKM Wizard State
  const [mbkmStep, setMbkmStep] = useState(1);
  const [mbkmSubmitted, setMbkmSubmitted] = useState(false);
  const [mbkmForm, setMbkmForm] = useState({
    program: 'Magang dan Studi Independen Bersertifikat (MSIB) — Batch 7',
    partner: 'PT Dicoding Akademi Indonesia',
    category: 'Mandiri / Jalur Akademik (Target Ekuivalensi 20 SKS)',
    sameAsAdvisor: true,
    advisorNip: '198503152010121003',
    advisorName: 'Ir. Muhammad Ridwan, M.T.',
  });

  const isIpdComplete = ipdCompletedIds.length === IPD_COURSES.length;
  const isKrsUnlocked = uktPaid && isIpdComplete && sikapPlanned;

  const readyCount = useMemo(() => {
    let count = 0;
    if (uktPaid) count += 1;
    if (isIpdComplete) count += 1;
    if (sikapPlanned) count += 1;
    return count;
  }, [uktPaid, isIpdComplete, sikapPlanned]);

  const totalSelectedSks = useMemo(() => {
    return KRS_COURSES.filter((c) => selectedCourseCodes.includes(c.code)).reduce(
      (sum, c) => sum + c.sks,
      0
    );
  }, [selectedCourseCodes]);

  const navigate = (page) => {
    if (page === 'krs' && !isKrsUnlocked) {
      setActivePage('krs-locked');
      return;
    }
    setActivePage(page);
  };

  const toggleCourseSelection = (code) => {
    setSelectedCourseCodes((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  const setCourseClass = (code, classKey) => {
    setSelectedClassMap((prev) => ({ ...prev, [code]: classKey }));
  };

  const completeIpdCourse = (code) => {
    setIpdCompletedIds((prev) => (prev.includes(code) ? prev : [...prev, code]));
  };

  const completeAllIpd = () => {
    setIpdCompletedIds(IPD_COURSES.map((c) => c.code));
  };

  const value = {
    activePage,
    setActivePage,
    navigate,
    searchQuery,
    setSearchQuery,
    uktPaid,
    setUktPaid,
    ipdCompletedIds,
    isIpdComplete,
    activeIpdCourse,
    setActiveIpdCourse,
    completeIpdCourse,
    completeAllIpd,
    sikapRealisasiSaved,
    setSikapRealisasiSaved,
    sikapPlanned,
    setSikapPlanned,
    isKrsUnlocked,
    readyCount,
    selectedCourseCodes,
    toggleCourseSelection,
    selectedClassMap,
    setCourseClass,
    totalSelectedSks,
    detailCourse,
    setDetailCourse,
    participantsCourse,
    setParticipantsCourse,
    mbkmStep,
    setMbkmStep,
    mbkmSubmitted,
    setMbkmSubmitted,
    mbkmForm,
    setMbkmForm,
  };

  return <AcademicContext.Provider value={value}>{children}</AcademicContext.Provider>;
}

export function useAcademic() {
  const ctx = useContext(AcademicContext);
  if (!ctx) throw new Error('useAcademic must be used within AcademicProvider');
  return ctx;
}
