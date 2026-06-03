function formatMXN(n) {
  return '$' + Math.round(n).toLocaleString('es-MX');
}

function calcular() {
  const precio       = parseFloat(document.getElementById('calc-precio').value);
  const pctEnganche  = parseFloat(document.getElementById('calc-enganche').value) / 100;
  const anos         = parseFloat(document.getElementById('calc-plazo').value);
  const tasaAnual    = parseFloat(document.getElementById('calc-tasa').value) / 100;

  const enganche     = precio * pctEnganche;
  const credito      = precio - enganche;
  const meses        = anos * 12;
  const r            = tasaAnual / 12;
  const mensualidad  = credito * (r * Math.pow(1 + r, meses)) / (Math.pow(1 + r, meses) - 1);
  const totalPago    = mensualidad * meses + enganche;

  document.getElementById('lbl-precio').textContent    = formatMXN(precio);
  document.getElementById('lbl-enganche').textContent   = Math.round(pctEnganche * 100) + '%';
  document.getElementById('lbl-plazo').textContent      = anos + ' años';
  document.getElementById('lbl-tasa').textContent       = (tasaAnual * 100).toFixed(1) + '%';

  document.getElementById('out-enganche').textContent    = formatMXN(enganche);
  document.getElementById('out-credito').textContent     = formatMXN(credito);
  document.getElementById('out-mensualidad').textContent = formatMXN(mensualidad);
  document.getElementById('out-total').textContent       = formatMXN(totalPago);
}

document.addEventListener('DOMContentLoaded', () => {
  ['calc-precio', 'calc-enganche', 'calc-plazo', 'calc-tasa'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', calcular);
  });
  calcular();
});
