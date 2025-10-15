import React, { Dispatch } from 'react'
import { IconButton } from '@mui/material'
import _ from '../../../../@lodash'

import { setDefaultSettings } from '../../../../@fuse/utils/store/fuse/settingsSlice'
import { Action } from 'app/types/store'

/**
 * Props type
 */
type Props = {
  dispatch: Dispatch<Action>
  settings: any
  children: JSX.Element
  className: string
}

/**
 * Navbar Folded Toggle Button Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const NavbarFoldedToggleButtonComponent = (props: Props): JSX.Element => {
  const {  settings, children, className } = props
  return (
    <IconButton
    data-test="button"
      className={className}
      onClick={() => {

          setDefaultSettings(
            _.set(
              {},
              'layout.config.navbar.folded',
              !settings.layout.config.navbar.folded,
            ),
          )
      }}
      color="inherit"
    >
      {children}
    </IconButton>
  )
}

export default NavbarFoldedToggleButtonComponent
