import React from 'react'
import { Card, CardContent, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { Password } from 'app/types/user'
import FormComponent from './FormComponent'

/**
 * Props type
 */
type Props = {
  onSubmit(PasswordModel: Password): void
  handleChange(): void
  form: Password
  canBeSubmitted(): boolean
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
  const { onSubmit, handleChange, form, canBeSubmitted } = props

  /**
   * Return JSX content
   */
  return (
    <Card className="w-full max-w-384">
      <CardContent className="flex flex-col items-center justify-center p-32">
        <img className="w-128 m-32" src="assets/images/logos/fondative.png" alt="logo" />

        <Typography variant="h6" className="mt-16 mb-32">
          {t('changePassword.title')}
        </Typography>

        <FormComponent
          onSubmit={onSubmit}
          form={form}
          handleChange={handleChange}
          canBeSubmitted={canBeSubmitted}
        />

        <div className="flex flex-col items-center justify-center pt-32 pb-24">
          <Link className="font-medium" to="/profile">
            {t('changePassword.goBack')}
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
export default ContentComponent
