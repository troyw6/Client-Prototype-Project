// Sends the comment form to the server without a full page reload,
// shows validation and connection errors, and blocks double submits.
(function () {
  const form = document.getElementById('comment-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('name-error');
  const messageError = document.getElementById('message-error');
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type="submit"]');

  let isSubmitting = false;

  // Shows (or clears) the error under each field and marks the field invalid
  function showFieldErrors(errors) {
    nameError.textContent = errors.name || '';
    messageError.textContent = errors.message || '';
    nameInput.setAttribute('aria-invalid', errors.name ? 'true' : 'false');
    messageInput.setAttribute('aria-invalid', errors.message ? 'true' : 'false');
  }

  function setStatus(text, type) {
    status.textContent = text;
    status.classList.remove('success', 'error');
    if (type) status.classList.add(type);
  }

  function resetButton() {
    isSubmitting = false;
    button.disabled = false;
    button.textContent = 'Post Comment';
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault(); // stop the browser's normal form submit

    // Double-click protection: ignore submits while one is already being sent
    if (isSubmitting) return;
    isSubmitting = true;
    button.disabled = true;
    button.textContent = 'Posting...';

    showFieldErrors({});
    setStatus('');

    try {
      const response = await fetch('/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameInput.value,
          message: messageInput.value,
        }),
      });

      // Error pages may not be JSON, so don't let parsing crash the script
      let data = {};
      try {
        data = await response.json();
      } catch (parseError) {
        data = {};
      }

      if (response.ok) {
        // Reload page 1 so the new comment shows at the top.
        // The button stays disabled until the page reloads.
        window.location.assign('/comments?posted=1');
        return;
      }

      if (response.status === 400 && data.errors) {
        showFieldErrors(data.errors);
        setStatus('Please fix the highlighted fields and try again.', 'error');
      } else {
        setStatus(data.error || 'Something went wrong saving your comment. Please try again.', 'error');
      }
    } catch (networkError) {
      // fetch only throws when the server can't be reached at all
      setStatus("We couldn't reach the server. Check your connection and try again in a moment.", 'error');
    }

    resetButton();
  });
})();