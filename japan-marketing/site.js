const dialog = document.getElementById('inquiry');
const brief = document.getElementById('brief');
const inquiryStatus = document.getElementById('inquiry-status');

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('open-inquiry').addEventListener('click', () => {
  inquiryStatus.textContent = '';
  dialog.showModal();
});

document.getElementById('close-inquiry').addEventListener('click', () => dialog.close());

brief.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(brief);
  const message = [
    'JAPAN MARKETING — Inquiry',
    'Company: ' + form.get('brand'),
    'Email: ' + form.get('email'),
    'Plans: ' + form.get('ambition'),
  ].join('\n\n');

  const mailto = 'mailto:takafumi@horii-hd.co.jp'
    + '?subject=' + encodeURIComponent('Japan Marketing inquiry: ' + form.get('brand'))
    + '&body=' + encodeURIComponent(message);
  window.location.href = mailto;
  inquiryStatus.textContent = 'Your email app should open now. If it does not, write to takafumi@horii-hd.co.jp.';
});
