export const required  = (msg = 'Required') => (v) => (!v || !v.trim()) ? msg : null;
export const minLength = (n) => (v) => v && v.trim().length < n ? `Min ${n} characters` : null;
export const maxLength = (n) => (v) => v && v.trim().length > n ? `Max ${n} characters` : null;
export const isEmail   = () => (v) => v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Invalid email' : null;

export function validateField(value, validators = []) {
  for (const fn of validators) {
    const err = fn(value);
    if (err) return err;
  }
  return null;
}

export function validateForm(values, schema) {
  const errors = {};
  for (const field in schema) {
    const err = validateField(values[field], schema[field]);
    if (err) errors[field] = err;
  }
  return errors;
}

export const contactSchema = {
  name:    [required(), minLength(2), maxLength(60)],
  email:   [required(), isEmail()],
  subject: [required(), minLength(4), maxLength(80)],
  message: [required(), minLength(20), maxLength(1000)],
};
