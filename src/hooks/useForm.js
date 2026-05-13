import { useState, useCallback } from 'react'

const useForm = (initialValues, validate, onSubmit) => {
  const [values, setValues]   = useState(initialValues)
  const [errors, setErrors]   = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }, [errors])

  const handleBlur = useCallback((e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    if (validate) {
      const validationErrors = validate(values)
      setErrors((prev) => ({ ...prev, [name]: validationErrors[name] || '' }))
    }
  }, [validate, values])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    setSubmitSuccess(false)
    setSubmitError(null)

    const allTouched = Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    setTouched(allTouched)

    const validationErrors = validate ? validate(values) : {}
    const hasErrors = Object.values(validationErrors).some(Boolean)

    if (hasErrors) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    try {
      await onSubmit(values)
      setSubmitSuccess(true)
      setValues(initialValues)
      setTouched({})
      setErrors({})
    } catch (err) {
      setSubmitError(err.message || 'Error al enviar el formulario')
    } finally {
      setSubmitting(false)
    }
  }, [values, validate, onSubmit, initialValues])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setSubmitSuccess(false)
    setSubmitError(null)
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    submitting,
    submitSuccess,
    submitError,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  }
}

export default useForm
