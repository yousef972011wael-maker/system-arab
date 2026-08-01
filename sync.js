// Cross-device sync layer: mirrors parking_* keys to the backend db.json.
// The app's write helpers call window.__syncChanged(key) / window.__syncRemoved(key)
// after every local write; on page load we fetch the full snapshot and apply it.
(function () {
  'use strict';
  var EXCLUDED = ['parking_currentUser', 'parking_adminSession', 'parking_language', 'parking_welcomeDismissed'];
  var state = { enabled: false };

  function api(key) {
    return window.location.origin + '/api/data/' + encodeURIComponent(key);
  }

  function changed(key) {
    if (EXCLUDED.indexOf(key) !== -1) return;
    try {
      var val = localStorage.getItem(key);
      fetch(api(key), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: val })
      }).catch(function () {});
    } catch (e) {}
  }

  function removed(key) {
    if (EXCLUDED.indexOf(key) !== -1) return;
    fetch(api(key), { method: 'DELETE' }).catch(function () {});
  }

  window.__syncChanged = changed;
  window.__syncRemoved = removed;

  function applySnapshot() {
    return fetch(window.location.origin + '/api/data', { method: 'GET' }).then(function (r) {
      if (!r.ok) throw new Error('server error');
      return r.json();
    }).then(function (data) {
      for (var key in data) {
        if (key.indexOf('parking_') !== 0) continue;
        if (EXCLUDED.indexOf(key) !== -1) continue;
        var val = data[key];
        if (val === null || val === undefined) continue;
        try { localStorage.setItem(key, val); } catch (e) {}
      }
      state.enabled = true;
    }).catch(function () {
      state.enabled = false;
    }).then(function () {
      window.dispatchEvent(new window.Event('sync:ready'));
    });
  }

  applySnapshot();

  window.__sync = state;
})();
