import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { makeStyles } from '@mui/styles'

import NavbarMobileToggleFabComponent from 'app/common/components/shared-components/NavbarMobileToggleFabComponent'
import { Theme } from '@mui/material'

/**
 * Styles init
 */
const useStyles = makeStyles((theme: Theme) => ({
  buttonIcon: {
    fontSize: 18,
    transition: theme?.transitions?.create(['transform'], {
      easing: theme?.transitions?.easing?.easeInOut,
      duration: theme?.transitions?.duration?.short,
    }),
  },
  mobileButton: {
    height: 40,
    position: 'absolute',
    zIndex: 99,
    top: 12,
    width: 24,
    borderRadius: 38,
    padding: 8,
    backgroundColor: theme?.palette?.background?.paper,
    transition: theme?.transitions?.create(
      ['background-color', 'border-radius', 'width', 'min-width', 'padding'],
      {
        easing: theme?.transitions?.easing?.easeInOut,
        duration: theme?.transitions?.duration?.shorter,
      }
    ),
    '&:hover': {
      width: 52,
      paddingLeft: 8,
      paddingRight: 8,
    },
    '&?.left': {
      borderBottomLeftRadius: 0,
      borderTopLeftRadius: 0,
      paddingLeft: 4,
      left: 0,
    },

    '&?.right': {
      borderBottomRightRadius: 0,
      borderTopRightRadius: 0,
      paddingRight: 4,
      right: 0,
      '& $buttonIcon': {
        transform: 'rotate(-180deg)',
      },
    },
  },
}))

/**
 * Navbar Mobile Toggle Fab Container
 *
 * @param props
 * @returns {JSX?.Element}
 */
const NavbarMobileToggleFabContainer = (props: any): JSX.Element => {
  const classes = useStyles(props)
  const config = useSelector(({ fuse }: any) => fuse?.settings?.current?.layout?.config)

  const dispatch = useDispatch()

  return (
    <NavbarMobileToggleFabComponent
      dispatch={dispatch}
      config={config}
      classes={classes}
      className={props?.className}
    />
  )
}

NavbarMobileToggleFabContainer.defaultProps = {}

export default NavbarMobileToggleFabContainer
