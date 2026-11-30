(function () {
  'use strict';

  var connection = new Postmonger.Session();
  var payload = {};
  var statusEl = document.getElementById('status');

  function setStatus(text) {
    if (statusEl) { statusEl.textContent = text; }
  }

  // Tell Journey Builder the UI is ready, then ask for the saved activity.
  connection.trigger('ready');

  connection.on('initActivity', function (data) {
    if (data) { payload = data; }
    setStatus('Activity loaded.');
    // Single-step activity: make the button read "Done".
    connection.trigger('updateButton', { button: 'next', text: 'done', visible: true });
  });

  // "Done" fires clickedNext on the last (here, only) step.
  connection.on('clickedNext', save);

  function save() {
    // Hello-world: only pass the contact key through.
    payload.arguments = payload.arguments || {};
    payload.arguments.execute = payload.arguments.execute || {};
    payload.arguments.execute.inArguments = [
      { contactKey: '{{Contact.Key}}' }
    ];
    payload.metaData = payload.metaData || {};
    payload.metaData.isConfigured = true;

    connection.trigger('updateActivity', payload);
  }
})();
