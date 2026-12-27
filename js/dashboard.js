async function loadLedgerStats() {
  try {
    const res = await fetch('/api/stats/');
    if (!res.ok) throw new Error('API not connected yet');
    const data = await res.json();
    // Total money is intentionally NOT displayed publicly.
    document.getElementById('totalPads').textContent = Number(data.total_pads).toLocaleString();
    document.getElementById('totalBeneficiaries').textContent = Number(data.total_beneficiaries).toLocaleString();
  } catch (e) {
    document.getElementById('totalPads').textContent = '1,800';
    document.getElementById('totalBeneficiaries').textContent = '620';
  }
}
document.addEventListener('DOMContentLoaded', loadLedgerStats);