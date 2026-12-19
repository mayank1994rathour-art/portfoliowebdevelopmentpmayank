(function(){
  var root = document.documentElement;
  var savedTheme = localStorage.getItem('mayank_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  var tg = document.getElementById('tg');
  if (tg) {
    tg.addEventListener('click', function(){
      var dark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme:dark)').matches);
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('mayank_theme', next);
    });
  }

  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var reveals = document.querySelectorAll('.rv');
  if (!still && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-scroll]');
    if (b) {
      var t = document.getElementById(b.getAttribute('data-scroll'));
      if (t) t.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    }
  });

  var f = document.getElementById('f');
  var res = document.getElementById('res');
  if (f && res) {
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var n = f.n.value.trim();
      var em = f.e.value.trim();
      var m = f.m.value.trim();
      res.style.display = 'block';
      if (!n || em.indexOf('@') < 1 || !m) {
        res.textContent = 'Please fill in your name, a valid email and a message.';
        return;
      }
      var href = 'mailto:mayank1994rathour@gmail.com?subject=' +
        encodeURIComponent('Portfolio enquiry from ' + n) +
        '&body=' + encodeURIComponent(m + '\n\nFrom: ' + n + ' (' + em + ')');
      var btn = f.querySelector('button');
      var safe = n.replace(/[<>&]/g, '');
      btn.disabled = true;
      res.textContent = 'Sending...';
      fetch('https://formsubmit.co/ajax/mayank1994rathour@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: n,
          email: em,
          message: m,
          _subject: 'New portfolio message from ' + n,
          _template: 'table',
          _honey: ''
        })
      })
      .then(function(r){ return r.json(); })
      .then(function(d){
        if (d && (d.success === true || d.success === 'true')) {
          res.textContent = 'Thank you, ' + safe + '! Your message has been sent.';
          f.reset();
        } else {
          throw new Error((d && d.message) || 'failed');
        }
      })
      .catch(function(err){
        var why = (err && err.message && err.message !== 'failed' && err.message.indexOf('fetch') < 0)
          ? ' Reason: ' + String(err.message).replace(/[<>&]/g, '') + '.'
          : '';
        res.innerHTML = 'Sorry, the message could not be sent.' + why +
          ' <a href="' + href + '" target="_blank" rel="noopener">Click here to email directly</a> or call +91 79054 74294.';
      })
      .then(function(){ btn.disabled = false; });
    });
  }
})();
