/* Shared demos, skill bars and code copy buttons */
/* ============================================================
   1. ORDER CALCULATOR (DOM selection, events, validation, state)
   ============================================================ */
(function initOrderCalculator() {
  const drinkSelect = document.getElementById('drink');
  const qtyInput    = document.getElementById('qty');
  const addBtn      = document.getElementById('addBtn');
  const clearBtn    = document.getElementById('clearBtn');
  const totalSpan   = document.getElementById('total');
  const orderList   = document.getElementById('orderList');
  const errorP      = document.getElementById('error');
  const emptyMsg    = document.getElementById('emptyMsg');

  // Guard so pages without the calculator do not throw errors.
  if (!drinkSelect || !qtyInput || !addBtn || !clearBtn || !totalSpan || !orderList) {
    return;
  }

  let total = 0;
  // Track added items by drink name so repeat adds update the existing row.
  const orderItems = {};

  function updateEmptyMessage() {
    if (!emptyMsg) return;
    emptyMsg.style.display = orderList.children.length === 0 ? 'block' : 'none';
  }

  function renderOrderItem(item) {
    const itemTotal = item.price * item.qty;
    item.li.innerHTML =
      `<span>${item.name} &times; ${item.qty}</span>` +
      `<strong>&pound;${itemTotal.toFixed(2)}</strong>`;
  }

  addBtn.addEventListener('click', function () {
    const price = parseFloat(drinkSelect.value);
    const qty = Number(qtyInput.value);

    const optionText = drinkSelect.options[drinkSelect.selectedIndex].text;
    const drinkName  = optionText.split(':')[0].trim();

    // Validation
    if (!Number.isSafeInteger(qty) || qty < 1) {
  if (errorP) {
    errorP.textContent = 'Enter a whole number of 1 or more.';
  }
  return;
}

    if (errorP) {
      errorP.textContent = '';
    }

    // Calculate and update running total
    total += price * qty;
    totalSpan.textContent = total.toFixed(2);

    // Update existing row if the drink is already in the order; otherwise create one
    if (orderItems[drinkName]) {
      orderItems[drinkName].qty += qty;
      renderOrderItem(orderItems[drinkName]);
    } else {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      orderItems[drinkName] = { name: drinkName, price: price, qty: qty, li: li };
      renderOrderItem(orderItems[drinkName]);
      orderList.appendChild(li);
    }

    qtyInput.value = 1;
    updateEmptyMessage();
  });

  clearBtn.addEventListener('click', function () {
    total = 0;
    Object.keys(orderItems).forEach(function (key) {
      delete orderItems[key];
    });
    totalSpan.textContent = '0.00';
    orderList.innerHTML = '';
    if (errorP) {
      errorP.textContent = '';
    }
    qtyInput.value = 1;
    updateEmptyMessage();
  });

  updateEmptyMessage();
})();


/* ============================================================
   1b. JS MINI-DEMOS (used by index.html #showcase & js-demo.html)
   - Card Theme Toggle
   - Coffee Cup Counter
   - Show / Hide Student Offer
   - Newsletter Email Validation
   ============================================================ */
