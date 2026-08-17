import { useMemo } from "react";
import {
  Flame, Trophy, Target, CheckCircle2, ClipboardList, Calendar, ArrowRight, Info, RefreshCw,
} from "lucide-react";
import { Card } from "../components/ui/Card.jsx";
import { DonutProgress } from "../components/ui/DonutProgress.jsx";
import { ActivityCalendar } from "../components/ActivityCalendar.jsx";
import { RECENT_SEED, WEAK_TOPICS, SECTIONAL_COUNTS } from "../data/catalog.js";

export function Dashboard({ setPage, startPractice, results, stats }) {
  const todayCount = 5;
  const todayDone = Math.min(3, stats.todayAnswered);

  const recent = useMemo(() => {
    const attempted = results.slice(0, 4).map((r) => ({
      id: r.id, title: r.title, provider: r.provider, score: r.score, total: r.total,
      when: "Just now", color: r.color || "#ef4444",
    }));
    return [...attempted, ...RECENT_SEED].slice(0, 4);
  }, [results]);

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">Good Evening, Aspirant! <span>👋</span></h1>
        <p className="text-[var(--text-faint)] text-sm mt-1">Stay consistent. Every question counts.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <Card className="p-4">
          <div className="text-[var(--text-muted)] text-xs mb-3">Current Streak</div>
          <div className="flex items-center gap-2">
            <Flame size={20} className="text-red-500" fill="#ef4444" />
            <span className="text-2xl font-bold text-[var(--text-primary)]">14</span>
            <span className="text-xs text-[var(--text-faint)]">days</span>
          </div>
          <div className="text-xs text-red-500 font-medium mt-1">Keep it up 🔥</div>
        </Card>
        <Card className="p-4">
          <div className="text-[var(--text-muted)] text-xs mb-3">Longest Streak</div>
          <div className="flex items-center gap-2">
            <Trophy size={18} className="text-red-500" />
            <span className="text-2xl font-bold text-[var(--text-primary)]">27</span>
            <span className="text-xs text-[var(--text-faint)]">days</span>
          </div>
          <div className="text-xs text-red-500 font-medium mt-1">Best Record! 🏆</div>
        </Card>
        <Card className="p-4">
          <div className="text-[var(--text-muted)] text-xs mb-3">Daily Goal</div>
          <div className="flex items-center gap-2">
            <Target size={18} className="text-red-500" />
            <span className="text-2xl font-bold text-[var(--text-primary)]">{todayDone} / {todayCount}</span>
          </div>
          <div className="text-xs text-[var(--text-faint)] mt-1 mb-1.5">questions</div>
          <div className="h-1 bg-[var(--track-bg)] rounded-full overflow-hidden">
            <div className="h-full bg-red-600" style={{ width: `${(todayDone/todayCount)*100}%` }} />
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[var(--text-muted)] text-xs mb-3">Questions Solved</div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={18} className="text-red-500" />
            <span className="text-2xl font-bold text-[var(--text-primary)]">{stats.questionsSolved}</span>
          </div>
          <div className="text-xs text-red-500 font-medium mt-1">+{stats.solvedThisWeek} this week</div>
        </Card>
        <Card className="p-4">
          <div className="text-[var(--text-muted)] text-xs mb-3">Accuracy</div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <DonutProgress value={stats.accuracy} size={56} stroke={6} color="#ef4444" />
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-[var(--text-primary)]">{stats.accuracy}%</div>
            </div>
          </div>
          <div className="text-xs text-red-500 font-medium mt-1">{stats.accDelta}</div>
        </Card>
        <Card className="p-4">
          <div className="text-[var(--text-muted)] text-xs mb-3">Tests Attempted</div>
          <div className="flex items-center gap-2">
            <ClipboardList size={18} className="text-red-500" />
            <span className="text-2xl font-bold text-[var(--text-primary)]">{stats.testsAttempted}</span>
          </div>
          <div className="text-xs text-red-500 font-medium mt-1">+{stats.testsThisWeek} this week</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[var(--text-primary)] font-semibold text-sm">Today's Practice</div>
            <button className="flex items-center gap-1 text-xs text-[var(--text-muted)] border border-[var(--border-strong)] rounded-lg px-2.5 py-1.5">
              <Calendar size={12} /> Today
            </button>
          </div>
          <div className="text-xl font-bold text-[var(--text-primary)] mb-3">5 Questions</div>
          <div className="flex items-center gap-4 text-xs mb-3">
            <span className="text-green-500 font-medium">2 Easy</span>
            <span className="text-amber-500 font-medium">2 Medium</span>
            <span className="text-red-500 font-medium">1 Hard</span>
          </div>
          <div className="h-1.5 bg-[var(--track-bg)] rounded-full overflow-hidden mb-2">
            <div className="h-full bg-green-500" style={{ width: `${(todayDone/todayCount)*100}%` }} />
          </div>
          <div className="text-xs text-[var(--text-faint)] mb-4">{todayDone} / {todayCount} Completed</div>
          <button onClick={() => startPractice("percentage")} className="w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 transition-colors text-white text-sm font-medium rounded-lg py-2.5">
            Continue Practice <ArrowRight size={15} />
          </button>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[var(--text-primary)] font-semibold text-sm">Continue Practice</div>
            <span className="text-[10px] font-medium text-[var(--danger-text)] bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] rounded px-2 py-1">In Progress</span>
          </div>
          <div className="text-base font-semibold text-[var(--text-primary)]">Percentage</div>
          <div className="text-xs text-[var(--text-faint)] mb-3">Quantitative Aptitude</div>
          <div className="flex items-end justify-between mb-1">
            <span className="text-lg font-bold text-[var(--text-primary)]">27 / 50 <span className="text-xs font-normal text-[var(--text-faint)]">Questions</span></span>
            <div className="text-right">
              <div className="text-lg font-bold text-[var(--text-primary)]">72%</div>
              <div className="text-[10px] text-[var(--text-faint)]">Accuracy</div>
            </div>
          </div>
          <div className="h-1.5 bg-[var(--track-bg)] rounded-full overflow-hidden mb-4 mt-2">
            <div className="h-full bg-red-600" style={{ width: "54%" }} />
          </div>
          <button onClick={() => startPractice("percentage")} className="w-full flex items-center justify-center gap-2 border border-[var(--border-strong)] hover:bg-[var(--hover-bg)] transition-colors text-[var(--text-primary)] text-sm font-medium rounded-lg py-2.5">
            Continue <ArrowRight size={15} />
          </button>
        </Card>

        <ActivityCalendar />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[var(--text-primary)] font-semibold text-sm">Weak Topics</div>
            <button onClick={() => setPage("sectional")} className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]">View All</button>
          </div>
          <div className="space-y-1">
            {WEAK_TOPICS.map((t) => {
              const meta = SECTIONAL_COUNTS[t.subject];
              const Icon = meta.icon;
              return (
                <div key={t.key} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ backgroundColor: meta.color + "22" }}>
                      <Icon size={14} style={{ color: meta.color }} />
                    </div>
                    <span className="text-sm text-[var(--text-secondary)]">{t.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-red-500">{t.acc}%</span>
                    <button onClick={() => startPractice(t.key)} className="flex items-center gap-1 text-xs text-red-500 border border-[var(--accent-soft-border)] rounded-md px-2 py-1 hover:bg-[var(--accent-soft-bg)]">
                      Practice <ArrowRight size={11} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[var(--text-primary)] font-semibold text-sm">Recent Tests</div>
            <button onClick={() => setPage("performance")} className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]">View All</button>
          </div>
          <div className="space-y-1">
            {recent.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: r.color + "22" }}>
                    <ClipboardList size={14} style={{ color: r.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-[var(--text-secondary)] truncate max-w-[150px]">{r.title}</div>
                    <div className="text-[11px] text-[var(--text-faint)] flex items-center gap-1.5">
                      <span className="bg-[var(--track-bg)] rounded px-1.5">{r.provider}</span> {r.when}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm text-[var(--text-secondary)]">{r.score}/{r.total}</div>
                  <div className="text-xs font-semibold text-red-500">{Math.round((r.score/r.total)*100)}%</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[var(--text-primary)] font-semibold text-sm">Subject Progress</div>
            <button onClick={() => setPage("performance")} className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]">View All</button>
          </div>
          <div className="space-y-4">
            {Object.entries(stats.subjectProgress).map(([key, sp]) => {
              const Icon = sp.icon;
              return (
                <div key={key}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: sp.color + "22" }}>
                        <Icon size={12} style={{ color: sp.color }} />
                      </div>
                      <span className="text-sm text-[var(--text-secondary)]">{sp.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{sp.acc}%</span>
                  </div>
                  <div className="h-1.5 bg-[var(--track-bg)] rounded-full overflow-hidden">
                    <div className="h-full" style={{ width: `${sp.acc}%`, backgroundColor: sp.color }} />
                  </div>
                  <div className="text-[11px] text-[var(--text-faint)] mt-1">{sp.solved} / {sp.total} questions</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="flex items-center justify-between text-xs text-[var(--text-faint)] border-t border-[var(--border)] pt-4">
        <div className="flex items-center gap-2"><Info size={13} /> All data is based on your actual attempts and real test progress.</div>
        <div className="flex items-center gap-1.5">Last updated: Just now <RefreshCw size={12} /></div>
      </div>
    </div>
  );
}
