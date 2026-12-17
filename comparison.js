// The preview has its own document so Bootstrap never restyles the portfolio.
const comparisonDialog = document.querySelector('#menu-comparison');
const preview = document.querySelector('#shop-preview');
const stages = document.querySelectorAll('#comparison button[data-stage]');
const notes = [
  'HTML groups each drink name with its price. The browser lays the articles out in order.',
  'CSS places the same articles in a flexible grid and gives each drink a card.',
  'JavaScript listens for clicks. Add a drink twice and watch the total change.',
  'Bootstrap replaces my grid with responsive columns, cards and buttons. The same JavaScript still calculates the total.'
];
const drinks = [['Espresso', 250], ['Latte', 320], ['Croissant', 200]];
const money = pence => '£' + (pence / 100).toFixed(2);
const layout = `
  main { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }
  article { background: #ffffff; padding: 16px; border: 1px solid #ffffff; border-radius: 12px; }
  h3 { color: #3e2723; margin: 0 0 8px; }
  button { background: #3e2723; color: white; border-radius: 20px; padding: 9px 18px; border: 0; cursor: pointer; font: inherit; }
  button:hover { background: #3e2723; }
  output { display: block; margin: 12px 0; font-weight: bold; }`;
let observer;
preview.addEventListener('load', () => {
  const doc = preview.contentDocument;
  if (!doc) return;
  if (comparisonDialog) {
    doc.addEventListener('keydown', event => {
      if (event.key === 'Escape') comparisonDialog.close();
    });
  }
  observer?.disconnect();
  observer = new ResizeObserver(() => {
    preview.style.height = Math.ceil(doc.body.getBoundingClientRect().height + 8) + 'px';
  });
  observer.observe(doc.body);
  let total = 0;
  doc.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      total += drinks[index][1];
      doc.querySelector('output').textContent = 'Total ' + money(total);
    });
  });
});
function showStage(stage) {
  stages.forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.stage) === stage));
  document.querySelector('#stage-note').textContent = notes[stage];
  const framework = stage === 3;
  const sheet = framework
    ? '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">'
    : stage === 0 ? '' : '<style>' + layout + '</style>';
  const cards = drinks.map(([name, price]) => `
    <article class="col-sm-4"><div class="card h-100"><div class="card-body">
      <h3 class="h5">${name}</h3><p>${money(price)}</p>
      ${stage >= 2 ? `<button class="btn btn-dark" aria-label="Add ${name}">Add</button>` : ''}
    </div></div></article>`).join('');
  preview.srcdoc = `<!doctype html><html lang="en"><head><title>Coffee menu</title>${sheet}
    <style>body{color:#3e2723;margin:0;padding:6px;font-family:"Segoe UI",Arial,sans-serif}main.row{margin-top:0}.card,article{border-color:#3e2723}.btn,.btn:hover{background:#3e2723;color:white;border-color:#3e2723}</style>
    </head><body class="container-fluid"><main class="row g-2">${cards}</main>
    ${stage >= 2 ? '<output class="d-block fw-bold mt-3">Total £0.00</output>' : ''}</body></html>`;
}
stages.forEach(button => button.addEventListener('click', () => showStage(Number(button.dataset.stage))));
if (comparisonDialog) {
  const opener = document.querySelector('#open-comparison');
  opener.addEventListener('click', () => {
    comparisonDialog.showModal();
    comparisonDialog.scrollTop = 0;
    if (!preview.hasAttribute('srcdoc')) showStage(0);
  });
  comparisonDialog.addEventListener('close', () => opener.focus({ preventScroll: true }));
  comparisonDialog.addEventListener('click', event => {
    if (event.target !== comparisonDialog) return;
    const bounds = comparisonDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      comparisonDialog.close();
    }
  });
} else {
  showStage(0);
}
