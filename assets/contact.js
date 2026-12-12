const copy = document.querySelector('.copy-email');
const feedback = document.querySelector('.copy-status');
const address = document.querySelector('.email span').textContent;
let reset;

if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      feedback.textContent = 'Email copied';
    } catch {
      feedback.textContent = 'Select the address to copy it manually.';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { feedback.textContent = ''; }, 3000);
  });
}
