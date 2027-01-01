# PaperCut Store

Open index.html in a browser to preview the storefront. For local hosting, run `python -m http.server 8000` in this folder and visit http://localhost:8000.

The ₹1 checkout uses a UPI link and QR. Receipt submission is currently disabled until a receipt collection service is configured using `PAPERCUT_RECEIPT_ENDPOINT` in config.js. The service must accept a multipart POST with email, reference and screenshot fields. A successful response should only be returned after the submission is received.

Before accepting payments, arrange a private review process and delivery method. Check the incoming bank transaction before approving a purchase. Screenshot reading can assist review but cannot confirm payment. Buyer accounts, AI receipt reading, approval tracking and file delivery are not implemented by this static site. Any package already published in a public repository remains accessible.

PaperCut is distributed under its upstream MIT license. Preserve the copyright and license notices when distributing it.
