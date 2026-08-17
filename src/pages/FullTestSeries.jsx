import { ArrowRight, Play } from "lucide-react";
import { Card } from "../components/ui/Card.jsx";
import { FULL_MOCK_PROVIDERS, OTHER_EXAMS_COUNT } from "../data/catalog.js";
import { EMBEDDED_TESTS } from "../data/embeddedTests.js";

export function FullTestSeries({ startPractice }) {
  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">Full Test Series</h1>
        <p className="text-[var(--text-faint)] text-sm mt-1">Complete multi-subject mocks, organized by provider — 2,055 SSC CGL mocks + 142 other-exam mocks.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {FULL_MOCK_PROVIDERS.map((p) => (
          <Card key={p.key} className="p-5">
            <div className="text-[var(--text-primary)] font-semibold text-sm mb-1">{p.label}</div>
            <div className="text-2xl font-bold text-[var(--text-primary)] mb-1">{p.count}</div>
            <div className="text-xs text-[var(--text-faint)] mb-4">full-length SSC CGL mocks</div>
            <button
              onClick={() => startPractice("full-mock-demo")}
              className="w-full flex items-center justify-center gap-2 border border-[var(--border-strong)] hover:bg-[var(--hover-bg)] text-[var(--text-primary)] text-xs font-medium rounded-lg py-2"
            >
              Browse <ArrowRight size={13} />
            </button>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <div className="flex items-center justify-between mb-1">
          <div className="text-[var(--text-primary)] font-semibold text-sm">Other Exams</div>
          <span className="text-xs text-[var(--text-faint)]">{OTHER_EXAMS_COUNT} mocks</span>
        </div>
        <p className="text-xs text-[var(--text-faint)] mb-3">SSC CHSL, CPO, Stenographer, Selection Post, RRB/NTPC and more.</p>
      </Card>
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[var(--text-primary)] font-semibold text-sm">Try a Real Full Mock</div>
        </div>
        <div className="flex items-center justify-between bg-[var(--elevated-bg)] border border-[var(--border)] rounded-lg px-4 py-3.5">
          <div>
            <div className="text-sm text-[var(--text-secondary)] font-medium">{EMBEDDED_TESTS["full-mock-demo"].title}</div>
            <div className="text-[11px] text-[var(--text-faint)] mt-0.5">{EMBEDDED_TESTS["full-mock-demo"].provider} · {EMBEDDED_TESTS["full-mock-demo"].questions.length} questions · All subjects</div>
          </div>
          <button onClick={() => startPractice("full-mock-demo")} className="flex items-center gap-1.5 bg-red-700 hover:bg-red-600 text-white text-xs font-medium rounded-lg px-3.5 py-2">
            <Play size={12} /> Start Mock
          </button>
        </div>
      </Card>
    </div>
  );
}
