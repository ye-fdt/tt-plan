import _ from '@lodash'
import { useCallback, useState } from 'react'

function useForm(initialState, onSubmit) {
  const [form, setForm] = useState(initialState)

  const handleChange = useCallback((event, editor) => {
    if (event.target) {
      event.persist()
      setForm((form) =>
        _.setIn(
          { ...form },
          event.target.name,
          event.target.type === 'checkbox'
            ? event.target.checked
            : event.target.value,
        ),
      )
    } else {
      setForm((form) => _.setIn({ ...form }, 'body', editor.getData()))
    }
  }, [])

  const resetForm = useCallback(() => {
    if (!_.isEqual(initialState, form)) {
      setForm(initialState)
    }
  }, [form, initialState])

  const setInForm = useCallback((name, value) => {
    setForm((_form) => _.setIn(_form, name, value))
  }, [])

  const handleSubmit = useCallback(
    (event) => {
      if (event) {
        event.preventDefault()
      }
      if (onSubmit) {
        onSubmit()
      }
    },
    [onSubmit],
  )

  return {
    form,
    handleChange,
    handleSubmit,
    resetForm,
    setForm,
    setInForm,
  }
}

export default useForm
