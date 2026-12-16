// Local teaching model. No HTTP request or persistent database.
const products = { espresso: 250, latte: 320, croissant: 200 };
const orders = [];
const form = document.querySelector('#api-form');
function createOrder({ product, quantity }) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return ['422 Unprocessable Content', { error: 'Use a whole quantity from 1 to 10.' }];
  }
  const totalPence = products[product] * quantity;
  const order = { id: 101 + orders.length, product, quantity, totalPence };
  orders.push(order);
  return ['201 Created', order];
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const request = { product: form.elements.product.value, quantity: Number(form.elements.quantity.value) };
  const [status, result] = createOrder(request);
  document.querySelector('#payload').textContent = JSON.stringify(request, null, 2);
  document.querySelector('#status').textContent = status;
  document.querySelector('#reply').textContent = JSON.stringify(result, null, 2);
  if (status === '201 Created') {
    const row = document.createElement('li');
    row.textContent = '#' + result.id + ' · ' + result.quantity + ' × ' + result.product + ' · £' + (result.totalPence / 100).toFixed(2);
    document.querySelector('#rows').prepend(row);
    document.querySelector('#empty').hidden = true;
  }
});
form.addEventListener('reset', () => {
  orders.length = 0;
  document.querySelector('#rows').replaceChildren();
  document.querySelector('#empty').hidden = false;
  document.querySelector('#payload').textContent = 'Choose a product and send the order.';
  document.querySelector('#status').textContent = 'Response';
  document.querySelector('#reply').textContent = 'Waiting for a request.';
});
