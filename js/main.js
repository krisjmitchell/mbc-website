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

// Projects carousel
document.querySelectorAll('[data-carousel]').forEach(function (root) {
  var slides = root.querySelectorAll('.slide');
  var count = root.querySelector('.carousel-count');
  var i = 0;
  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      var on = k === i;
      s.classList.toggle('active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    if (count) count.textContent = (i + 1) + ' / ' + slides.length;
  }
  root.querySelector('[data-prev]').addEventListener('click', function () { show(i - 1); });
  root.querySelector('[data-next]').addEventListener('click', function () { show(i + 1); });
  show(0);
});

// Contact forms (Formspree)
document.querySelectorAll('form[data-contact-form]').forEach(function (form) {
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    if (!form.checkValidity()) {
      status.textContent = 'Please fill in all the required fields.';
      status.classList.add('err');
      form.reportValidity();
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
