import React, { Dispatch } from "react";
import { FuseScrollbars, FuseMessage, FuseDialog, FuseSuspense } from "@fuse";
import clsx from "clsx";

import ToolbarLayoutComponent from "./shared-layouts/ToolbarLayoutComponent";
import LeftSideLayoutComponent from "./shared-layouts/LeftSideLayoutComponent";
import NavbarWrapperLayoutComponent from "./shared-layouts/NavbarWrapperLayoutComponent";
import { Theme } from "@mui/material";
import { User } from "app/types/user";
import { Action } from "app/types/store";
import { useRoutes } from "react-router-dom";

/**
 * Type props
 */
type Props = {
  toolbarTheme?: Theme;
  user?: User;
  dispatch?: Dispatch<Action>;
  navbarTheme?: Theme;
  navbar?: string;
  folded?: string;
  foldedAndClosed?: boolean;
  foldedAndOpened?: boolean;
  children?: string;
  config?: any;
  fuseBodyContentClasses?: any;
  routes?: any;
};

/**
 * Layout Content Component
 *
 * @param props
 */
const LayoutContentComponent = (props: Props) => {
  const { children, config, fuseBodyContentClasses, routes } = props;
  const Routes = () => useRoutes(routes);

  return (
    <div
      id="fuse-layout"
      className={clsx(
        fuseBodyContentClasses?.root,
        config?.mode,
        "scroll-" + config?.scroll
      )}
    >
      {config?.leftSidePanel.display && <LeftSideLayoutComponent />}

      <div className="flex flex-1 flex-col overflow-hidden relative">
        {config?.toolbar.display && config?.toolbar.position === "above" && (
          <ToolbarLayoutComponent
            config={config}
            toolbarTheme={props.toolbarTheme}
            user={props.user}
          />
        )}

        <div className={fuseBodyContentClasses?.wrapper}>
          {config?.navbar.display && config?.navbar.position === "left" && (
            <NavbarWrapperLayoutComponent
              config={config}
              dispatch={props.dispatch}
              navbarTheme={props.navbarTheme}
              navbar={props.navbar}
              user={props.user}
              folded={props.folded}
              foldedAndClosed={props.foldedAndClosed}
              foldedAndOpened={props.foldedAndOpened}
            />
          )}

          <div className={fuseBodyContentClasses?.contentWrapper}>
            {config?.toolbar.display &&
              config?.toolbar.position === "below" &&
              config?.toolbar.style === "fixed" && (
                <ToolbarLayoutComponent
                  config={config}
                  toolbarTheme={props.toolbarTheme}
                  user={props.user}
                />
              )}
            <FuseScrollbars
              className={fuseBodyContentClasses?.content}
              scrollToTopOnRouteChange={true}
            >
              {config?.toolbar.display &&
                config?.toolbar.position === "below" &&
                config?.toolbar.style !== "fixed" && (
                  <ToolbarLayoutComponent
                    config={config}
                    toolbarTheme={props.toolbarTheme}
                    user={props.user}
                  />
                )}

              <FuseDialog />

              <FuseSuspense>{routes && <Routes />}</FuseSuspense>
              {children}
            </FuseScrollbars>
          </div>

          {config?.navbar.display && config?.navbar.position === "right" && (
            <NavbarWrapperLayoutComponent
              config={config}
              dispatch={props.dispatch}
              navbarTheme={props.navbarTheme}
              navbar={props.navbar}
              user={props.user}
              folded={props.folded}
              foldedAndClosed={props.foldedAndClosed}
              foldedAndOpened={props.foldedAndOpened}
            />
          )}
        </div>
      </div>
      <FuseMessage />
    </div>
  );
};

export default LayoutContentComponent;
