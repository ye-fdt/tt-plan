import React from 'react'
import { withStyles } from '@mui/styles'
import { useForm } from '@fuse'
import { motion } from 'framer-motion'
import clsx, { ClassValue } from 'clsx'

import { useConnect, useSubmit } from 'app/state/auth'
import { centerTheme } from 'app/styles'
import ContentComponent from './components/ContentComponent'

/**
 * Props type
 */
type Props = {
  classes: {
    root: ClassValue
  }
}

/**
 * Forgot Password Container
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const ForgotPasswordContainer = (props: Props): JSX.Element => {
  /**
   * Init and handle change state
   */
  const { form, handleChange } = useForm({
    email: '',
  })

  /**
   * Init manage edit dialog
   */
  const { canSubmit, setCanSubmit } = useSubmit()

  /**
   * Init dispatch forgot password action
   */
  const { forgotPassword, loading } = useConnect()

  /**
   * Disable button if form invalid
   */
  const disableButton = () => {
    setCanSubmit(false)
  }

  /**
   * Enable button if form invalid
   */
  const enableButton = () => {
    setCanSubmit(true)
  }

  /**
   * Change password
   */
  const onSubmit = (email: string) => {
    forgotPassword(email)
  }

  return (
    <div
      className={clsx(
        props.classes.root,
        'flex flex-col flex-auto flex-no-shrink items-center justify-center p-32',
      )}
    >
      <div className="flex flex-col items-center justify-center w-full">
        <motion.div initial="hidden" animate="show">
          <ContentComponent
            form={form}
            handleChange={handleChange}
            canSubmit={canSubmit}
            disableButton={disableButton}
            enableButton={enableButton}
            onSubmit={onSubmit}
            loading={loading}
          />
        </motion.div>
      </div>
    </div>
  )
}

export default withStyles(centerTheme, { withTheme: true })(
  ForgotPasswordContainer,
)
