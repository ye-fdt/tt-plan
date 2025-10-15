import React from 'react'
import { Icon } from '@mui/material'
import { useDispatch } from 'react-redux'

import NavbarMobileToggleButtonComponent from 'app/common/components/shared-components/NavbarMobileToggleButtonComponent'

/**
 * Props type
 */
type Props = {
  children: JSX.Element
  className: string
}

/**
 * Navbar Mobile Toggle Button Container
 *
 * @param props
 * @returns {JSX.Element}
 */
const NavbarMobileToggleButtonContainer = (props?: Props | any): JSX.Element => {
  const dispatch = useDispatch()

  return (
    <NavbarMobileToggleButtonComponent
      dispatch={dispatch}
      className={props.className}
      children={props.children}
    />
  )
}

NavbarMobileToggleButtonContainer.defaultProps = {
  children: <Icon>menu</Icon>,
}

export default NavbarMobileToggleButtonContainer
