'use client';

import { useState, useEffect, useCallback } from 'react';
import { roadmap, skillDefs, getPhaseForTopic } from '@/data/roadmap';
import { lessons } from '@/data/lessons';
import { coursesByTopic } from '@/data/courses';
import { AppData, ProjectData, loadData, saveData, computeStreak, buildWeeks, getOverallStats, initials as getInitials, todayKey, todayDate, niceDate } from '@/data/store';

export default function Home() {
  const [data, setData] = useState<AppData | null>(null);
  const [draftNote, setDraftNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [openTopic, setOpenTopic] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [tutorTab, setTutorTab] = useState<'explain' | 'courses' | 'bridge'>('explain');

  useEffect(() => {
    setData(loadData());
  }, []);

  const persist = useCallback((updater: (d: AppData) => AppData) => {
    setData(prev => {
      if (!prev) return prev;
      const next = updater(prev);
      saveData(next);
      return next;
    });
  }, []);

  if (!data) return <div style={{ background: '#f4efe7', minHeight: '100vh' }} />;

  const { completed, scores: scoreMap, logs: logsObj, projects } = data;
  const stats = getOverallStats(completed);
  const streak = computeStreak(logsObj);
  const weeks = buildWeeks(logsObj);
  const logKeys = Object.keys(logsObj).sort().reverse();
  const recentLogs = logKeys.slice(0, 14).map(k => ({ pretty: niceDate(k), note: logsObj[k].note || '(checked in)' }));
  const shipped = projects.filter(p => p.status === 'Shipped').length;
  const tk = todayKey();
  const todayPretty = todayDate().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  const toggleTopic = (id: string) => {
    persist(d => {
      const c = { ...d.completed };
      if (c[id]) delete c[id]; else c[id] = Date.now();
      return { ...d, completed: c };
    });
  };

  const openLesson = (id: string) => {
    setOpenTopic(id);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setTutorTab('explain');
  };

  const closeModal = () => { setOpenTopic(null); };

  const pickAnswer = (qi: number, oi: number) => {
    if (submitted) return;
    setAnswers(a => ({ ...a, [qi]: oi }));
  };

  const submitQuiz = () => {
    if (!openTopic) return;
    const lesson = lessons[openTopic];
    if (!lesson) return;
    let correct = 0;
    lesson.quiz.forEach((q, qi) => { if (answers[qi] === q.answer) correct++; });
    const pct = Math.round(correct / lesson.quiz.length * 100);
    setSubmitted(true);
    setScore(pct);
    persist(d => {
      const sc = { ...d.scores };
      sc[openTopic] = Math.max(sc[openTopic] || 0, pct);
      const comp = { ...d.completed };
      if (pct >= 75) comp[openTopic] = comp[openTopic] || Date.now();
      return { ...d, scores: sc, completed: comp };
    });
  };

  const saveToday = () => {
    const note = draftNote.trim();
    persist(d => {
      const logs = { ...d.logs };
      logs[tk] = { note: note || '(checked in)', ts: Date.now() };
      return { ...d, logs };
    });
    setDraftNote('');
  };

  const updateProject = (id: string, field: keyof ProjectData, value: string) => {
    persist(d => ({ ...d, projects: d.projects.map(p => p.id === id ? { ...p, [field]: value } : p) }));
  };

  const cycleStatus = (id: string) => {
    const order: ProjectData['status'][] = ['Idea', 'Building', 'Shipped'];
    persist(d => ({ ...d, projects: d.projects.map(p => p.id === id ? { ...p, status: order[(order.indexOf(p.status) + 1) % 3] } : p) }));
  };

  const addProject = () => {
    persist(d => ({ ...d, projects: [...d.projects, { id: 'p_' + Date.now(), title: 'New project', blurb: 'What it does and the problem it solves.', stack: '', status: 'Idea' as const, link: '' }] }));
  };

  const removeProject = (id: string) => {
    persist(d => ({ ...d, projects: d.projects.filter(p => p.id !== id) }));
  };

  const copyLink = () => {
    try { navigator.clipboard.writeText(location.href); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ai-engineer-progress.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result as string);
        persist(prev => ({ ...prev, ...d }));
      } catch {}
    };
    r.readAsText(f);
    e.target.value = '';
  };

  const statusMap: Record<string, { bg: string; bd: string; c: string }> = {
    Shipped: { bg: '#eef5f0', bd: '#cfe4d6', c: '#4f8a6b' },
    Building: { bg: '#fbf1df', bd: '#f0ddb8', c: '#b5801f' },
    Idea: { bg: '#f4efe7', bd: '#e6dccc', c: '#9a8f82' },
  };

  const lesson = openTopic ? lessons[openTopic] : null;
  let modalTitle = '', modalPhase = '';
  if (openTopic) {
    roadmap.forEach(ph => ph.topics.forEach(t => {
      if (t.id === openTopic) { modalTitle = t.name; modalPhase = ph.title; }
    }));
  }
  const currentTopic = openTopic ? roadmap.flatMap(p => p.topics).find(t => t.id === openTopic) : null;

  return (
    <div style={{ maxWidth: 1140, margin: '0 auto', padding: '36px 22px 90px' }}>

      {/* ===== HERO ===== */}
      <div style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 26, padding: 30, boxShadow: '0 1px 2px rgba(43,37,33,.04),0 14px 40px rgba(43,37,33,.06)' }}>
        <div style={{ display: 'flex', gap: 26, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ width: 92, height: 92, borderRadius: 24, background: 'linear-gradient(140deg,#c2603a,#dd8a4d)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 36, flex: 'none', boxShadow: '0 10px 24px rgba(194,96,58,.32)' }}>
            {getInitials(data.name)}
          </div>
          <div style={{ flex: 1, minWidth: 260 }}>
            <input value={data.name} onChange={e => persist(d => ({ ...d, name: e.target.value }))} style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 31, color: '#2b2521', border: 'none', background: 'transparent', width: '100%', padding: 0, letterSpacing: '-.015em', lineHeight: 1.1 }} />
            <input value={data.tagline} onChange={e => persist(d => ({ ...d, tagline: e.target.value }))} style={{ fontSize: 15.5, color: '#c2603a', fontWeight: 700, border: 'none', background: 'transparent', width: '100%', padding: 0, margin: '6px 0 14px' }} />
            <textarea value={data.about} onChange={e => persist(d => ({ ...d, about: e.target.value }))} rows={3} style={{ fontSize: 14.5, lineHeight: 1.6, color: '#6b6157', border: '1px solid transparent', background: '#faf6ef', borderRadius: 13, padding: '12px 14px', width: '100%' }} />
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 13, marginTop: 24 }}>
          {[
            { val: stats.pct + '%', label: 'Overall mastery', color: '#c2603a' },
            { val: stats.done + ' / ' + stats.total, label: 'Skills checked off', color: '#2b2521' },
            { val: String(streak), label: 'Day streak', color: '#c98a2b' },
            { val: String(shipped), label: 'Projects shipped', color: '#4f8a6b' },
          ].map((s, i) => (
            <div key={i} style={{ background: '#faf6ef', border: '1px solid #efe6d8', borderRadius: 17, padding: '16px 18px' }}>
              <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 30, color: s.color, lineHeight: 1 }}>{s.val}</div>
              <div style={{ fontSize: 12.5, color: '#847a6e', marginTop: 7, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Overall bar */}
        <div style={{ marginTop: 18 }}>
          <div style={{ height: 9, background: '#efe7da', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'linear-gradient(90deg,#c2603a,#dd8a4d)', borderRadius: 99, width: stats.pct + '%', transition: 'width .4s ease' }} />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20, alignItems: 'center' }}>
          <button onClick={copyLink} style={{ background: '#c2603a', color: '#fff', border: 'none', borderRadius: 12, padding: '11px 18px', fontWeight: 700, fontSize: 13.5, cursor: 'pointer', boxShadow: '0 5px 14px rgba(194,96,58,.26)' }}>
            {copied ? 'Link copied ✓' : 'Copy page link'}
          </button>
          <button onClick={exportData} style={{ background: '#fff', border: '1px solid #e3d6c4', color: '#5c5349', borderRadius: 12, padding: '11px 18px', fontWeight: 600, fontSize: 13.5, cursor: 'pointer' }}>
            Export progress
          </button>
          <label style={{ background: '#fff', border: '1px solid #e3d6c4', color: '#5c5349', borderRadius: 12, padding: '11px 18px', fontWeight: 600, fontSize: 13.5, cursor: 'pointer' }}>
            Import<input type="file" accept="application/json" onChange={importData} style={{ display: 'none' }} />
          </label>
          <a href="https://github.com/sonho87" target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#2b2521', color: '#fff', borderRadius: 12, padding: '11px 16px', fontWeight: 600, fontSize: 13.5, textDecoration: 'none' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
            GitHub
          </a>
          <span style={{ fontSize: 12, color: '#a4988a', marginLeft: 4 }}>Saved in your browser · {logKeys.length} days logged</span>
        </div>
      </div>

      {/* ===== DAILY LOG + STREAK ===== */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 18, marginTop: 22, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 20, padding: 22, boxShadow: '0 1px 2px rgba(43,37,33,.04)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 16 }}>Today · {todayPretty}</div>
              {logsObj[tk] && <span style={{ fontSize: 11.5, fontWeight: 700, color: '#4f8a6b', background: '#eef5f0', padding: '4px 10px', borderRadius: 99 }}>Logged ✓</span>}
            </div>
            <textarea value={draftNote} onChange={e => setDraftNote(e.target.value)} rows={3} placeholder="What did you learn or build today? One line is enough." style={{ fontSize: 14, lineHeight: 1.55, color: '#3d362f', border: '1px solid #ece2d4', background: '#faf6ef', borderRadius: 12, padding: '12px 14px', width: '100%' }} />
            <button onClick={saveToday} style={{ marginTop: 12, width: '100%', background: '#2b2521', color: '#fff', border: 'none', borderRadius: 12, padding: 12, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Save today&apos;s progress</button>
          </div>
          <div style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 20, padding: 22, boxShadow: '0 1px 2px rgba(43,37,33,.04)' }}>
            <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Recent activity</div>
            {recentLogs.length > 0 ? recentLogs.map((l, i) => (
              <div key={i} style={{ display: 'flex', gap: 13, padding: '11px 0', borderBottom: '1px solid #f0e8da' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#c2603a', width: 58, flex: 'none', paddingTop: 1 }}>{l.pretty}</div>
                <div style={{ flex: 1, fontSize: 13.5, color: '#6b6157', lineHeight: 1.5 }}>{l.note}</div>
              </div>
            )) : (
              <div style={{ fontSize: 13.5, color: '#a4988a', lineHeight: 1.55, padding: '8px 0' }}>No entries yet. Knock out a topic above and save your first note — your streak starts today.</div>
            )}
          </div>
        </div>

        <div style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 20, padding: 22, boxShadow: '0 1px 2px rgba(43,37,33,.04)' }}>
          <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 16 }}>Consistency</div>
          <div style={{ fontSize: 13, color: '#847a6e', margin: '4px 0 18px' }}>{streak}-day streak · {logKeys.length} days logged</div>
          <div style={{ display: 'flex', gap: 5 }}>
            {weeks.map((wk, wi) => (
              <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {wk.map((d, di) => (
                  <div key={di} title={d.key} style={{ width: 15, height: 15, borderRadius: 4, background: d.bg, border: `1.5px solid ${d.border}` }} />
                ))}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, fontSize: 11.5, color: '#a4988a' }}>
            <span>Less</span>
            <span style={{ width: 13, height: 13, borderRadius: 4, background: '#ece2d4', border: '1.5px solid #e3d8c8' }} />
            <span style={{ width: 13, height: 13, borderRadius: 4, background: '#a9cdb8', border: '1.5px solid #93bfa4' }} />
            <span style={{ width: 13, height: 13, borderRadius: 4, background: '#4f8a6b', border: '1.5px solid #4f8a6b' }} />
            <span>More</span>
          </div>
        </div>
      </div>

      {/* ===== ROADMAP ===== */}
      <div style={{ marginTop: 42 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 8 }}>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 23, margin: 0, letterSpacing: '-.01em' }}>The roadmap</h2>
          <span style={{ fontSize: 13, color: '#847a6e', fontWeight: 600 }}>{stats.done} of {stats.total} mastered</span>
        </div>
        <p style={{ fontSize: 13.5, color: '#9a8f82', margin: '0 0 18px', maxWidth: 620, lineHeight: 1.5 }}>Built from real AI-Engineer job descriptions. Tap a topic when you&apos;ve learned it — your skills and stats update live.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(335px,1fr))', gap: 18 }}>
          {roadmap.map((ph, pi) => {
            const donePh = ph.topics.filter(t => completed[t.id]).length;
            const pctPh = Math.round(donePh / ph.topics.length * 100);
            return (
              <div key={pi} style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 20, padding: 22, boxShadow: '0 1px 2px rgba(43,37,33,.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 11, background: '#f7e9e1', color: '#c2603a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 15, flex: 'none' }}>{pi + 1}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 15.5, color: '#2b2521', lineHeight: 1.2 }}>{ph.title}</div>
                    <div style={{ fontSize: 11.5, color: '#9a8f82', marginTop: 1 }}>{ph.subtitle}</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#c2603a', flex: 'none' }}>{pctPh}%</div>
                </div>
                <div style={{ height: 5, background: '#efe7da', borderRadius: 99, overflow: 'hidden', margin: '13px 0 6px' }}>
                  <div style={{ height: '100%', background: '#c2603a', borderRadius: 99, width: pctPh + '%', transition: 'width .3s' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 1, marginTop: 8 }}>
                  {ph.topics.map(t => {
                    const done = !!completed[t.id];
                    const hs = scoreMap[t.id] != null;
                    const pass = hs && scoreMap[t.id] >= 75;
                    return (
                      <div key={t.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 11, padding: '9px 8px', borderRadius: 11, cursor: 'default' }}
                        onMouseEnter={e => (e.currentTarget.style.background = '#faf6ef')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <div onClick={() => toggleTopic(t.id)} title="Tick when mastered" style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${done ? '#4f8a6b' : '#d8cab6'}`, background: done ? '#4f8a6b' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', marginTop: 1, cursor: 'pointer' }}>
                          {done && <span style={{ color: '#fff', fontSize: 11, fontWeight: 800 }}>✓</span>}
                        </div>
                        <div onClick={() => openLesson(t.id)} style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}>
                          <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: done ? '#a99e90' : '#2b2521' }}>{t.name}</div>
                          <div style={{ fontSize: 12, color: '#a89c8e', lineHeight: 1.4, marginTop: 1 }}>{t.desc}</div>
                        </div>
                        <div onClick={() => openLesson(t.id)} style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, cursor: 'pointer' }}>
                          {hs && <span style={{ fontSize: 10, fontWeight: 700, color: pass ? '#356b50' : '#b5801f', background: pass ? '#eef5f0' : '#fbf1df', padding: '2px 6px', borderRadius: 99, whiteSpace: 'nowrap' }}>{scoreMap[t.id]}%</span>}
                          <span style={{ fontSize: 11, fontWeight: 700, color: '#c2603a', whiteSpace: 'nowrap' }}>Learn →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== SKILLS ===== */}
      <div style={{ marginTop: 42 }}>
        <h2 style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 23, margin: '0 0 4px', letterSpacing: '-.01em' }}>Skills that recruiters scan for</h2>
        <p style={{ fontSize: 13.5, color: '#9a8f82', margin: '0 0 18px' }}>These light up green as you master the matching topics above.</p>
        <div style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 20, padding: 22, boxShadow: '0 1px 2px rgba(43,37,33,.04)', display: 'flex', flexWrap: 'wrap', gap: 9 }}>
          {skillDefs.map(s => {
            const m = !!completed[s.id];
            return (
              <span key={s.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 14px', borderRadius: 99, fontSize: 13, fontWeight: 600, border: `1px solid ${m ? '#cfe4d6' : '#e9ddcd'}`, background: m ? '#eef5f0' : '#fffdf9', color: m ? '#356b50' : '#9a8f82' }}>
                <span style={{ width: 6, height: 6, borderRadius: 99, background: m ? '#4f8a6b' : '#d8cab6', flex: 'none' }} />{s.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* ===== PROJECTS ===== */}
      <div style={{ marginTop: 42 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4, flexWrap: 'wrap', gap: 8 }}>
          <h2 style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 23, margin: 0, letterSpacing: '-.01em' }}>Projects I&apos;ve shipped</h2>
          <span style={{ fontSize: 13, color: '#847a6e', fontWeight: 600 }}>{shipped} shipped · {projects.length} total</span>
        </div>
        <p style={{ fontSize: 13.5, color: '#9a8f82', margin: '0 0 18px' }}>Proof beats claims. Cycle each card&apos;s status and drop a live link — this is what a CEO clicks first.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(330px,1fr))', gap: 18 }}>
          {projects.map(p => {
            const sc = statusMap[p.status] || statusMap.Idea;
            return (
              <div key={p.id} style={{ background: '#fffdf9', border: '1px solid #ece2d4', borderRadius: 20, padding: 22, boxShadow: '0 1px 2px rgba(43,37,33,.04)', display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <input value={p.title} onChange={e => updateProject(p.id, 'title', e.target.value)} style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 16.5, color: '#2b2521', border: 'none', background: 'transparent', width: '100%', padding: 0, lineHeight: 1.2 }} />
                  <button onClick={() => cycleStatus(p.id)} style={{ flex: 'none', border: `1px solid ${sc.bd}`, background: sc.bg, color: sc.c, fontSize: 11.5, fontWeight: 700, padding: '5px 11px', borderRadius: 99, cursor: 'pointer', whiteSpace: 'nowrap' }}>{p.status}</button>
                </div>
                <textarea value={p.blurb} onChange={e => updateProject(p.id, 'blurb', e.target.value)} rows={2} placeholder="What it does and the problem it solves…" style={{ fontSize: 13.5, lineHeight: 1.5, color: '#6b6157', border: 'none', background: 'transparent', width: '100%', padding: 0 }} />
                <input value={p.stack} onChange={e => updateProject(p.id, 'stack', e.target.value)} placeholder="Tech stack…" style={{ fontSize: 12, color: '#a07f4f', fontWeight: 600, border: 'none', background: 'transparent', width: '100%', padding: 0 }} />
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', borderTop: '1px solid #f0e8da', paddingTop: 12, marginTop: 'auto' }}>
                  <input value={p.link} onChange={e => updateProject(p.id, 'link', e.target.value)} placeholder="Live demo / GitHub link…" style={{ flex: 1, minWidth: 0, fontSize: 12.5, color: '#c2603a', fontWeight: 600, border: 'none', background: 'transparent', padding: 0 }} />
                  {p.link?.trim() && <a href={p.link} target="_blank" rel="noopener" style={{ fontSize: 11.5, fontWeight: 700, color: '#fff', background: '#c2603a', padding: '6px 12px', borderRadius: 8, textDecoration: 'none', whiteSpace: 'nowrap' }}>Open →</a>}
                  <button onClick={() => removeProject(p.id)} title="Remove" style={{ border: 'none', background: 'transparent', color: '#c9bcab', fontSize: 18, lineHeight: 1, cursor: 'pointer', padding: '2px 4px', flex: 'none' }}>×</button>
                </div>
              </div>
            );
          })}
          <button onClick={addProject} style={{ border: '2px dashed #ddcfbb', background: 'transparent', borderRadius: 20, padding: 22, color: '#a4988a', fontWeight: 600, fontSize: 14, cursor: 'pointer', minHeight: 130, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#c2603a'; e.currentTarget.style.color = '#c2603a'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#ddcfbb'; e.currentTarget.style.color = '#a4988a'; }}>
            + Add a project
          </button>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 46, fontSize: 12, color: '#b3a795' }}>Updated live as I learn. One link, all the proof. · Raakhesh Lakshman</div>

      {/* ===== LEARN & TEST MODAL WITH AI TUTOR ===== */}
      {openTopic && (
        <div onClick={closeModal} style={{ position: 'fixed', inset: 0, background: 'rgba(43,37,33,.52)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '30px 16px', zIndex: 60, overflow: 'auto' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fffdf9', borderRadius: 24, maxWidth: 700, width: '100%', boxShadow: '0 30px 90px rgba(43,37,33,.4)', margin: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '24px 26px 0' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#c2603a', textTransform: 'uppercase', letterSpacing: '.06em' }}>{modalPhase}</div>
                <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 22, lineHeight: 1.15, marginTop: 5, letterSpacing: '-.01em' }}>{modalTitle}</div>
              </div>
              <button onClick={closeModal} style={{ border: 'none', background: '#f4efe7', color: '#7a7066', width: 34, height: 34, borderRadius: 10, fontSize: 18, cursor: 'pointer', flex: 'none', lineHeight: 1 }}>×</button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 4, padding: '16px 26px 0', borderBottom: '1px solid #efe6d8' }}>
              {([['explain', 'Learn'], ['courses', 'Courses & Resources'], ['bridge', 'How It Connects']] as const).map(([key, label]) => (
                <button key={key} onClick={() => setTutorTab(key)} style={{ padding: '10px 16px', fontSize: 13, fontWeight: 600, border: 'none', borderBottom: tutorTab === key ? '2px solid #c2603a' : '2px solid transparent', background: 'transparent', color: tutorTab === key ? '#c2603a' : '#9a8f82', cursor: 'pointer', marginBottom: -1 }}>{label}</button>
              ))}
            </div>

            {lesson ? (
              <div style={{ padding: '18px 26px 26px' }}>
                {/* EXPLAIN TAB */}
                {tutorTab === 'explain' && (
                  <>
                    <div style={{ fontSize: 15, lineHeight: 1.62, color: '#3d362f' }}>{lesson.eli10}</div>
                    <div style={{ display: 'flex', gap: 11, background: '#faf2e8', border: '1px solid #f0e2cf', borderRadius: 14, padding: '13px 15px', margin: '15px 0' }}>
                      <span style={{ fontSize: 17, flex: 'none', lineHeight: 1.3 }}>💡</span>
                      <div style={{ fontSize: 13.5, lineHeight: 1.55, color: '#6b5d49' }}><b style={{ color: '#a07033' }}>Picture it:</b> {lesson.analogy}</div>
                    </div>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: '#9a8f82', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 9 }}>Remember this</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                      {lesson.points.map((pt, i) => (
                        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                          <span style={{ width: 6, height: 6, borderRadius: 99, background: '#c2603a', flex: 'none', marginTop: 7 }} />
                          <div style={{ fontSize: 13.5, lineHeight: 1.5, color: '#4a4038' }}>{pt}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ height: 1, background: '#efe6d8', margin: '22px 0' }} />
                    <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 17 }}>Test yourself</div>
                    <div style={{ fontSize: 13, color: '#9a8f82', margin: '3px 0 16px' }}>Score 75% or more and this topic auto-marks as mastered.</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      {lesson.quiz.map((q, qi) => (
                        <div key={qi}>
                          <div style={{ fontSize: 14.5, fontWeight: 700, color: '#2b2521', lineHeight: 1.4, marginBottom: 9 }}>{qi + 1}. {q.q}</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {q.options.map((opt, oi) => {
                              const picked = answers[qi] === oi;
                              const isAns = q.answer === oi;
                              let bg = '#fffdf9', border = '#e9ddcd', color = '#3d362f', dotBg = 'transparent', dotBorder = '#cbbfae', mark = '';
                              if (!submitted) { if (picked) { bg = '#f7e9e1'; border = '#dd9a78'; dotBg = '#c2603a'; dotBorder = '#c2603a'; } }
                              else { if (isAns) { bg = '#eef5f0'; border = '#a9cdb8'; color = '#2f6b4c'; dotBg = '#4f8a6b'; dotBorder = '#4f8a6b'; mark = '✓'; } else if (picked) { bg = '#fbece8'; border = '#e0a890'; color = '#a8412a'; dotBg = '#cf6a4a'; dotBorder = '#cf6a4a'; mark = '✗'; } }
                              return (
                                <div key={oi} onClick={() => pickAnswer(qi, oi)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 13px', borderRadius: 11, border: `1.5px solid ${border}`, background: bg, cursor: 'pointer' }}>
                                  <span style={{ width: 20, height: 20, borderRadius: 99, border: `1.5px solid ${dotBorder}`, background: dotBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 11, fontWeight: 800, color: '#fff' }}>{mark}</span>
                                  <span style={{ fontSize: 13.5, color, lineHeight: 1.4 }}>{opt}</span>
                                </div>
                              );
                            })}
                          </div>
                          {submitted && <div style={{ fontSize: 12.5, color: '#6b5d49', background: '#faf6ef', borderRadius: 10, padding: '9px 12px', marginTop: 8, lineHeight: 1.5 }}><b>Why:</b> {q.why}</div>}
                        </div>
                      ))}
                    </div>
                    {!submitted && <button onClick={submitQuiz} style={{ marginTop: 20, width: '100%', background: '#c2603a', color: '#fff', border: 'none', borderRadius: 12, padding: 13, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>Submit answers</button>}
                    {submitted && (
                      <div style={{ marginTop: 20, background: score >= 75 ? '#eef5f0' : '#fbf1df', border: `1px solid ${score >= 75 ? '#cfe4d6' : '#f0ddb8'}`, borderRadius: 15, padding: '17px 18px', textAlign: 'center' }}>
                        <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 23, color: score >= 75 ? '#356b50' : '#b5801f', lineHeight: 1.1 }}>
                          {score}% · {score >= 90 ? 'Excellent!' : score >= 75 ? 'Mastered' : score >= 50 ? 'Almost there' : 'Keep going'}
                        </div>
                        <div style={{ fontSize: 13, color: '#6b5d49', marginTop: 6, lineHeight: 1.5 }}>{score >= 75 ? 'Nice — this topic is now marked as mastered.' : 'Re-read the lesson above, then retake to reach 75%+.'}</div>
                        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 15 }}>
                          <button onClick={() => { setAnswers({}); setSubmitted(false); setScore(0); }} style={{ background: '#fff', border: '1px solid #e3d6c4', color: '#5c5349', borderRadius: 11, padding: '10px 18px', fontWeight: 700, fontSize: 13.5, cursor: 'pointer' }}>Retake</button>
                          <button onClick={closeModal} style={{ background: '#2b2521', color: '#fff', border: 'none', borderRadius: 11, padding: '10px 18px', fontWeight: 700, fontSize: 13.5, cursor: 'pointer' }}>Done</button>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* COURSES TAB */}
                {tutorTab === 'courses' && (
                  <>
                    <div style={{ fontSize: 14, color: '#6b6157', lineHeight: 1.6, marginBottom: 16 }}>
                      Hand-picked resources for <b>{modalTitle}</b>. Start with the first one and work your way down — they&apos;re ordered from easiest to most advanced.
                    </div>
                    {(coursesByTopic[openTopic] || []).map((c, i) => (
                      <div key={i} style={{ display: 'flex', gap: 14, padding: '14px 0', borderBottom: '1px solid #f0e8da' }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: c.type === 'video' ? '#fbf1df' : c.type === 'interactive' ? '#eef5f0' : c.type === 'project' ? '#f7e9e1' : '#faf6ef', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 16 }}>
                          {c.type === 'video' ? '🎬' : c.type === 'interactive' ? '🧪' : c.type === 'docs' ? '📄' : c.type === 'project' ? '🔨' : '📝'}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <a href={c.url} target="_blank" rel="noopener" style={{ fontSize: 14, fontWeight: 600, color: '#2b2521', textDecoration: 'none' }}>{c.title} →</a>
                            {c.free && <span style={{ fontSize: 10, fontWeight: 700, color: '#4f8a6b', background: '#eef5f0', padding: '2px 6px', borderRadius: 99 }}>FREE</span>}
                          </div>
                          <div style={{ fontSize: 11.5, color: '#9a8f82', marginTop: 2 }}>{c.platform} · {c.type}</div>
                          <div style={{ fontSize: 12.5, color: '#6b5d49', lineHeight: 1.5, marginTop: 4 }}>{c.why}</div>
                        </div>
                      </div>
                    ))}
                    {!(coursesByTopic[openTopic]?.length) && <div style={{ fontSize: 13, color: '#9a8f82', padding: '20px 0', textAlign: 'center' }}>Resources coming soon for this topic.</div>}
                  </>
                )}

                {/* BRIDGE TAB */}
                {tutorTab === 'bridge' && currentTopic && (
                  <>
                    <div style={{ fontSize: 14, color: '#6b6157', lineHeight: 1.6, marginBottom: 20 }}>
                      Every module builds on the one before it. Here&apos;s exactly where <b>{modalTitle}</b> fits in your journey — so you never wonder &quot;where did this come from?&quot;
                    </div>
                    {currentTopic.prereqs && currentTopic.prereqs.length > 0 && (
                      <div style={{ marginBottom: 20 }}>
                        <div style={{ fontSize: 11.5, fontWeight: 700, color: '#9a8f82', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>What you needed before this</div>
                        {currentTopic.prereqs.map(pid => {
                          const pt = roadmap.flatMap(p => p.topics).find(t => t.id === pid);
                          const pp = getPhaseForTopic(pid);
                          if (!pt) return null;
                          const done = !!completed[pid];
                          return (
                            <div key={pid} onClick={() => openLesson(pid)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 12, background: done ? '#eef5f0' : '#fbf1df', border: `1px solid ${done ? '#cfe4d6' : '#f0ddb8'}`, marginBottom: 8, cursor: 'pointer' }}>
                              <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${done ? '#4f8a6b' : '#d8cab6'}`, background: done ? '#4f8a6b' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                                {done && <span style={{ color: '#fff', fontSize: 10, fontWeight: 800 }}>✓</span>}
                              </div>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#2b2521' }}>{pt.name}</div>
                                <div style={{ fontSize: 11, color: '#9a8f82' }}>{pp?.title}</div>
                              </div>
                              <span style={{ fontSize: 11, fontWeight: 700, color: done ? '#4f8a6b' : '#b5801f' }}>{done ? 'Done' : 'Not yet'}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    <div style={{ background: '#f7e9e1', border: '1px solid #f0d4c0', borderRadius: 14, padding: '16px 18px', marginBottom: 20 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: '#c2603a', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }}>You are here</div>
                      <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 18, color: '#2b2521' }}>{modalTitle}</div>
                      <div style={{ fontSize: 13, color: '#6b5d49', marginTop: 4, lineHeight: 1.5 }}>{currentTopic.desc}</div>
                    </div>
                    {currentTopic.nextUp && currentTopic.nextUp.length > 0 && (
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 700, color: '#9a8f82', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>What comes next</div>
                        {currentTopic.nextUp.map(nid => {
                          const nt = roadmap.flatMap(p => p.topics).find(t => t.id === nid);
                          const np = getPhaseForTopic(nid);
                          if (!nt) return null;
                          return (
                            <div key={nid} onClick={() => openLesson(nid)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 12, background: '#faf6ef', border: '1px solid #efe6d8', marginBottom: 8, cursor: 'pointer' }}>
                              <div style={{ width: 22, height: 22, borderRadius: 11, background: '#c2603a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', fontSize: 11, fontWeight: 700 }}>→</div>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#2b2521' }}>{nt.name}</div>
                                <div style={{ fontSize: 11, color: '#9a8f82' }}>{np?.title}</div>
                              </div>
                            </div>
                          );
                        })}
                        {currentTopic.whyNext && (
                          <div style={{ display: 'flex', gap: 10, background: '#faf2e8', border: '1px solid #f0e2cf', borderRadius: 12, padding: '12px 14px', marginTop: 12 }}>
                            <span style={{ fontSize: 15, flex: 'none' }}>💡</span>
                            <div style={{ fontSize: 13, lineHeight: 1.55, color: '#6b5d49' }}><b style={{ color: '#a07033' }}>Why this order:</b> {currentTopic.whyNext}</div>
                          </div>
                        )}
                      </div>
                    )}
                    {!currentTopic.nextUp && (
                      <div style={{ background: '#eef5f0', border: '1px solid #cfe4d6', borderRadius: 14, padding: '16px 18px', textAlign: 'center' }}>
                        <div style={{ fontSize: 20, marginBottom: 6 }}>🎉</div>
                        <div style={{ fontFamily: "'Bricolage Grotesque',system-ui,sans-serif", fontWeight: 700, fontSize: 16, color: '#356b50' }}>This is the final step!</div>
                        <div style={{ fontSize: 13, color: '#6b5d49', marginTop: 4, lineHeight: 1.5 }}>Complete this and you&apos;ve covered the full AI Engineer roadmap. Time to get hired!</div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div style={{ padding: '46px 26px', textAlign: 'center', color: '#9a8f82', fontSize: 14 }}>Loading lesson…</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
