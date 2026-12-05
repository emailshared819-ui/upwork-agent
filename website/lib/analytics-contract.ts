/** Analytics values and selections belong to the snapshot writer. The UI only
 * formats them and draws chart geometry. Fields are optional for older weeks. */
export type AnalyticsPeriod = string | { start?: string; end?: string; kind?: string };
export type AnalyticsEvidence = string[];
export type AnalyticsInsight = {
  kind?: string;
  text?: string;
  sentence?: string;
  action?: string;
  kpi?: string;
  observed?: number | null;
  expected?: number | null;
  n?: number;
  period?: AnalyticsPeriod;
  evidence?: AnalyticsEvidence;
  target?: { view: string; element: string };
};
export type AnalyticsScorecardRow = {
  key: string; group: 'top' | 'middle' | 'bottom'; name: string; stage_label?: string;
  period_label: string; period?: AnalyticsPeriod; currency?: string; value: number | null; state?: string;
  finished: { k: number | null; n: number | null }; pending: { n: number; until?: string | null };
  change: { previous_value: number | null; comparison_label: string; text?: string };
  series: { label: string; unit: string; points: (number | null | {week?: string; date?: string; value: number | null})[]; labels?: string[] };
  sample_note?: string | null; habit_period?: AnalyticsPeriod; current_week?: Record<string, unknown> | null;
  target: { kind: 'habit' | 'ladder'; value: number | null; level: number | null; thresholds: number[] };
  next_action: { text: string; lead_filter: { kpi: string; lead_ids: string[] } } | null;
  split: Record<string, unknown>[]; focus: { reason: string } | null;
  market: { value: number; source: string | {label?: string; title?: string; url?: string} } | null;
  evidence?: string[]; insight?: string; counting?: string;
};
export type AnalyticsPresentation = {
  accountability?: AnalyticsAccountability;
  rank_progress?: { rank?: string; score?: number | null; next_rank?: string | null; next_threshold?: number | null; held_weeks?: number; required_weeks?: number; progress?: number };
  rank?: string | { rolling_score?: number | null; score?: number | null; name?: string; next_name?: string | null; next_threshold?: number | null; progress?: number | { percent?: number; current?: number; target?: number }; state?: string; weeks?: number };
  scorecard?: AnalyticsScorecardRow[];
  /** Exactly the writer-selected overview keys; the browser never ranks them. */
  number_keys?: string[];
  kpi_groups?: { top?: string[]; middle?: string[]; bottom?: string[] };
  number_groups?: Record<string, { label?: string; keys?: string[]; stood_out?: string | AnalyticsInsight[]; leak?: string | AnalyticsInsight | null }>;
  insights?: AnalyticsInsight[] | { top: AnalyticsInsight[]; all: AnalyticsInsight[] };
  insights_all?: AnalyticsInsight[];
  /** Writer-selected progress. No browser ranking or badge selection. */
  progress?: AnalyticsProgress;
  progress_strip?: AnalyticsProgress;
  biggest_change?: AnalyticsProgress['biggest_change'];
  biggest_gain?: AnalyticsProgress['biggest_change'];
  newest_badge?: AnalyticsBadge;
  score_history?: { week: string; value?: number | null; score?: number | null }[];
  goal_cards?: Record<string, any>[];
  focus?: { headline?: string; reason?: string };
  badges?: AnalyticsBadge[];
  goals_history?: Record<string, unknown>[];
  conversations?: AnalyticsConversations;
  conversation_patterns?: AnalyticsConversationPattern[];
  next_run_day?: string;
  next_run_on?: string;
};
export type AnalyticsCallCard = {
  lead_id: string;
  key_finding?: string;
  duplicate_of_stage?: string;
  better_line?: string;
  marker?: string;
  coach_read?: string | null;
  as_of?: string;
  reviewed_at?: string;
  generated_at?: string;
  next_message?: string | { text?: string; missing_inputs?: string[] } | null;
  next_message_state?: string;
  agreed_step?: AnalyticsCallCard['next_step'];
  coach_read_state?: string;
  coach_read_prompt?: string;
  source_prompt?: string;
  label?: string;
  date?: string;
  duration_min?: number;
  duration_minutes?: number;
  talk_share?: number;
  question_count?: number;
  questions?: { member?: number | null; client?: number | null };
  reviewable?: boolean;
  call_score?: { score: number | null; met: number; partly: number; applicable: number };
  reason?: string;
  points?: { point: number; label?: string; state: string; quote?: string; reason?: string; definition?: string }[];
  moments?: { label?: string; quote: string; better_wording?: string; better?: string; better_line?: string }[];
  fix?: string;
  example?: string;
  next_step?: {
    quote?: string;
    action?: string;
    text?: string;
    owner?: string;
    when?: string;
    agreed?: boolean;
    agreement?: string;
  } | string;
};

