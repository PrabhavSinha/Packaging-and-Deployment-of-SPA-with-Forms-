import { useState, useCallback } from 'react';
import { validateField, validateForm } from '../utils/validation';

export function useForm(initialValues, schema) {
  const [values,  setValues]  = useState(initialValues);
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(value, schema[name]) }));
    }
  }, [touched, schema]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(value, schema[name]) }));
  }, [schema]);

  const handleSubmit = useCallback((onSuccess) => (e) => {
    e.preventDefault();
    setSubmitted(true);
    const allTouched = Object.keys(initialValues).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const allErrors = validateForm(values, schema);
    setErrors(allErrors);
    if (Object.keys(allErrors).length === 0) onSuccess(values);
  }, [values, schema, initialValues]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }, [initialValues]);

  const getFieldError = (name) => (touched[name] || submitted) ? errors[name] : null;
  const isValid = Object.keys(validateForm(values, schema)).length === 0;

  return { values, errors, touched, submitted, handleChange, handleBlur, handleSubmit, reset, getFieldError, isValid };
}
