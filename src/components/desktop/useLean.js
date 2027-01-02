import { useCallback, useEffect, useState } from 'react';
import { useModal } from '../../context/ModalContext';

// Leaned toward a thing in the 3D room. A lean is a step in the history like a dialog (ModalContext.jsx), so Back sits
// the visitor up. `live` is this visit's lean: an entry without it (Forward, a reload) has nothing to lean to and goes.
export default function useLean(canLean) {
  const { leanId, topOverlay, openLean, closeLean } = useModal();
  const [live, setLive] = useState(null);
  const leaned = canLean && live !== null && live === leanId;
  const sitUp = useCallback(() => setLive(null), []);
  const leanIn = useCallback(() => {
    if (leaned) return;
    const id = Date.now();
    setLive(id);
    openLean(id);
  }, [leaned, openLean]);
  useEffect(() => { if (!canLean || !leanId) setLive(null); }, [canLean, leanId]);
  useEffect(() => { if (leanId && leanId !== live) closeLean(); }, [leanId, live, topOverlay, closeLean]);
  return { leaned, leanIn, sitUp };
}
