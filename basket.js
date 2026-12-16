// Keep prices in integer pence and read product details from the menu.
const basket = new Map();
const list = document.querySelector('#items');
const clearButton = document.querySelector('#clear-cart');
const toast = document.querySelector('#added');
const sterling = value => '£' + (value / 100).toFixed(2);
function renderBasket() {
  list.replaceChildren();
  let total = 0;
  let count = 0;
  for (const [name, item] of basket) {
    count += item.quantity;
    total += item.price * item.quantity;
    const row = document.createElement('li');
    row.className = 'list-group-item d-flex justify-content-between align-items-center';
    row.textContent = item.quantity + ' × ' + name + ' · ' + sterling(item.price * item.quantity);
    const remove = document.createElement('button');
    remove.className = 'btn btn-sm btn-outline-dark';
    remove.textContent = 'Remove one';
    remove.setAttribute('aria-label', 'Remove one ' + name);
    remove.addEventListener('click', () => {
      if (--item.quantity === 0) basket.delete(name);
      renderBasket();
      (remove.isConnected ? remove : list.querySelector('button') || document.querySelector('#basket .btn-close')).focus();
    });
    row.append(remove);
    list.append(row);
  }
  document.querySelector('#count').textContent = count;
  document.querySelector('#sum').textContent = 'Total ' + sterling(total);
  document.querySelector('#empty-cart').hidden = count > 0;
  clearButton.disabled = count === 0;
}
document.querySelectorAll('#menu .card').forEach(card => {
  const name = card.querySelector('.card-title').textContent;
  const price = Math.round(Number(card.querySelector('.badge').textContent.slice(1)) * 100);
  card.querySelector('button').addEventListener('click', () => {
    const item = basket.get(name) || { price, quantity: 0 };
    item.quantity++;
    basket.set(name, item);
    renderBasket();
    toast.querySelector('.toast-body').textContent = name + ' added · ' + document.querySelector('#sum').textContent;
    bootstrap.Toast.getOrCreateInstance(toast).show();
  });
});
document.querySelector('#basket').addEventListener('show.bs.offcanvas', () => bootstrap.Toast.getInstance(toast)?.hide());
clearButton.addEventListener('click', () => {
  basket.clear();
  renderBasket();
  document.querySelector('#basket .btn-close').focus();
});
