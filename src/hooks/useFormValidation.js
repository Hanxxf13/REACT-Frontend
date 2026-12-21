import { useCallback, useRef, useState } from 'react';

export function useFormState(initialValues, validateFn) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const valuesRef = useRef(values);
  valuesRef.current = values;

  const touchedRef = useRef(touched);
  touchedRef.current = touched;

  const validateRef = useRef(validateFn);
  validateRef.current = validateFn;

  const initialRef = useRef(initialValues);

  const setFormValues = useCallback((nextOrUpdater) => {
    const resolved =
      typeof nextOrUpdater === 'function'
        ? nextOrUpdater(valuesRef.current)
        : nextOrUpdater;
    valuesRef.current = resolved;
    setValues(resolved);
  }, []);

  const setFieldValue = useCallback((name, value) => {
    const next = { ...valuesRef.current, [name]: value };
    valuesRef.current = next;
    setValues(next);
    if (touchedRef.current[name] && validateRef.current) {
      const nextErrors = validateRef.current(next);
      setErrors((prevErrs) => ({
        ...prevErrs,
        [name]: nextErrors[name] || '',
      }));
    }
  }, []);

  const handleBlur = useCallback((name) => {
    const nextTouched = { ...touchedRef.current, [name]: true };
    touchedRef.current = nextTouched;
    setTouched(nextTouched);
    if (validateRef.current) {
      const nextErrors = validateRef.current(valuesRef.current);
      setErrors((prevErrs) => ({
        ...prevErrs,
        [name]: nextErrors[name] || '',
      }));
    }
  }, []);

  const validateAll = useCallback(() => {
    if (!validateRef.current) return { valid: true, errors: {} };
    const currentVals = valuesRef.current;
    const allErrors = validateRef.current(currentVals);
    const allTouched = Object.keys(currentVals).reduce((acc, k) => {
      acc[k] = true;
      return acc;
    }, {});
    touchedRef.current = allTouched;
    setTouched(allTouched);
    setErrors(allErrors);
    const hasError = Object.values(allErrors).some(Boolean);
    return { valid: !hasError, errors: allErrors };
  }, []);

  const resetForm = useCallback((nextValues) => {
    const hasExplicitValues =
      nextValues &&
      typeof nextValues === 'object' &&
      typeof nextValues.preventDefault !== 'function';
    const resolved = hasExplicitValues ? nextValues : initialRef.current;
    valuesRef.current = resolved;
    touchedRef.current = {};
    setValues(resolved);
    setErrors({});
    setTouched({});
  }, []);

  return {
    values,
    errors,
    touched,
    setValues: setFormValues,
    setFieldValue,
    handleBlur,
    validateAll,
    resetForm,
  };
}
