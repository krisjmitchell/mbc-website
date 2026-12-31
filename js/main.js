// MBC Control Specialists – small site script
document.documentElement.classList.remove('no-js');

// Mobile menu
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

// Pause / play for the scrolling accreditation logos
(function () {
  var btn = document.querySelector('.marquee-toggle');
  if (!btn) return;
  var bar = document.getElementById(btn.getAttribute('aria-controls'));
  var label = btn.querySelector('.marquee-label');
  btn.addEventListener('click', function () {
    var paused = bar.classList.toggle('paused');
    btn.classList.toggle('is-paused', paused);
    label.textContent = paused ? 'Play' : 'Pause';
  });
})();

// Contact forms (Formspree)
// Per-field error messages: each one names the field and how to fix it
function errorText(el) {
  if (el.type === 'checkbox') return 'Please tick this box so we can reply to you.';
  if (el.type === 'email' && el.validity.typeMismatch) return 'Enter a full email address, like name@company.co.uk.';
  var label = el.labels && el.labels[0] ? el.labels[0].textContent.replace('*', '').trim().toLowerCase() : 'this field';
  return 'Enter your ' + label + '.';
}
function showError(el) {
  var msg = document.createElement('span');
  msg.className = 'field-error';
  msg.id = (el.id || el.name) + '-error';
  msg.textContent = errorText(el);
  var after = el.type === 'checkbox' ? el.closest('label') : el;
  after.insertAdjacentElement('afterend', msg);
  el.setAttribute('aria-invalid', 'true');
  el.setAttribute('aria-describedby', msg.id);
  var clear = function () {
    if (!el.checkValidity()) return;
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
    if (msg.parentNode) msg.parentNode.removeChild(msg);
  };
  el.addEventListener('input', clear);
  el.addEventListener('change', clear);
}
function clearErrors(form) {
  form.querySelectorAll('.field-error').forEach(function (m) { m.parentNode.removeChild(m); });
  form.querySelectorAll('[aria-invalid]').forEach(function (el) {
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
  });
}

document.querySelectorAll('form[data-contact-form]').forEach(function (form) {
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    clearErrors(form);
    var invalid = Array.prototype.filter.call(form.querySelectorAll('input, select, textarea'), function (el) {
      return !el.checkValidity();
    });
    if (invalid.length) {
      invalid.forEach(showError);
      status.textContent = invalid.length === 1
        ? 'Please check the highlighted field.'
        : 'Please check the ' + invalid.length + ' highlighted fields.';
      status.classList.add('err');
      invalid[0].focus();
      return;
    }
    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      status.textContent = 'The form is not connected yet. Please email info@mitchellbrooks.co.uk or call 0800 099 6051.';
      status.classList.add('err');
      return;
    }
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending…';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      status.textContent = 'Thanks for getting in touch. We will reply shortly.';
      status.classList.add('ok');
    }).catch(function () {
      status.textContent = 'Sorry, something went wrong. Please email info@mitchellbrooks.co.uk or call 0800 099 6051.';
      status.classList.add('err');
    }).finally(function () {
      button.disabled = false;
      button.textContent = 'Send';
    });
  });
});
