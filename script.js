/* ============================================================
   CET138 ePortfolio — Shared JavaScript
   Powers:
   1. Order Calculator & JS mini-demos (used by index.html #showcase & js-demo.html)
   2. Interactive Showcase tab switcher & deep-linking (#showcase)
   3. Showcase live demos (HTML form preview, CSS box model, Bootstrap modal)
   4. About Me skill bars & code-chunk copy buttons
   ============================================================ */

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
    const drinkName  = optionText.split(/[—:]/)[0].trim();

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
        emailMsg.textContent = 'Valid email address — ready to subscribe!';
        emailInput.style.borderColor = '#2e7d32';
      }
    });
  }
})();


/* ============================================================
   2. SHOWCASE TABS & HASH NAVIGATION (index.html #showcase)
   ============================================================ */
(function initShowcase() {
  const showcase = document.getElementById('showcase');
  if (!showcase) return;

  const tabButtons = showcase.querySelectorAll('.t-btn[data-tab]');
  const tabPanels  = showcase.querySelectorAll('.t-panel');
  const validTabs  = ['html', 'css', 'js', 'bootstrap'];

  function activateTab(tabName, options) {
    const opts = options || {};
    const target = validTabs.includes(tabName) ? tabName : 'html';

    tabButtons.forEach(function (btn) {
      const isMatch = btn.dataset.tab === target;
      btn.classList.toggle('on', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    tabPanels.forEach(function (panel) {
      const isMatch = panel.id === 'tab-' + target;
      panel.classList.toggle('on', isMatch);
    });

    if (opts.updateHash) {
      const newHash = '#showcase-' + target;
      if (window.location.hash !== newHash) {
        history.replaceState(null, '', newHash);
      }
    }

    if (opts.scroll) {
      showcase.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Tab button clicks
  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.dataset.tab, { updateHash: true, scroll: false });
    });
  });

  // Navbar & Contents links that open a specific showcase tab
  document.querySelectorAll('[data-open-tab]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      activateTab(link.dataset.openTab, { updateHash: true, scroll: true });
    });
  });

  // Handle direct links like index.html#showcase-css or #showcase
  function syncFromHash(shouldScroll) {
    const hash = window.location.hash.toLowerCase();
    if (hash.startsWith('#showcase-')) {
      const requested = hash.replace('#showcase-', '');
      if (validTabs.includes(requested)) {
        activateTab(requested, { updateHash: false, scroll: shouldScroll });
      }
    } else if (hash === '#showcase' && shouldScroll) {
      showcase.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  window.addEventListener('hashchange', function () {
    syncFromHash(true);
  });

  syncFromHash(Boolean(window.location.hash));

  /* ---- HTML tab: prevent reload on demo form submit ---- */
  const rawForm    = document.getElementById('rawDemoForm');
  const rawFormMsg = document.getElementById('rawFormMsg');
  if (rawForm && rawFormMsg) {
    rawForm.addEventListener('submit', function (event) {
      event.preventDefault();
      rawFormMsg.textContent = 'Form validated by browser HTML5 attributes (demo only — no server request sent).';
    });
    rawForm.addEventListener('reset', function () {
      rawFormMsg.textContent = '';
    });
  }

  /* ---- Bootstrap tab: menu buttons, nav links & Opening Hours modal ---- */
  const bsFeedback   = document.getElementById('bsDemoFeedback');
  const bsModal      = document.getElementById('bsHoursModal');
  const bsOpenBtn    = document.getElementById('bsOpenModalBtn');

  function openBsModal() {
    if (bsModal) {
      bsModal.classList.add('open');
    }
  }

  function closeBsModal() {
    if (bsModal) {
      bsModal.classList.remove('open');
    }
  }

  showcase.querySelectorAll('[data-bs-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (bsFeedback) {
        bsFeedback.textContent = 'Selected ' + btn.dataset.bsAdd + ' — try the JavaScript tab for the full Order Calculator.';
      }
    });
  });

  showcase.querySelectorAll('[data-bs-demo-link]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      if (bsFeedback) {
        bsFeedback.textContent = link.dataset.bsDemoLink;
      }
    });
  });

  showcase.querySelectorAll('[data-bs-demo-open-modal]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      openBsModal();
    });
  });

  if (bsOpenBtn) {
    bsOpenBtn.addEventListener('click', openBsModal);
  }

  if (bsModal) {
    bsModal.querySelectorAll('[data-bs-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeBsModal);
    });
    bsModal.addEventListener('click', function (event) {
      if (event.target === bsModal) {
        closeBsModal();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && bsModal.classList.contains('open')) {
        closeBsModal();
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