export type AnalyticsBadge = {
  name?: string; badge?: string; tier?: string; short?: string;
  earned?: boolean; locked?: boolean; earned_week?: string; week?: string; as_of_week?: string; as_of?: string; earned_at?: string;
  progress?: number | { percent?: number; current?: number; target?: number; remaining?: number; unit?: string };
  image?: string; fallback_image?: string; motif?: string;
  progress_text?: string; next_tier?: string;
  progress_to_next?: string | { text?: string; qualifying_weeks?: number; required_weeks?: number; current?: number; target?: number; remaining?: number; unit?: string };
  rule?: string; requirement?: string; exact_rule?: string; next_rule?: string;
};
export type AnalyticsProgress = {
  score_history?: { week: string; value?: number | null; score?: number | null }[];
  biggest_change?: { kind?: string; direction?: string; key?: string; value?: number; previous?: number | null; previous_n?: number; n?: number; new?: boolean; unit?: string; name?: string; label?: string; text?: string; sentence?: string; change_text?: string; comparison_text?: string; delta_text?: string; evidence?: AnalyticsEvidence } | null;
  newest_badge?: AnalyticsBadge | null;
  badges?: AnalyticsBadge[];
};
export type AnalyticsConversationPattern = {
  text?: string; sentence?: string; read?: string; quote?: string;
  k?: number; n?: number; better_line?: string;
  quotes?: (string | { quote?: string; text?: string; lead_id?: string; stage?: string; title?: string; date?: string })[];
};
export type AnalyticsAccountability = {
  working_days?: { k: number; n: number; dates?: string[]; applied_dates?: string[] };
  application_streak?: { current: number; best: number; weeks?: string[] };
  streak_weeks?: number;
  best_streak_weeks?: number;
};
export type AnalyticsCriteria = {
  points: { point: number; label: string; met: number; partly: number; missing: number; not_needed: number; k: number; n: number; lead_ids: string[]; reason?: string }[];
  reviewed_n: number;
  too_few: boolean;
};
export type AnalyticsConversations = {
  criteria?: Partial<Record<'chats' | 'calls', AnalyticsCriteria>>;
  sections?: { chats?: Record<string, any>[]; calls?: AnalyticsCallCard[] };
  patterns?: AnalyticsConversationPattern[];
  chats?: Record<string, any>[];
  calls?: AnalyticsCallCard[];
};

