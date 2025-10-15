import React, { Dispatch } from "react";
import { FuseScrollbars, FuseMessage, FuseDialog, FuseSuspense } from "@fuse";
import clsx from "clsx";

import ToolbarLayoutComponent from "./shared-layouts/ToolbarLayoutComponent";
import FooterLayoutComponent from "./shared-layouts/FooterLayoutComponent";
import LeftSideLayoutComponent from "./shared-layouts/LeftSideLayoutComponent";
import NavbarWrapperLayoutComponent from "./shared-layouts/NavbarWrapperLayoutComponent";
import { Theme } from "@mui/material";
import { User } from "app/types/user";
import { Action } from "app/types/store";
import { useRoutes } from "react-router-dom";

/**
 * Props type
 */
type Props = {
  toolbarTheme?: Theme | undefined;
  user?: User;
  dispatch?: Dispatch<Action>;
  navbarTheme?: Theme | undefined;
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
 * Layout Body Component
 *
 * @param props
 * @returns  {JSX?.Element}
 */
const LayoutBodyComponent = (props: Props): JSX.Element => {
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
      {config?.leftSidePanel?.display && <LeftSideLayoutComponent />}

      <div className="flex flex-1 flex-col overflow-hidden relative">
        {config?.toolbar?.display &&
          config?.toolbar?.style === "fixed" &&
          config?.toolbar?.position === "above" && (
            <ToolbarLayoutComponent
              config={config}
              toolbarTheme={props?.toolbarTheme}
              user={props?.user}
            />
          )}
        <FuseScrollbars
          className="overflow-auto"
          scrollToTopOnRouteChange={true}
        >
          {config?.toolbar?.display &&
            config?.toolbar?.style !== "fixed" &&
            config?.toolbar?.position === "above" && (
              <ToolbarLayoutComponent
                config={config}
                toolbarTheme={props?.toolbarTheme}
                user={props?.user}
              />
            )}

          <div className={fuseBodyContentClasses?.wrapper}>
            {config?.navbar?.display && config?.navbar?.position === "left" && (
              <NavbarWrapperLayoutComponent
                config={config}
                dispatch={props?.dispatch}
                navbarTheme={props?.navbarTheme}
                navbar={props?.navbar}
                user={props?.user}
                folded={props?.folded}
                foldedAndClosed={props?.foldedAndClosed}
                foldedAndOpened={props?.foldedAndOpened}
              />
            )}

            <div className={fuseBodyContentClasses?.contentWrapper}>
              {config?.toolbar?.display &&
                config?.toolbar?.position === "below" && (
                  <ToolbarLayoutComponent
                    config={config}
                    toolbarTheme={props?.toolbarTheme}
                    user={props?.user}
                  />
                )}

              <div className={fuseBodyContentClasses?.content}>
                <FuseDialog />
                <FuseSuspense>{routes && <Routes />} </FuseSuspense>

                {children}
              </div>

              {config?.footer?.display &&
                config?.footer?.position === "below" && (
                  <FooterLayoutComponent />
                )}
            </div>

            {config?.navbar?.display &&
              config?.navbar?.position === "right" && (
                <NavbarWrapperLayoutComponent
                  config={config}
                  dispatch={props?.dispatch}
                  navbarTheme={props?.navbarTheme}
                  navbar={props?.navbar}
                  user={props?.user}
                  folded={props?.folded}
                  foldedAndClosed={props?.foldedAndClosed}
                  foldedAndOpened={props?.foldedAndOpened}
                />
              )}
          </div>

          {config?.footer?.display &&
            config?.footer?.style !== "fixed" &&
            config?.footer?.position === "above" && <FooterLayoutComponent />}
        </FuseScrollbars>

        {config?.footer?.display &&
          config?.footer?.style === "fixed" &&
          config?.footer?.position === "above" && <FooterLayoutComponent />}
      </div>
      <FuseMessage />
    </div>
  );
};

export default LayoutBodyComponent;
