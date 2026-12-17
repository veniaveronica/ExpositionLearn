(() => {
  'use strict';

  const App = window.ExpositionApp || {};
  const sections = App.sectionsHtml || {};

  ['home', 'material', 'example'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && sections[id]) {
      el.innerHTML = sections[id];
    }
  });
})();