/** Translate member copy; unsafe quoted spans are omitted without changing source words. */
export const ANALYTICS_FIELD_LABELS: Record<string, string> = {
  reply_rate: 'Taux de réponse', reply_to_call: 'Taux de prise d’appel', booked_to_held: 'Taux de présence',
  held_to_proposal: 'Appels suivis d’une proposition', proposal_to_won: 'Taux de signature',
  invite_to_call: 'Invitations suivies d’un appel', offer_to_contract: 'Offres suivies d’un contrat',
  weekly_volume: 'Candidatures hebdomadaires', speed_10min: 'Candidatures dans les 10 minutes',
  first_reply: 'Première réponse', follow_ups_on_time: 'Relances faites à la date prévue',
  proposal_on_time: 'Propositions envoyées dans les 30 minutes', job_fit: 'Missions adaptées à ton offre et à ton tarif',
  won_value: 'Montant des nouveaux contrats', value_per_100_connects: 'Montant signé pour 100 Connects',
  conversation_review: 'Analyse de la conversation',
  call_review: 'Analyse de l’appel', call_to_won: 'Appels suivis d’un contrat',
  goal_effect: 'Résultats des objectifs', goal_done: 'Objectifs suivis', lost_reasons: 'Motifs de clôture',
  done_k: 'Nombre de fois réalisées', done_n: 'Occasions', goal_id: 'Objectif',
  evidence_lead_ids: 'Prospects sources', lead_id: 'Prospect', review_on: 'Date du bilan',
  decision_date: 'Date de décision', next_message: 'Prochain message', next_step: 'Prochaine étape',
  coach_read: "Analyse", coach_example: 'Exemple', source_prompt: 'Source manquante',
  call_held_at: 'Heure de l’appel', call_end_at: 'Heure de fin de l’appel', proposal_sent_at: 'Heure d’envoi de la proposition',
  applied_at: 'Heure d’envoi de la candidature', replied_at: 'Heure de réponse', call_booked_at: 'Date de réservation de l’appel',
  won_at: 'Date de signature', entry_period: 'Période comptabilisée', horizon_days: 'Délai d’observation, en jours',
  baseline_phase: 'Mesure de départ en cours', pending_n: 'En attente', unknown_n: 'Nombre inconnu',
  last_writer: 'Auteur du dernier message', answered_question: "Réponse à la question du client",
  qualifying_question: 'Question de qualification', call_proposal: 'Appel proposé au bon moment',
  call_times: 'Horaires d’appel', not_needed: 'Sans objet', unreviewable: 'Vérification impossible pour l’instant',
};
export function analyticsMemberText(value: unknown): string {
  const text = value == null ? 'unknown' : typeof value === 'object'
    ? String((value as any).text || (value as any).label || (value as any).reason || 'unknown') : String(value);
  const translate = (part: string) => part.replace(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g, key => ANALYTICS_FIELD_LABELS[key] || key.replace(/_/g, ' '))
    .replace(/Too few (?:finished|mature) cases to decide against the next rung\.?/gi, 'Il faut davantage de dossiers terminés pour mesurer l’étape suivante.')
    .replace(/Writer['’]s comparison not supplied/gi, 'Comparison unavailable')
    .replace(/\bSYNTHETIC\b/gi, 'exemple').replace(/saved review/gi, 'bilan')
    .replace(/Writer['’]s/gi, 'Review').replace(/\bWilson lower bound\b/gi, 'lower end of the measured range').replace(/\bWilson(?: interval)?\b/gi, 'measured range')
    .replace(/\bdenominator\b/gi, 'dossiers terminés').replace(/\bmature\b/gi, 'terminés')
    .replace(/(-?\d+\.\d+)\s*%/g, (_, n) => `${Math.round(Number(n))}%`)
    .replace(/\b(-?\d+\.\d{3,})\b/g, (_, n) => new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 1}).format(Number(n)))
    .replace(/not supplied/gi, 'indisponible').replace(/undecided/gi, 'À confirmer')
    .replace(/eligible/gi, 'pertinents').replace(/cohorts/gi, 'groupes').replace(/cohort/gi, 'groupe')
    .replace(/Execution and effect apart/gi, 'Actions menées et résultats')
    .replace(/unreviewable/gi, 'Vérification impossible pour l’instant').replace(/stage starts/gi, 'à la prochaine occasion').replace(/\s*—\s*/g, ', ');
  return text.split(/(“[^”]*”|"[^"]*")/g).map((part,index)=>index % 2
    ? translate(part)===part ? part : 'Citation indisponible dans cette vue.'
    : translate(part)).join('');
}
