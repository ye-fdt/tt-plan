import React, { Dispatch } from 'react'
import { Fab, Icon, Tooltip } from '@mui/material'
import clsx from 'clsx'

import * as navbarSliceAction from '../../../../@fuse/utils/store/fuse/navbarSlice'
import { Action } from 'app/types/store'

/**
 * Props type
 */
type Props = {
  dispatch: Dispatch<Action>
  config: any
  classes: any
  className: string
}

/**
 * Navbar Mobile Toggle Fab Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const NavbarMobileToggleFabComponent = (props: Props): JSX.Element => {
  const {  config, classes, className } = props
  return (
    <Tooltip
      title="Show Navigation"
      placement={config?.navbar?.position === 'left' ? 'right' : 'left'}
    >
      <Fab
        className={clsx(
          classes?.mobileButton,
          config?.navbar?.position,
          className,
        )}
        data-test="button"
        onClick={() => navbarSliceAction?.navbarToggleMobile()}
        disableRipple={true}
      >
        <Icon className={classes?.buttonIcon} color="action">
          menu
        </Icon>
      </Fab>
    </Tooltip>
  )
}

export default NavbarMobileToggleFabComponent
