'use strict';
// Android only: sends today's figures to the home screen widget and opens
// "Add a payment" when the widget's button is tapped. Does nothing on the web.
(function () {
  const C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const W = C.registerPlugin('TripWidget');
  let last = '', timer = 0;

  function snapshot() {
    const t = S.trip, F = t ? figures() : null;
    if (!t || !F || !(F.budget > 0)) return { v: 1, ready: false };
    return {
      v: 1, ready: true,
      name: t.name || 'My trip', unit: unit(),
      start: F.days[0], end: F.days[F.days.length - 1], date: today(),
      phase: F.phase, spent: F.spent, cap: F.cap, tripLeft: F.tripLeft,
      budget: F.budget, past: F.past
    };
  }
  function push() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      let data;
      try { data = JSON.stringify(snapshot()); } catch (e) { return; }
      if (data === last) return;
      last = data;
      W.update({ data }).catch(() => { last = ''; });
    }, 300);
  }
  function openAdd() {
    if (S.trip && dayBudget(S.trip) > 0) { S.seenIntro = true; ui.draft = null; go('add'); }
  }

  const baseRender = render;
  render = function () { baseRender.apply(this, arguments); push(); };

  W.addListener('action', d => { if (d && d.screen === 'add') openAdd(); });
  W.getAction().then(d => { if (d && d.screen === 'add') openAdd(); }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = ''; render(); } });
  push();
})();
