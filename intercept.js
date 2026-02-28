// Runs in MAIN world — patches the real console to capture all output
(function () {
  const _logs = [];
  const methods = ['log', 'warn', 'error', 'info', 'debug'];
  const original = {};

  methods.forEach(function (m) {
    original[m] = console[m].bind(console);
    console[m] = function () {
      const args = Array.from(arguments);
      const line = '[' + m.toUpperCase() + '] ' + args.map(function (a) {
        if (a === null) return 'null';
        if (a === undefined) return 'undefined';
        if (typeof a === 'object') {
          try { return JSON.stringify(a, null, 2); }
          catch (_) { return String(a); }
        }
        return String(a);
      }).join(' ');
      _logs.push(line);
      original[m].apply(console, args);
    };
  });

  // Listen for the copy request from the background script
  window.addEventListener('__console_copy_request', function () {
    const text = _logs.join('\n');
    // Use a hidden textarea fallback — clipboard API fails when DevTools is focused
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    original.log('%c Console logs copied! (' + _logs.length + ' entries)', 'color: #4CAF50; font-weight: bold');
  });
})();
