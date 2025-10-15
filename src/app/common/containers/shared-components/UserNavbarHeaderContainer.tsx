import React from 'react'
import { makeStyles } from '@mui/styles'
import { useSelector } from 'react-redux'

import UserNavbarHeaderComponent from 'app/common/components/shared-components/UserNavbarHeaderComponent'
import { Theme } from '@mui/material'
import { State } from 'app/types/store'

/**
 * Init style
 */
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    '&.user': {
      '& .username, & .email': {
        transition: theme?.transitions?.create('opacity', {
          duration: theme?.transitions?.duration?.shortest,
          easing: theme?.transitions?.easing?.easeInOut,
        }),
      },
    },
  },
  avatar: {
    width: 72,
    height: 72,
    position: 'absolute',
    top: 92,
    padding: 8,
    background: theme?.palette?.background?.default,
    boxSizing: 'content-box',
    left: '50%',
    transform: 'translateX(-50%)',
    transition: theme?.transitions?.create('all', {
      duration: theme?.transitions?.duration?.shortest,
      easing: theme?.transitions?.easing?.easeInOut,
    }),
    '& > img': {
      borderRadius: '50%',
    },
  },
}))

/**
 * User Navbar Header Container
 *
 * @returns {JSX?.Element | null}
 */
const UserNavbarHeaderContainer = (): JSX.Element | null => {
  const user = useSelector(({ user }: State) => user?.user)

  const classes = useStyles()

  return user ? <UserNavbarHeaderComponent user={user} classes={classes} /> : null
}

export default UserNavbarHeaderContainer
