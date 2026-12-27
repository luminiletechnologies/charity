const form = document.getElementById('donateForm');
const typeSelect = document.getElementById('donationType');
const amountInput = document.getElementById('amount');

// Preset amounts on type change
const presets = {
  girl: 6000,
  bulk: 50000,
  general: 10000,
  mothers: 20000,
  boy: 15000,
  youth: 15000
};

// Pre-fill from URL query (?type=girl&amount=6000)
const params = new URLSearchParams(window.location.search);
if (params.get('type')) {
  typeSelect.value = params.get('type');
  amountInput.value = params.get('amount') || presets[params.get('type')] || 6000;
}

typeSelect.addEventListener('change', () => {
  amountInput.value = presets[typeSelect.value] || 6000;
});

// Quick amount buttons
document.querySelectorAll('.quick-amounts button').forEach(btn => {
  btn.addEventListener('click', () => {
    amountInput.value = btn.dataset.amt;
  });
});

// Submit — placeholder until Django API is connected
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const payload = {
    type: typeSelect.value,
    amount: Number(amountInput.value),
    method: document.getElementById('method').value,
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    anonymous: document.getElementById('anonymous').checked
  };
  console.log("Donation payload ready for Django:", payload);
  alert(`Ready to send to Django backend:\n${JSON.stringify(payload, null, 2)}`);
  // Later: fetch('/api/donations/initiate/', {method:'POST', body: JSON.stringify(payload)...})
});