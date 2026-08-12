const FOMO_MESSAGES = [
  ["🔥 PRECIO DE LANZAMIENTO ACTIVO", "Hoy accedés por USD 17 en lugar de USD 21."],
  ["✨ MINI APP INCLUIDA", "Se entrega con tu compra, sin pagar un extra."],
  ["💗 TU PRIMER EBOOK CUENTA", "Con esta compra ya empezás a formar tu colección."],
  ["🎁 REGALO EXCLUSIVO", "Completando los 3 ebooks recibís un contenido que no se vende por separado."]
];
let fomoIndex = 0;
function showFomo() {
  document.querySelector('.fomo-popup')?.remove();
  const [title, message] = FOMO_MESSAGES[fomoIndex];
  fomoIndex = (fomoIndex + 1) % FOMO_MESSAGES.length;
  const popup = document.createElement('div');
  popup.className = 'fomo-popup';
  popup.setAttribute('role', 'status');
  popup.innerHTML = '<button type="button" aria-label="Cerrar aviso">×</button><span></span><p></p><small>● MESA INCLUSIVA</small>';
  popup.querySelector('span').textContent = title;
  popup.querySelector('p').textContent = message;
  popup.querySelector('button').addEventListener('click', () => popup.remove());
  document.body.appendChild(popup);
  window.setTimeout(() => popup.remove(), 5200);
}
window.setTimeout(showFomo, 6500);
window.setInterval(showFomo, 17000);
document.querySelectorAll('details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) document.querySelectorAll('details[open]').forEach((other) => { if (other !== item) other.open = false; });
  });
});