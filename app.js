const dialog = document.querySelector('#checkout');
document.querySelector('#buy').addEventListener('click', () => dialog.showModal());
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
});
try {
  const url = new URL(window.PAPERCUT_CHECKOUT_URL);
  if (url.protocol === 'https:') {
    const pay = document.querySelector('#pay');
    pay.href = url.href;
    pay.hidden = false;
    document.querySelector('#message').textContent = 'Continue to the payment provider to complete your ₹1 payment.';
  }
} catch { /* Checkout remains unavailable until a valid link is configured. */ }
