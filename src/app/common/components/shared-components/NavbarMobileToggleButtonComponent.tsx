import React, { Dispatch } from "react";
import { Icon, IconButton } from "@mui/material";

import {navbarToggleMobile} from "../../../../@fuse/utils/store/fuse/navbarSlice";
import { Action } from "app/types/store";

/**
 * Props type
 */
type Props = {
  dispatch: Dispatch<Action>;
  children: JSX.Element;
  className: string;
};

/**
 * Navbar Mobile Toggle Button Component
 *
 * @param props
 * @returns {JSX.Element}
 */
const NavbarMobileToggleButtonComponent = (props: Props): JSX.Element => {
  const { className, children , dispatch } = props;
  return (
    <IconButton
      id="_toggleButton"
      data-test="button"
      className={className}
      onClick={() => dispatch(navbarToggleMobile())}
      color="inherit"
      disableRipple={true}
    >
      {children}
    </IconButton>
  );
};

NavbarMobileToggleButtonComponent.defaultProps = {
  children: <Icon>menu</Icon>,
};

export default NavbarMobileToggleButtonComponent;
