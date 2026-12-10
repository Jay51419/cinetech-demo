// Products dropdown
const productDropdown = document.querySelector('.nav-dropdown');
const dropdownButton = document.querySelector('.dropdown-toggle');

if (productDropdown && dropdownButton) {
  dropdownButton.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();

    const isOpen = productDropdown.classList.toggle('is-open');
    dropdownButton.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!productDropdown.contains(event.target)) {
      productDropdown.classList.remove('is-open');
      dropdownButton.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      productDropdown.classList.remove('is-open');
      dropdownButton.setAttribute('aria-expanded', 'false');
    }
  });
}

// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (event) => {
      // Keep mobile navigation open when toggling Products
      if (link.classList.contains('dropdown-toggle')) {
        event.preventDefault();
        return;
      }

      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Footer year
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// General enquiry form
const generalQuoteForm = document.getElementById('quote-form');

if (generalQuoteForm) {
  generalQuoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const subject = `CINE TECH enquiry — ${form.get('requirement')}`;

    const body = [
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email')}`,
      `Phone: ${form.get('phone') || 'Not provided'}`,
      `Requirement: ${form.get('requirement')}`,
      '',
      'Message:',
      form.get('message') || 'No additional details provided.'
    ].join('\n');

    window.location.href =
      `mailto:cinetechkriti@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}