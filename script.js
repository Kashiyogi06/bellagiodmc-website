const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-room]').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('roomInput').value = link.dataset.room;
  });
});

document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  if (new Date(data.get('checkout')) <= new Date(data.get('checkin'))) {
    alert('Please select a check-out date after the check-in date.');
    return;
  }
  const message = [
    'Hello Essque Homestay, I would like to enquire about a stay.',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    `Check-in: ${data.get('checkin')}`,
    `Check-out: ${data.get('checkout')}`,
    `Guests: ${data.get('guests')}`,
    `Room preference: ${data.get('room') || 'Not specified'}`,
    `Message: ${data.get('message') || 'Please share availability and rates.'}`
  ].join('\\n');
  // Replace with the official WhatsApp number: country code + number, digits only.
  const whatsappNumber = '918920539617';
  if (whatsappNumber.includes('X')) {
    alert('Demo mode: add the official WhatsApp number in script.js before publishing.');
    return;
  }
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
