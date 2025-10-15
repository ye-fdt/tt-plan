import React from 'react'
import { Button } from '@mui/material'
import Formsy from 'formsy-react'
import TextFieldFormsy  from 'app/common/components/shared-components/TextFieldFromsy'
import { useTranslation } from 'react-i18next'
import CircularProgress from '@mui/material/CircularProgress'

import { useComplexButtonStyles } from 'app/styles'
import { User } from 'app/types/user'

/**
 * Props type
 */
type Props = {
  form: User
  handleChange(): void
  canSubmit: boolean
  disableButton(): void
  enableButton(): void
  onSubmit(email: string): void
  loading: boolean | undefined
}

/**
 * Form Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const FormComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation()

  /**
   * Init complex buttom style
   */
  const complexButtonClasses = useComplexButtonStyles()

  /**
   * Init props
   */
  const { form, handleChange, canSubmit, disableButton, enableButton, onSubmit, loading } = props

  /**
   * Return JSX content
   */
  return (
    <Formsy
      onValidSubmit={onSubmit}
      onValid={enableButton}
      onInvalid={disableButton}
      ref={(form: User) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        id="_email"
        className="mb-16"
        label={t('forgotPassword.form.email.label')}
        type="email"
        name="email"
        value={form?.email}
        onChange={handleChange}
        variant="outlined"
        validations="isEmail"
        validationErrors={{
          isEmail: t('forgotPassword.form.email.validations.email'),
        }}
        required={true}
        fullWidth={true}
      />
      <Button
        data-test="submit"
        type="submit"
        variant="contained"
        color="primary"
        className="w-224 mx-auto mt-16"
        aria-label="Reset"
        disabled={!canSubmit}
      >
        {loading && <CircularProgress size={24} className={complexButtonClasses.buttonProgress} />}
        {t('forgotPassword.form.submit')}
      </Button>
    </Formsy>
  )
}
export default FormComponent
