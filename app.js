const dialog = document.querySelector('#checkout');
document.querySelector('#buy').addEventListener('click', () => dialog.showModal());
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
});
const params = new URLSearchParams({
  pa: window.PAPERCUT_UPI_ID,
  pn: window.PAPERCUT_PAYEE,
  am: '1.00',
  cu: 'INR',
  tn: 'PaperCut'
});
document.querySelector('#pay').href = 'upi://pay?' + params.toString();
