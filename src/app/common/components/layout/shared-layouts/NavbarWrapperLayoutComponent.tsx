import React from "react";
import { Drawer, Hidden } from "@mui/material";
import { ThemeProvider } from "@mui/styles";
import clsx from "clsx";

import * as navbarSliceAction from "../../../../../@fuse/utils/store/fuse/navbarSlice";
import NavbarMobileToggleFabContainer from "app/common/containers/shared-components/NavbarMobileToggleFabContainer";
import NavbarLayoutComponent from "./NavbarLayoutComponent";
import { useNavbarWrapperStyles } from "app/styles";
import { User } from "app/types/user";

/**
 * Props type
 */
type Props = {
  config: any;
  dispatch?: any;
  navbarTheme?: any;
  navbar?: any;
  folded?: string;
  foldedAndClosed?: boolean;
  foldedAndOpened?: boolean;
  user?: User;
};

/**
 * NavbarWrapperLayoutComponent
 *
 * @param props
 * @returns {JSX.Element}
 */
function NavbarWrapperLayoutComponent(props: Props): JSX.Element | null {
  const navbarWrapperClasses = useNavbarWrapperStyles();
  const {
    config,
    dispatch,
    navbarTheme,
    navbar,
    user,
    folded,
    foldedAndClosed,
    foldedAndOpened,
  } = props;

  return user ? (
    <React.Fragment>
      <ThemeProvider theme={navbarTheme}>
        <div
          id="fuse-navbar"
          className={clsx(
            navbarWrapperClasses?.wrapper,
            folded && navbarWrapperClasses?.wrapperFolded
          )}
        >
          <Hidden mdDown={true}>
            <div
              data-test="event"
              className={clsx(
                navbarWrapperClasses?.navbar,
                folded && navbarWrapperClasses?.folded,
                foldedAndOpened && navbarWrapperClasses?.foldedAndOpened,
                foldedAndClosed && navbarWrapperClasses?.foldedAndClosed
              )}
              onMouseEnter={() =>
                foldedAndClosed &&
                dispatch(navbarSliceAction.navbarOpenFolded())
              }
              onMouseLeave={() =>
                foldedAndOpened &&
                dispatch(navbarSliceAction.navbarCloseFolded())
              }
            >
              <NavbarLayoutComponent
                className={navbarWrapperClasses?.navbarContent}
              />
            </div>
          </Hidden>

          <Hidden lgUp={true}>
            <Drawer
              anchor={config.navbar.position}
              variant="temporary"
              open={navbar.mobileOpen}
              classes={{
                paper: navbarWrapperClasses?.navbar,
              }}
              data-test="drawer"
              onClose={() => dispatch(navbarSliceAction.navbarCloseMobile())}
              ModalProps={{
                keepMounted: true, // Better open performance on mobile.
              }}
            >
              <NavbarLayoutComponent
                className={navbarWrapperClasses?.navbarContent}
              />
            </Drawer>
          </Hidden>
        </div>
      </ThemeProvider>

      {config.navbar.display && !config.toolbar.display && (
        <Hidden lgUp={true}>
          <NavbarMobileToggleFabContainer />
        </Hidden>
      )}
    </React.Fragment>
  ) : null;
}

export default NavbarWrapperLayoutComponent;
