import React from 'react'
import { Card, CardContent, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { User } from 'app/types/user'
import FormComponent from './FormComponent'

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
 * Content Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const ContentComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation()

  /**
   * Init props
   */
  const { form, handleChange, canSubmit, disableButton, enableButton, onSubmit, loading } = props

  /**
   * Return JSX content
   */
  return (
    <Card className="w-full max-w-384">
      <CardContent className="flex flex-col items-center justify-center p-32">
        <div className="m-32">
          <img src="assets/images/logos/fondative.png" alt="logo" />
        </div>
        <Typography variant="h6" className="mt-16 mb-32">
          {t('forgotPassword.title')}
        </Typography>
        <FormComponent
          form={form}
          handleChange={handleChange}
          canSubmit={canSubmit}
          disableButton={disableButton}
          enableButton={enableButton}
          onSubmit={onSubmit}
          loading={loading}
        />
        <div className="flex flex-col items-center justify-center pt-32 pb-24">
          <Link className="font-medium" to="/login">
            {t('forgotPassword.goBack')}
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
export default ContentComponent
