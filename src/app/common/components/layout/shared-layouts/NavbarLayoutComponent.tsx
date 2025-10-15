import React from "react";
import { AppBar } from "@mui/material";
import { FuseScrollbars } from "@fuse";
import clsx, { ClassValue } from "clsx";

import UserNavbarHeaderContainer from "app/common/containers/shared-components/UserNavbarHeaderContainer";
import LogoContainer from "app/common/containers/shared-components/LogoContainer";
import { useNavbarLayoutStyles } from "app/styles";
import NavigationLeftContainer from "app/common/containers/shared-components/NavigationLeftContainer";

/**
 * Props type
 */
type Props = {
  className: ClassValue;
};

/**
 * Navbar Layout Component
 *
 * @param props
 * @returns {JSX.Element}
 */
function NavbarLayoutComponent(props: Props): JSX.Element {
  const navbarLayoutClasses = useNavbarLayoutStyles();

  return (
    <div
      className={clsx("flex flex-col overflow-hidden h-full", props.className)}
    >
      <AppBar
        data-test="navbar"
        position="static"
        elevation={0}
        className="flex flex-row items-center flex-shrink h-64 min-h-64 pl-20 pr-12"
      >
        <div className="flex flex-1 pr-8">
          <LogoContainer />
        </div>
      </AppBar>
      <FuseScrollbars
        data-test="scrollBar"
        className={clsx(navbarLayoutClasses.content)}
        option={{ suppressScrollX: true }}
      >
        <UserNavbarHeaderContainer />
        <NavigationLeftContainer layout="vertical" />
      </FuseScrollbars>
    </div>
  );
}

export default NavbarLayoutComponent;
