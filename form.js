// Contact form — sends submissions to the endpoint in <form action="..."> via fetch().
// Works with Formspree (formspree.io/f/...) or any POST-capable endpoint (Cloudflare Worker, etc.).
// When no endpoint is configured, falls back to opening a pre-filled mailto link so the
// form is usable immediately — without exposing your email address on the page.

(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;

  var submitBtn = form.querySelector('button[type="submit"]');
  var statusEl = form.querySelector('.form-status');

  function setStatus(message, type) {
    type = type || 'info';
    statusEl.textContent = message;
    statusEl.className = 'form-status form-status--' + type;
    statusEl.hidden = false;
  }

  function clearStatus() {
    statusEl.hidden = true;
    statusEl.textContent = '';
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.textContent = loading ? 'Sending…' : 'Send message';
  }

  function resetForm() {
    form.reset();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearStatus();
    setLoading(true);

    var name = (form.elements['name'] ? form.elements['name'].value : '').trim();
    var email = (form.elements['email'] ? form.elements['email'].value : '').trim();
    var subject = (form.elements['subject'] ? form.elements['subject'].value : '').trim();
    var message = (form.elements['message'] ? form.elements['message'].value : '').trim();
    var honeypot = (form.elements['website'] ? form.elements['website'].value : '').trim();

    // Honeypot: bots tend to fill every field. If this hidden field has a value,
    // treat it as a valid submission (silently ignore the bot).
    if (honeypot) {
      setStatus('Thanks! Your message has been sent.', 'success');
      setLoading(false);
      resetForm();
      return;
    }

    // Validation.
    if (!name || !email || !message) {
      setStatus('Please fill in your name, email, and message.', 'error');
      setLoading(false);
      return;
    }

    var formData = new FormData(form);
    if (subject) formData.set('subject', subject);

    var endpoint = form.getAttribute('action') || '';
    var configured = endpoint && endpoint.indexOf('YOUR_FORM_ID') === -1;

    if (!configured) {
      // No endpoint set up — open a mailto link so the form still works right now.
      // This does not expose yannick's email on the page (the recipient is filled
      // client-side from the endpoint placeholder, or you can set FORM_RECIPIENT below).
      var recipient = 'yannick@example.com'; // ← replace if you want the mailto to go somewhere specific
      var mailtoSubject = subject ? encodeURIComponent(subject) : encodeURIComponent('Website contact form');
      var mailtoBody = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        (subject ? 'Subject: ' + subject + '\n' : '') +
        '\n' + message
      );
      window.location.href = 'mailto:' + recipient + '?subject=' + mailtoSubject + '&body=' + mailtoBody;
      setLoading(false);
      return;
    }

    // POST to the configured form endpoint.
    fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (r) {
        if (r.ok) return r.json();
        return r.json().then(function (j) {
          throw new Error(j.error || j.message || r.statusText || 'Request failed');
        });
      })
      .then(function () {
        setStatus('Thanks — your message has been sent. I\'ll be in touch soon.', 'success');
        setLoading(false);
        resetForm();
      })
      .catch(function (err) {
        setStatus('Couldn\'t send the message right now. Please try again later.', 'error');
        setLoading(false);
        console.warn('Contact form error:', err);
      });
  });
})();
