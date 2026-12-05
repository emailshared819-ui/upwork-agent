'use client';

import { useState } from 'react';
import { useCockpit } from '@/lib/context';

/** The flag on a lead whose client wrote last, and the one click that clears it (13.10.2026).
 *
 * "Mark as read" is for the message that needs no answer, a "sounds good": without it the
 * lead sits on the member's side until they write back. It goes through code/pipeline.py,
 * touches no Upwork tool, and the toast undoes it. The flag returns when the client writes again.
 */
export default function NewMessage({ job }: { job: any }) {
  const { api, load, toast } = useCockpit();
  const [busy, setBusy] = useState(false);
  if (!job.client_waiting) return null;

  const path = `/api/job/${job.id}/read`;
  const markRead = async () => {
    setBusy(true);
    const result = await api(path, 'POST');
    setBusy(false);
    if (!result.ok) { toast(result.data?.error || 'L’action a échoué. Relance /dashboard et réessaie.'); return; }
    await load();
    toast('Marqué comme lu.', { label: "Annuler", run: async () => {
      const back = await api(path, 'DELETE');
      await load();
      toast(back.ok ? 'Le message est à nouveau marqué comme non lu.' : back.data?.error || 'Impossible d’annuler cette action.');
    } });
  };

  return <div className="new-message">
    <span className="new-message-flag">Nouveau message</span>
    <button type="button" className="mark-read" disabled={busy} onClick={() => void markRead()}
      title="Si aucune réponse n’est nécessaire, retire cet échange de ta liste jusqu’au prochain message">Marquer comme lu</button>
  </div>;
}
