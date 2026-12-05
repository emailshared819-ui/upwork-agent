// The member's own job filter, as the dashboard shows it and as /find-jobs reads it.
// The dashboard never writes the filter: it builds one line to copy, and `python3 code/jobs.py
// filter` is the one writer, into context/me.md. The keys and values here are the ones
// that script accepts and hands back in /api/state, so change both together.
export const FILTER_FIELDS = [
  { key: 'bids', label: "Candidatures déjà reçues", other: value => `Jusqu’à ${value}`, options: [['none', 'Sans limite'], ['5', 'Jusqu’à 5'], ['10', 'Jusqu’à 10'], ['20', 'Jusqu’à 20'], ['50', 'Jusqu’à 50']] },
  { key: 'posted', label: "Publiées il y a", other: value => `${String(value).replace(/h$/, '')} heures`, options: [['6h', '6 heures'], ['12h', '12 heures'], ['24h', '24 heures'], ['48h', '48 heures']] },
  { key: 'full-time', label: "Missions à temps plein", options: [['hide', 'Masquer'], ['show', 'Afficher']] },
  { key: 'rating', label: "Note du client", other: value => `${value} et plus`, options: [['none', 'Toutes notes'], ['3', '3,0 et plus'], ['4', '4,0 et plus'], ['4.5', '4,5 et plus']] },
  { key: 'unverified', label: "Clients non vérifiés", options: [['hide', 'Masquer'], ['show', 'Afficher avec un repère']] },
  { key: 'hourly', label: "Tarif horaire", other: value => `${value} de mon tarif et plus`, options: [['none', 'Tous tarifs'], ['50%', '50% de mon tarif et plus'], ['60%', '60% de mon tarif et plus'], ['80%', '80% de mon tarif et plus']] },
  { key: 'fixed', label: "Forfait", other: value => `$${value} et plus`, options: [['none', 'Tous budgets'], ['100', '100 $ et plus'], ['250', '250 $ et plus'], ['500', '500 $ et plus'], ['1000', '1 000 $ et plus']] },
];

/** A field's choices, with the saved value added when it is one the list does not offer. */
export function optionsFor(field, value) {
  if (value == null || field.options.some(([option]) => option === value)) return field.options;
  return [...field.options, [value, field.other ? field.other(value) : String(value)]];
}

/** The one line to paste into Claude Code. */
export function filterCommand(values) {
  return `/find-jobs filter ${FILTER_FIELDS.map(field => `${field.key}=${values[field.key]}`).join(' ')}`;
}
