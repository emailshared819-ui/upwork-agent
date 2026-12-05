'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { type CSSProperties, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Drawer from '@/components/Drawer';
import { CockpitContext, type CockpitApi, type State, type ToastAction } from '@/lib/context';
import { revealContent } from '@/lib/surface-motion.mjs';
import { ANALYTICS_LEADS_PARAM, analyticsLeadsHref, rememberAnalyticsReturn } from '@/lib/analytics-navigation';

const CONNECTION_LOST = 'The dashboard lost its connection. Start it again with /dashboard, then reload.';

function syncText(syncedAt?: string) {
  if (!syncedAt) return { text: 'Première synchronisation à faire', stale: true };
  const minutes = Math.max(0, Math.round((Date.now() - +new Date(syncedAt)) / 60000));
  const text = minutes < 1 ? 'Synchronisé à l’instant' : minutes < 60 ? `Synchronisé il y a ${minutes} min`
    : minutes < 1440 ? `Synchronisé il y a ${Math.round(minutes / 60)} h` : `Synchronisé il y a ${Math.round(minutes / 1440)} j`;
  return { text, stale: minutes > 1440 };
}

function savedQuestPeriod(period: unknown) {
  if (typeof period === 'string') return period;
  if (!period || typeof period !== 'object') return null;
  const { start, end } = period as { start?: unknown; end?: unknown };
  if (typeof start === 'string' && typeof end === 'string') return `${start} – ${end}`;
  if (typeof start === 'string') return `Depuis ${start}`;
  if (typeof end === 'string') return `Jusqu’au ${end}`;
  return null;
}

// A member copy cut for day 1 ships without /dashboard and /analytics: hide what only they drive.
function installed(state: State | null, command: string) {
  return !Array.isArray(state?.commands) || state.commands.includes(command);
}

function DailyVoyage({ state }: { state: State | null }) {
  const voyage = state?.daily_voyage;
  const quests = Array.isArray(state?.quests) ? state.quests : [];
  const reviewDue = state?.analytics_due === true && installed(state, 'analytics');
  if (!voyage && !quests.length && !reviewDue) return null;

  return <section className="voyage-header" aria-label="Ta journée">
    {voyage ? <ol className="voyage-quests" aria-label="Avancement du jour">
      <li className="voyage-quest">
        <span className="voyage-quest-label">Candidatures pertinentes</span>
        <strong className="voyage-quest-count" aria-label={`${voyage.applications ?? 'Not measured'} candidatures pertinentes sur ${voyage.goal ?? 'no set target'} aujourd’hui`}>
          {voyage.goal === 0 ? "Aucune action prévue" : <>{voyage.applications ?? "non renseigné"}<small> sur {voyage.goal ?? "non renseigné"}</small></>}
        </strong>
      </li>
      <li className="voyage-quest">
        <span className="voyage-quest-label">En moins de dix minutes</span>
        <strong className="voyage-quest-count" aria-label={`${voyage.fast_applications ?? 'Not measured'} candidatures pertinentes en moins de dix minutes aujourd’hui`}>
          {voyage.fast_applications ?? "non renseigné"}
        </strong>
      </li>
      <li className="voyage-quest">
        <span className="voyage-quest-label">Relances faites</span>
        <strong className="voyage-quest-count" aria-label={`${voyage.follow_ups_done ?? 'Not measured'} relances sur ${voyage.follow_ups_due ?? 'unmeasured'} prévues aujourd’hui`}>
          {voyage.follow_ups_due === 0 ? "Aucun cas à traiter" : <>{voyage.follow_ups_done ?? "non renseigné"}<small> sur {voyage.follow_ups_due ?? "non renseigné"}</small></>}
        </strong>
      </li>
    </ol> : null}
    {quests.length ? <ul className="voyage-weekly-goals" aria-label="Objectifs fixés · avancement enregistré">
      {quests.map((quest: { text?: string; k?: number | null; n?: number | null; primary?: boolean; period?: unknown }, index: number) =>
        <li key={`${quest.text || 'goal'}-${index}`}>
          <span>{quest.primary ? <small>Objectif prioritaire · </small> : null}{quest.text || "Objectif de la semaine"}
            <small className="voyage-quest-period">Dernier avancement{savedQuestPeriod(quest.period) ? ` · ${savedQuestPeriod(quest.period)}` : " · période non renseignée"}</small>
          </span>
          <strong aria-label={`${quest.k ?? 'Not measured'} actions faites sur ${quest.n ?? 'unmeasured'} occasions`}>
            {quest.n === 0 ? "Aucun cas à traiter" : quest.k == null ? "À revoir" : quest.n == null ? "Avancement non mesuré" : <>{quest.k}<small> / {quest.n}</small></>}
          </strong>
        </li>)}
    </ul> : null}
    {reviewDue ? <Link className="voyage-review-link" href="/analytics">Bilan à faire<span aria-hidden="true"> →</span></Link> : null}
  </section>;
}

