// Very small sanitizer for demonstration purposes. For robust sanitization use a library like DOMPurify on the server or client.
export function sanitizeString(input) {
  if (typeof input !== 'string') return input;
  const div = document.createElement('div');
  div.textContent = input; // encodes/escapes input
  return div.innerHTML;
}
