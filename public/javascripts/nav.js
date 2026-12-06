// Opens and closes the navigation menu on small screens.
// Without JavaScript the links simply stay visible, so the site still works.
(function () {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  if (!header || !toggle || !links) return;

  // Tells the CSS that the menu button can be used
  header.classList.add('has-js');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    links.classList.toggle('is-open', open);
  }

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  // A <button> responds to click, Enter and Space automatically
  toggle.addEventListener('click', function () {
    setOpen(!isOpen());
  });

  // Escape closes the menu and puts focus back on the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
})();