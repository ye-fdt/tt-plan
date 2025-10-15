import React from "react";
import { AppBar, Hidden, Theme, Toolbar } from "@mui/material";
import { ThemeProvider } from "@mui/styles";

import NavbarMobileToggleButtonContainer from "app/common/containers/shared-components/NavbarMobileToggleButtonContainer";
import UserMenuContainer from "app/common/containers/shared-components/UserMenuContainer";
import { useToolbarLayoutStyles } from "app/styles";
import { User } from "app/types/user";

/**
 * Props type
 */
type Props = {
  config: any;
  user: User | undefined;
  toolbarTheme: Theme | any;
};

/**
 * Toolbar Layout Component
 *
 * @param props
 * @returns {JSX.Element | null}
 */
function ToolbarLayoutComponent(props: Props): JSX.Element | null {
  const { config, user, toolbarTheme } = props;
  const toolbarLayoutClasses = useToolbarLayoutStyles(props);

  return user ? (
    <ThemeProvider theme={toolbarTheme}>
      <AppBar id="fuse-toolbar" className="flex relative z-0" color="primary">
        <Toolbar className="p-0">
          {config.navbar.display && config.navbar.position === "left" && (
            <Hidden lgUp={true}>
              <NavbarMobileToggleButtonContainer className="w-64 h-64 p-0" />
              <div className={toolbarLayoutClasses?.separator} />
            </Hidden>
          )}
          <div className="flex flex-1" />
          <div className="flex">
            <UserMenuContainer />
            <div className={toolbarLayoutClasses?.separator} />
          </div>
          {config.navbar.display && config.navbar.position === "right" && (
            <Hidden lgUp={true}>
              <NavbarMobileToggleButtonContainer />
            </Hidden>
          )}
        </Toolbar>
      </AppBar>
    </ThemeProvider>
  ) : null;
}

export default ToolbarLayoutComponent;
