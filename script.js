const cartCount = document.querySelector('.cart-count');
const toast = document.querySelector('.toast');
let count = 0;
document.querySelectorAll('.add-cart').forEach(button => button.addEventListener('click', () => {
  count += 1;
  cartCount.textContent = count.toLocaleString('fa-IR');
  toast.textContent = `${button.dataset.name} به سبد خرید اضافه شد`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}));
document.querySelectorAll('.wish').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('selected');
  button.textContent = button.classList.contains('selected') ? '♥' : '♡';
}));
const menu = document.querySelector('.menu-btn');
menu.addEventListener('click', () => {
  const nav = document.querySelector('.main-nav');
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', !open);
  nav.style.display = open ? '' : 'flex';
  if (!open) { nav.style.position = 'absolute'; nav.style.top = '65px'; nav.style.right = '0'; nav.style.left = '0'; nav.style.padding = '20px'; nav.style.background = '#101522'; nav.style.zIndex = '4'; nav.style.justifyContent = 'center'; }
});
