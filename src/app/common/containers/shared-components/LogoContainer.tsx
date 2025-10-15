import React from 'react'
import { makeStyles } from '@mui/styles'

import LogoComponent from 'app/common/components/shared-components/LogoComponent'
import { Theme } from '@mui/material'

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    '& .logo-icon': {
      width: 50,
      height: 35,
      transition: theme?.transitions?.create(['width', 'height'], {
        duration: theme?.transitions?.duration?.shortest,
        easing: theme?.transitions?.easing?.easeInOut,
      }),
    },
    '& .react-badge, & .logo-text': {
      transition: theme?.transitions?.create('opacity', {
        duration: theme?.transitions?.duration?.shortest,
        easing: theme?.transitions?.easing?.easeInOut,
      }),
    },
  },
  reactBadge: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#61DAFB',
  },
}))

/**
 * Logo Container
 *
 * @returns {JSX.Element}
 */
const LogoContainer = (): JSX.Element => {
  const classes = useStyles()

  return <LogoComponent data-test="logo-container" classes={classes} />
}

export default LogoContainer