(function initJsMiniDemos() {
  /* ---- Dark Roast card theme toggle ---- */
  const themeBox = document.getElementById('jsThemeBox');
  const themeBtn = document.getElementById('jsThemeBtn');
  if (themeBox && themeBtn) {
    let darkRoast = false;
    themeBtn.addEventListener('click', function () {
      darkRoast = !darkRoast;
      themeBox.classList.toggle('dark-roast', darkRoast);
      themeBtn.className = darkRoast ? 'btn-coffee-accent' : 'btn-coffee';
      themeBtn.textContent = darkRoast ? 'Switch to Cream Light' : 'Switch to Dark Roast';
    });
  }

  /* ---- Coffee cup counter ---- */
  const countEl  = document.getElementById('jsCount');
  const incBtn   = document.getElementById('jsIncBtn');
  const resetBtn = document.getElementById('jsResetBtn');
  if (countEl && incBtn && resetBtn) {
    let cups = 0;
    incBtn.addEventListener('click', function () {
      cups += 1;
      countEl.textContent = cups;
    });
    resetBtn.addEventListener('click', function () {
      cups = 0;
      countEl.textContent = 0;
    });
  }

  /* ---- Show / Hide Student Offer ---- */
  const toggleInfoBtn = document.getElementById('jsToggleInfoBtn');
  const hiddenInfo    = document.getElementById('jsHiddenInfo');
  if (toggleInfoBtn && hiddenInfo) {
    let infoVisible = false;
    toggleInfoBtn.addEventListener('click', function () {
      infoVisible = !infoVisible;
      hiddenInfo.style.display = infoVisible ? 'block' : 'none';
      toggleInfoBtn.textContent = infoVisible ? 'Hide Student Offer' : 'Show Student Offer';
    });
  }

  /* ---- Newsletter Email Validator ---- */
  const emailInput  = document.getElementById('jsEmailInput');
  const validateBtn = document.getElementById('jsValidateBtn');
  const emailMsg    = document.getElementById('jsEmailMsg');
  if (emailInput && validateBtn && emailMsg) {
    validateBtn.addEventListener('click', function () {
      const value = emailInput.value.trim();
      if (!value) {
        emailMsg.className = 'js-msg js-msg-error';
        emailMsg.textContent = 'Please enter an email address first.';
        emailInput.style.borderColor = '#a93226';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        emailMsg.className = 'js-msg js-msg-error';
        emailMsg.textContent = 'That does not look like a valid email address.';
        emailInput.style.borderColor = '#a93226';
      } else {
        emailMsg.className = 'js-msg js-msg-ok';
        emailMsg.textContent = 'Valid email address. Ready to subscribe!';
        emailInput.style.borderColor = '#2e7d32';
      }
    });
  }
})();


/* ============================================================
   2b. CSS BOX MODEL (homepage showcase and css-demo.html)
   ============================================================ */
(function initBoxModel() {
  const controls = document.querySelector('.box-controls');
  if (!controls) return;

  const box = document.querySelector('.box-model-demo');
  const sliders = controls.querySelectorAll('input[type="range"]');
  // The declared width is available even when the CSS tab is hidden.
  const width = parseFloat(getComputedStyle(box).width);

  function updateBox() {
    sliders.forEach(function (slider) {
      const value = slider.value + 'px';
      box.style[slider.name] = value;
      slider.setAttribute('aria-valuetext', slider.value + (slider.value === '1' ? ' pixel' : ' pixels'));

      // Keep the label and the copyable CSS example in sync.
      document.querySelectorAll('[data-box-value="' + slider.name + '"]').forEach(function (el) {
        el.textContent = value;
      });
    });

    const { padding, borderWidth, margin } = controls.elements;
    const inside = width - 2 * (padding.valueAsNumber + borderWidth.valueAsNumber);
    const outside = width + 2 * margin.valueAsNumber;
    document.getElementById('content-width').textContent = inside + 'px';
    document.getElementById('border-box-width').textContent = width + 'px';
    document.getElementById('margin-box-width').textContent = outside + 'px';
  }

  controls.addEventListener('input', updateBox);
  controls.addEventListener('reset', function () {
    // The browser restores the initial values after the reset event.
    requestAnimationFrame(updateBox);
  });
  updateBox();
})();


/* ============================================================
   3. ABOUT ME SKILL BARS (animate on scroll into view)
   ============================================================ */
(function initSkillBars() {
  const aboutSection = document.getElementById('about');
  if (!aboutSection) return;

  const fills = aboutSection.querySelectorAll('.s-fill[data-w]');
  if (!fills.length) return;

  function fillBars() {
    fills.forEach(function (bar) {
      bar.style.width = bar.dataset.w + '%';
    });
  }

  if ('IntersectionObserver' in window) {
    let animated = false;
    const observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        setTimeout(fillBars, 120);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(aboutSection);
  } else {
    fillBars();
  }
})();


/* ============================================================
   4. CODE CHUNK COPY BUTTONS
   ============================================================ */
