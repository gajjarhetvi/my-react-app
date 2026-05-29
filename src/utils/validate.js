const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact({ name, email, phone }) {
  const errors = {};
  const n = (name || '').trim();
  const e = (email || '').trim();
  const p = (phone || '').trim();

  if (n.length === 0) errors.name = 'Name is required';
  else if (n.length > 100) errors.name = 'Max 100 chars';

  if (e.length > 0 && !EMAIL_RE.test(e)) errors.email = 'Invalid email';
  if (p.length > 0 && !/^[0-9+\-\s]{7,15}$/.test(p)) errors.phone = 'Invalid phone';

  return errors;
}