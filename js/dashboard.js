// Fetch stats from Django API when backend is connected.
// For now: graceful fallback to demo values.
async function loadLedgerStats() {
  try {
    const res = await fetch('/api/stats/');
    if (!res.ok) throw new Error('API not connected yet');
    const data = await res.json();
    document.getElementById('totalDonated').textContent = Number(data.total_donated).toLocaleString() + ' UGX';
    document.getElementById('totalPads').textContent = Number(data.total_pads).toLocaleString();
    document.getElementById('totalBeneficiaries').textContent = Number(data.total_beneficiaries).toLocaleString();
  } catch (e) {
    // Demo data for frontend preview
    document.getElementById('totalDonated').textContent = '1,250,000 UGX';
    document.getElementById('totalPads').textContent = '1,800';
    document.getElementById('totalBeneficiaries').textContent = '620';
  }
}
document.addEventListener('DOMContentLoaded', loadLedgerStats);