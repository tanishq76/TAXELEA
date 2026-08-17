import { useState, useEffect, useMemo, useCallback } from "react";
import { THEMES } from "./theme/themes.js";
import { ThemeContext } from "./theme/ThemeContext.jsx";
import {
  loadTheme, saveTheme, loadResults, saveResults, loadBookmarks, saveBookmarks,
} from "./lib/storage.js";
import { SUBJECT_PROGRESS_BASE } from "./data/catalog.js";
import { EMBEDDED_TESTS } from "./data/embeddedTests.js";
import { Sidebar } from "./components/layout/Sidebar.jsx";
import { Header } from "./components/layout/Header.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { SectionalMocks } from "./pages/SectionalMocks.jsx";
import { FullTestSeries } from "./pages/FullTestSeries.jsx";
import { PracticeHub } from "./pages/PracticeHub.jsx";
import { PracticeRunner } from "./pages/PracticeRunner.jsx";
import { PerformancePage } from "./pages/PerformancePage.jsx";
import { BookmarksPage } from "./pages/BookmarksPage.jsx";
import { StreakPage } from "./pages/StreakPage.jsx";
import { SettingsPage } from "./pages/SettingsPage.jsx";

export default function TaxeleaApp() {
  const [page, setPage] = useState("dashboard");
  const [activeTest, setActiveTest] = useState(null);
  const [results, setResults] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const [r, b, t] = await Promise.all([loadResults(), loadBookmarks(), loadTheme()]);
      setResults(r);
      setBookmarks(b);
      setTheme(t);
      setLoaded(true);
    })();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      saveTheme(next);
      return next;
    });
  }, []);

  const startPractice = useCallback((key) => {
    if (!EMBEDDED_TESTS[key]) return;
    setActiveTest(key);
    setPage("practice-run");
    setMobileNavOpen(false);
  }, []);

  const handleComplete = useCallback((result) => {
    setResults((prev) => {
      const next = [result, ...prev].slice(0, 50);
      saveResults(next);
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((key, label, subject) => {
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.key === key);
      const next = exists ? prev.filter((b) => b.key !== key) : [...prev, { key, label, subject }];
      saveBookmarks(next);
      return next;
    });
  }, []);

  const stats = useMemo(() => {
    const baseQuestions = 428, baseAcc = 78, baseTests = 32;
    const sessionQuestions = results.reduce((s, r) => s + r.total, 0);
    const sessionCorrect = results.reduce((s, r) => s + r.score, 0);
    const baseCorrect = Math.round(baseQuestions * (baseAcc / 100));
    const questionsSolved = baseQuestions + sessionQuestions;
    const totalCorrect = baseCorrect + sessionCorrect;
    const accuracy = questionsSolved > 0 ? Math.round((totalCorrect / questionsSolved) * 100) : 0;
    const testsAttempted = baseTests + results.length;
    const todayAnswered = results.length > 0 ? Math.min(5, results.length + 3) : 3;

    const subjectProgress = {};
    Object.entries(SUBJECT_PROGRESS_BASE).forEach(([key, base]) => {
      const subjResults = results.filter((r) => r.subject === key);
      const solvedAdd = subjResults.reduce((s, r) => s + r.total, 0);
      const correctAdd = subjResults.reduce((s, r) => s + r.score, 0);
      const baseCorrectSubj = Math.round(base.solved * (base.acc / 100));
      const solved = base.solved + solvedAdd;
      const acc = solved > 0 ? Math.round(((baseCorrectSubj + correctAdd) / solved) * 100) : base.acc;
      subjectProgress[key] = { ...base, solved, acc };
    });

    return {
      questionsSolved, accuracy, testsAttempted, todayAnswered,
      solvedThisWeek: 28 + sessionQuestions, testsThisWeek: 4 + results.length,
      accDelta: results.length > 0 ? `${sessionCorrect >= sessionQuestions/2 ? "+" : ""}${accuracy - baseAcc}% this week` : "+5% this week",
      subjectProgress,
    };
  }, [results]);

  const themeVars = THEMES[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className="w-full h-screen flex text-[var(--text-primary)] overflow-hidden relative"
        style={{ fontFamily: "Inter, system-ui, sans-serif", backgroundColor: themeVars["--bg"], ...themeVars }}
      >
        {mobileNavOpen && (
          <div onClick={() => setMobileNavOpen(false)} className="fixed inset-0 bg-black/60 z-30 lg:hidden" />
        )}
        <div
          className={`fixed lg:static inset-y-0 left-0 z-40 h-full transform transition-transform duration-200 ease-out ${
            mobileNavOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
        >
          <Sidebar
            page={page === "practice-run" ? "practice" : page}
            setPage={(p) => { setPage(p); setMobileNavOpen(false); }}
            onClose={() => setMobileNavOpen(false)}
          />
        </div>
        <div className="flex-1 flex flex-col min-w-0 h-full">
          <Header onMenuClick={() => setMobileNavOpen(true)} />
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {!loaded ? (
            <div className="p-10 text-[var(--text-faint)] text-sm">Loading your progress…</div>
          ) : page === "dashboard" ? (
            <Dashboard setPage={setPage} startPractice={startPractice} results={results} stats={stats} />
          ) : page === "sectional" ? (
            <SectionalMocks startPractice={startPractice} bookmarks={bookmarks.map(b=>b.key)} toggleBookmark={toggleBookmark} />
          ) : page === "full" ? (
            <FullTestSeries startPractice={startPractice} />
          ) : page === "practice" ? (
            <PracticeHub startPractice={startPractice} />
          ) : page === "practice-run" ? (
            <PracticeRunner testKey={activeTest} onExit={() => setPage("dashboard")} onComplete={handleComplete} />
          ) : page === "performance" ? (
            <PerformancePage results={results} stats={stats} />
          ) : page === "bookmarks" ? (
            <BookmarksPage bookmarks={bookmarks} toggleBookmark={toggleBookmark} startPractice={startPractice} />
          ) : page === "streak" ? (
            <StreakPage />
          ) : page === "settings" ? (
            <SettingsPage />
          ) : null}
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
