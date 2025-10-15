import React from 'react'
import { Typography } from '@mui/material'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const WelcomeComponent = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col flex-no-grow items-center text-white p-16 text-center md:p-128 md:items-start md:flex-no-shrink md:flex-1 md:text-left">
      <motion.div initial="hidden" animate="show">
        <img
          className="w-128 mb-32"
          src="assets/images/logos/fondative.png"
          alt="logo"
        />
      </motion.div>

      <motion.div initial="hidden" animate="show">
        <Typography variant="h3" color="inherit" className="font-light">
          {t('sharedComponent.welcomeComponent.title')}
        </Typography>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0 } }}
      >
        <Typography
          variant="subtitle1"
          color="inherit"
          className="max-w-512 mt-16"
        >
          {t('sharedComponent.welcomeComponent.description')}
        </Typography>
      </motion.div>
    </div>
  )
}
export default WelcomeComponent
