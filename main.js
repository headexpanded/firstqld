(() => {
  const form = document.getElementById('signup');
  const status = document.getElementById('status');
  const button = form && form.querySelector('button');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  if (!form) return;

  const say = (text, state) => {
    status.textContent = text;
    if (state) status.dataset.state = state; else status.removeAttribute('data-state');
  };

  form.addEventListener('submit', (e) => {
    if (!window.fetch) return; // let the browser do a normal post
    e.preventDefault();
    const email = form.querySelector('input[name=email]').value.trim();
    if (!email) return;

    button.disabled = true;
    say('One moment…');

    const body = new URLSearchParams();
    body.append('email', email);

    const finish = (addr) => {
      form.reset();
      button.disabled = false;
      button.textContent = 'On the list';
      say(`Thank you. Check ${addr} for a confirmation email — click the link in it and you are on the list.`, 'done');
    };

    fetch(form.action, { method: 'POST', body, mode: 'cors' })
      .then((res) => {
        // Buttondown returns 200/302 on success; treat a non-OK opaque-ish reply as done
        if (!res.ok && res.status !== 0) throw new Error(`HTTP ${res.status}`);
        finish(email);
      })
      .catch(() => {
        // Network or CORS refusal: hand it to the browser's normal form post instead.
        say('');
        button.disabled = false;
        form.submit();
      });
  });
})();