(function initCodeCopyButtons() {
  const buttons = document.querySelectorAll('.copy-code-btn');
  if (!buttons.length) return;

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(area);
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const block = btn.closest('.code-block');
      const codeEl = block ? block.querySelector('pre code') : null;
      if (!codeEl) return;

      const text = codeEl.textContent;
      const done = function () {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(function () {
          btn.textContent = original;
        }, 1400);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  });
})();

/* Interactive illustration only. No requests leave the browser. */
(function initRequestTrace() {
  const trace = document.querySelector('#demo-guide .trace');
  if (!trace) return;

  const run = trace.querySelector('.trace-run');
  const next = trace.querySelector('.trace-next');
  const description = trace.querySelector('p');
  const steps = [
    'The browser asks the server for the menu.',
    'The server asks the database for available items and prices.',
    'The database returns the matching items and prices to the server.',
    'The server sends the menu back to the browser as JSON.',
    'The browser displays the menu. The request is complete.'
  ];
  let step = -1;
  let timer = null;

  function showStep(index) {
    step = index;
    trace.dataset.step = String(step);
    description.textContent = (step + 1) + ' / ' + steps.length + ' · ' + steps[step];
    if (step === steps.length - 1) pause();
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    run.textContent = step === steps.length - 1 ? '↻  Replay' : '▶  Resume';
  }

  run.addEventListener('click', function () {
    if (timer !== null) return pause();
    if (step < 0 || step === steps.length - 1) showStep(0);
    run.textContent = 'Ⅱ  Pause';
    timer = setInterval(function () { showStep(step + 1); }, 2600);
  });

  next.addEventListener('click', function () {
    pause();
    showStep((step + 1) % steps.length);
  });
  trace.querySelector('.trace-controls').hidden = false;
})();

(function initChallenges() {
  const section = document.getElementById('challenges');
  if (!section) return;
  const cards = Array.from(section.querySelectorAll('.quest'));
  const pick = section.querySelector('.quest-pick');
  const meter = section.querySelector('progress');
  const status = section.querySelector('[role="status"]');
  const key = 'cet138.challenges.v1';
  let saved = '';
  try { saved = localStorage.getItem(key) || ''; } catch { /* Storage is optional. */ }
  const done = cards.map((_, i) => saved[i] === '1');

  function render() {
    const count = done.filter(Boolean).length;
    meter.value = count;
    status.textContent = count === cards.length ? '★ All five complete!' : count + ' of ' + cards.length + ' complete';
    pick.textContent = count === cards.length ? '↻  Play again' : '⚄  Surprise me';
    cards.forEach((card, i) => {
      const button = card.querySelector('button');
      card.classList.toggle('is-done', done[i]);
      card.querySelector('.quest-number').textContent = done[i] ? '✓' : String(i + 1).padStart(2, '0');
      card.querySelector('summary').setAttribute('aria-label',
        card.querySelector('strong').textContent + ', ' + card.querySelector('.quest-title').textContent + (done[i] ? ', complete' : ''));
      button.setAttribute('aria-pressed', String(done[i]));
      button.textContent = done[i] ? '✓ Done · Undo' : 'Mark done';
    });
  }

  function update() {
    render();
    try { localStorage.setItem(key, done.map(Number).join('')); } catch { /* Keep progress in memory. */ }
  }

  cards.forEach((card, i) => {
    const button = card.querySelector('button');
    button.hidden = false;
    button.addEventListener('click', () => {
      done[i] = !done[i];
      update();
    });
  });

  pick.addEventListener('click', () => {
    if (done.every(Boolean)) {
      done.fill(false);
      update();
    }
    const remaining = cards.filter((_, i) => !done[i]);
    const closed = remaining.filter(card => !card.open);
    const choices = closed.length ? closed : remaining;
    const selected = choices[Math.floor(Math.random() * choices.length)];
    cards.forEach(card => { card.open = card === selected; });
    selected.querySelector('summary').focus({ preventScroll: true });
    selected.scrollIntoView({ block: 'nearest' });
  });

  pick.hidden = false;
  section.querySelector('.quest-score').hidden = false;
  render();
})();
