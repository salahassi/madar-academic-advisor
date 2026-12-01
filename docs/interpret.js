/* Explain the current simulation using the same calculated results as the cards. */
(() => {
  'use strict';

  function controls() {
    const slot = document.getElementById('madar-interpret');
    if (!slot) return;

    const isSchedule = slot.dataset.context === 'optimizer';
    const source = isSchedule ? window.MadarOptimize : window.MadarInsights;
    const reading = source.explanation();
    if (!reading) {
      slot.replaceChildren();
      return;
    }
    const title = isSchedule ? 'شرح مقارنة الجداول' : 'قراءة التحليل';
    slot.innerHTML = '<section class="plan-explain"><div class="plan-explain-top">' +
      '<span class="explain-ico" aria-hidden="true">' + window.UI.icon('sparkles', 20) + '</span>' +
      '<div><h3>' + title + '</h3><small>محاكاة مبنية على النتائج المعروضة</small></div></div>' +
      '<p class="explain-output">' + window.UI.esc(reading) + '</p></section>';
  }

  window.MadarInterpret = {controls};
})();
