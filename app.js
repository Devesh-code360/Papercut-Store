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

const receiptForm = document.querySelector('#receipt-form');
const receiptImage = document.querySelector('#receipt-image');
const receiptPreview = document.querySelector('#receipt-preview');
const receiptStatus = document.querySelector('#receipt-status');
const buyerForm = document.querySelector('#buyer-form');
const paymentElements = document.querySelectorAll('.qr, .upi, #pay, #receipt-form');
paymentElements.forEach(element => { element.hidden = true; });
buyerForm.addEventListener('submit', event => {
  event.preventDefault();
  buyerForm.hidden = true;
  if (!window.PAPERCUT_RECEIPT_ENDPOINT) {
    document.querySelector('#message').textContent = 'Payment is not open yet. Receipt review and delivery still need to be connected.';
    document.querySelector('#back-to-details').hidden = false;
    return;
  }
  paymentElements.forEach(element => { element.hidden = false; });
  document.querySelector('#message').textContent = 'Pay ₹1 using your UPI app, or scan the QR and enter ₹1. Check the payee name before paying.';
  document.querySelector('#back-to-details').hidden = false;
});
document.querySelector('#back-to-details').addEventListener('click', () => {
  buyerForm.hidden = false;
  paymentElements.forEach(element => { element.hidden = true; });
  document.querySelector('#back-to-details').hidden = true;
  document.querySelector('#message').textContent = 'Enter your details to continue to the ₹1 payment.';
});
let previewUrl;
receiptImage.addEventListener('change', () => {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  const file = receiptImage.files[0];
  receiptPreview.hidden = !file;
  if (file) {
    previewUrl = URL.createObjectURL(file);
    receiptPreview.src = previewUrl;
  } else {
    receiptPreview.removeAttribute('src');
  }
});
receiptForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!window.PAPERCUT_RECEIPT_ENDPOINT) {
    receiptStatus.textContent = 'Receipt submission is not available yet. Please contact the store before paying.';
    return;
  }
  const button = receiptForm.querySelector('button[type="submit"]');
  button.disabled = true;
  receiptStatus.textContent = 'Sending your receipt…';
  try {
    const submission = new FormData(receiptForm);
    const buyer = new FormData(buyerForm);
    submission.append('name', buyer.get('name'));
    submission.append('email', buyer.get('email'));
    const response = await fetch(window.PAPERCUT_RECEIPT_ENDPOINT, {
      method: 'POST',
      body: submission
    });
    if (!response.ok) throw new Error('Submission failed');
    receiptStatus.textContent = 'Receipt submitted for review. Access will be provided after payment is confirmed.';
    receiptForm.reset();
    buyerForm.reset();
    buyerForm.hidden = false;
    paymentElements.forEach(element => { element.hidden = true; });
    receiptImage.dispatchEvent(new Event('change'));
  } catch {
    receiptStatus.textContent = 'Your receipt could not be sent. Please try again.';
  } finally {
    button.disabled = false;
  }
});
