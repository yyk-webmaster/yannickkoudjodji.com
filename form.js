// Contact form handler — replace the action URL with your Formspree (or similar) endpoint.
// Falls back to a mailto link if no backend is configured.

(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // When you have a real form backend, set form.action to the endpoint.
  // For now this shows a success message and sends a copy to your email via mailto.
  const mailtoFallback = 'mailto:yannick@example.com'; // ← update with your email

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = (form.elements['name']?.value || '').trim();
    const email = (form.elements['email']?.value || '').trim();
    const subject = (form.elements['subject']?.value || '').trim();
    const message = (form.elements['message']?.value || '').trim();

    if (!name || !email || !message) {
      showStatus('Please fill in name, email, and message.', 'error');
      return;
    }

    // Build mailto body as a fallback so the message can still be sent by hand.
    const body = [
      `From: ${name} <${email}>`,
      `Subject: ${subject || 'Website contact form'}`,
      '',
      message
    ].join('\n');

    // On a real deployment, replace this block with a fetch() to your form endpoint.
    // Example with Formspree:
    //
    // fetch(form.action, {
    //   method: 'POST',
    //   body: new FormData(form),
    //   headers: { 'Accept': 'application/json' }
    // }).then(r => r.ok ? showStatus('Message sent — I\'ll be in touch soon.', 'success') : showStatus('Something went wrong. Try emailing me directly.', 'error'))
    //   .catch(() => showStatus('Network error. Try again or email me directly.', 'error'));

    // Fallback: open the user's email client with the message pre-filled.
    window.location.href = `${mailtoFallback}?subject=${encodeURIComponent(subject || 'Website contact form')}&body=${encodeURIComponent(body)}`;
  });

  function showStatus(text, type) {
    let el = form.querySelector('.form-status');
    if (!el) {
      el = document.createElement('p');
      el.className = 'form-status';
      form.appendChild(el);
    }
    el.textContent = text;
    el.style.color = type === 'error' ? '#f58b8b' : '#9bb58a';
    el.style.fontSize = '0.88rem';
    el.style.marginTop = '8px';
  }
})();