export function CockpitProvider({ token, children }: { token: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const analyticsOrigin = searchParams.has(ANALYTICS_LEADS_PARAM);
  const [state, setState] = useState<State | null>(null);
  const [connectionLost, setConnectionLost] = useState(false);
  const [drawerId, setDrawerId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastAction, setToastAction] = useState<ToastAction | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const animation = revealContent(pageRef.current);
    return () => animation?.cancel();
  }, [pathname]);

  useEffect(() => {
    // Pointer feedback stays tactile. Keyboard navigation is immediate.
    const keyboard = () => { document.documentElement.dataset.input = 'keyboard'; };
    const pointer = () => { document.documentElement.dataset.input = 'pointer'; };
    document.addEventListener('keydown', keyboard, true);
    document.addEventListener('pointerdown', pointer, true);
    return () => {
      document.removeEventListener('keydown', keyboard, true);
      document.removeEventListener('pointerdown', pointer, true);
      delete document.documentElement.dataset.input;
    };
  }, []);

  const toast = useCallback((message: string, action?: ToastAction) => {
    setToastMessage(message);
    setToastAction(action || null);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    // An undo stays long enough to be read and reached.
    toastTimerRef.current = setTimeout(() => setToastVisible(false), action ? 7000 : 2800);
  }, []);

  const api = useCallback<CockpitApi['api']>(async (path, method = 'GET') => {
    try {
      const response = await fetch(path, { method, headers: { 'X-Cockpit-Token': token } });
      return { ok: response.ok, data: await response.json().catch(() => ({})) };
    } catch {
      return { ok: false, data: {} };
    }
  }, [token]);

  const load = useCallback(async () => {
    const result = await api('/api/state');
    if (!result.ok) { setConnectionLost(true); return; }
    setState(result.data);
    setConnectionLost(false);
  }, [api]);

  const openDrawer = useCallback((id: string) => {
    if (pathname === '/analytics' || analyticsOrigin) return;
    setDrawerId(id);
  }, [pathname, analyticsOrigin]);
  const closeDrawer = useCallback(() => setDrawerId(null), []);
  const openAnalyticsLeads = useCallback((ids: (string | number)[]) => {
    const activeTab = document.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    rememberAnalyticsReturn(Number(activeTab?.id.replace('analytics-tab-', '') || 0));
    setDrawerId(null);
    router.push(analyticsLeadsHref(ids));
  }, [router]);

  useEffect(() => {
    void load();
    // Commands run in Claude Code and write the files; the poll brings their changes in.
    const poll = window.setInterval(() => {
      if (document.visibilityState === 'visible') void load();
    }, 15000);
    return () => window.clearInterval(poll);
  }, [load]);

  useEffect(() => { if (pathname !== '/' || analyticsOrigin) setDrawerId(null); }, [pathname, analyticsOrigin]);
  useEffect(() => () => { if (toastTimerRef.current) clearTimeout(toastTimerRef.current); }, []);

  const value = useMemo<CockpitApi>(() => ({
    token, state, load, api, toast, drawerId, openDrawer, closeDrawer, openAnalyticsLeads,
  }), [api, closeDrawer, drawerId, load, openDrawer, openAnalyticsLeads, state, toast, token]);

  const sync = syncText(state?.sync?.synced_at);
  const tracker = state?.tracker || {};
  return (
    <CockpitContext.Provider value={value}>
      <header className="top">
        <div className="top-inner">
          <span className="brand">Tableau de bord Upwork</span>
          <nav className="tabs" aria-label="Rubriques" style={{ '--section-index': Number(pathname === '/analytics') } as CSSProperties}>
            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Prospects</Link>
            {installed(state, 'analytics') ? <Link href="/analytics" aria-current={pathname === '/analytics' ? 'page' : undefined}>Statistiques</Link> : null}
          </nav>
          {pathname !== '/analytics' && tracker.goal ? <div className="top-progress">
            <span>Candidatures du jour</span>
            <strong aria-label={`${tracker.done} candidatures sur ${tracker.goal} aujourd’hui`}>{tracker.done}<small>/ {tracker.goal}</small></strong>
            <i role="progressbar" aria-label="Objectif de candidatures du jour" aria-valuemin={0} aria-valuemax={tracker.goal}
              aria-valuenow={Math.min(tracker.goal, tracker.done)}><span style={{ width: `${Math.min(100, 100 * tracker.done / tracker.goal)}%` }} /></i>
          </div> : null}
          <div className="top-actions">
            {state?.demo ? <span className="demo-badge" title="Prospects et chiffres fictifs">Démonstration</span> : null}
            {installed(state, 'dashboard') ? <span className={`stamp sync-stamp${sync.stale ? ' stale' : ''}`}>{sync.text}</span> : null}
          </div>
          <h1 className="page-title">{pathname === '/analytics' ? "Statistiques" : "Prospects"}</h1>
        </div>
        {pathname !== '/analytics' && <DailyVoyage state={state} />}
      </header>
      <main className="wrap list-wrap" ref={pageRef}>
        {connectionLost ? <div className="empty-state" role="alert"><strong>Connexion perdue</strong><p>{CONNECTION_LOST}</p><button onClick={() => void load()}>Réessayer</button></div>
          : state ? children : <p className="empty" role="status">Chargement du tableau de bord…</p>}
      </main>
      {pathname !== '/analytics' && !analyticsOrigin ? <Drawer /> : null}
      <div className={`toast${toastVisible ? ' show' : ''}${toastAction ? ' has-action' : ''}`} role="status">{toastMessage}
        {toastAction ? <button type="button" className="toast-action" tabIndex={toastVisible ? 0 : -1}
          onClick={() => { setToastVisible(false); toastAction.run(); }}>{toastAction.label}</button> : null}</div>
    </CockpitContext.Provider>
  );
}
