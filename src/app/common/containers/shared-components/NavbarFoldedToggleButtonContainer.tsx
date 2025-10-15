import React from 'react'
import { Icon } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'

import NavbarFoldedToggleButtonComponent from 'app/common/components/shared-components/NavbarFoldedToggleButtonComponent'

type Props = {
  children: JSX.Element
  className: string
}
/**
 * Navbar Folded Toggle Button Container
 *
 * @param props
 * @returns {JSX.Element}
 */
const NavbarFoldedToggleButtonContainer = (props: Props): JSX.Element => {
  const dispatch = useDispatch()
  const settings = useSelector(({ fuse }: any) => fuse?.settings?.current)

  return (
    <NavbarFoldedToggleButtonComponent
      dispatch={dispatch}
      settings={settings}
      children={props.children}
      className={props.className}
    />
  )
}

NavbarFoldedToggleButtonContainer.defaultProps = {
  children: <Icon>menu</Icon>,
}

export default NavbarFoldedToggleButtonContainer
