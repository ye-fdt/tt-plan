import React, { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";

import AppContext from "app/AppContext";
import LayoutBodyComponent from "app/common/components/layout/LayoutBodyComponent";
import LayoutContentComponent from "app/common/components/layout/LayoutContentComponent";
import { useFuseBodyContentStyles } from "app/styles";
import { State } from "app/types/store";

/**
 * Type props
 */
type Props = {
  children: string;
};

/**
 * LayoutContainer
 *
 * @param props
 * @returns {JSX.Element}
 */
function LayoutContainer(props: Props): JSX.Element {
  const config = useSelector(
    ({ fuse }: any) => fuse.settings.current.layout.config
  );

  const appContext: any = useContext(AppContext);
  const fuseBodyContentClasses = useFuseBodyContentStyles(props);
  const { routes } = appContext;

  const dispatch = useDispatch();
  const navbarTheme = useSelector(
    ({ fuse }: any) => fuse.settings.current.theme.navbar
  );

  const navbar = useSelector(({ fuse }: any) => fuse.navbar);
  const user: any = useSelector(({ user }: State) => user.user);
  const folded = config.navbar.folded;
  const foldedAndClosed = folded && !navbar.foldedOpen;
  const foldedAndOpened = folded && navbar.foldedOpen;
  const toolbarTheme = useSelector(
    ({ fuse }: any) => fuse.settings.current.layout.config.toolbar
  );
  switch (config?.scroll) {
    case "body": {
      return (
        <LayoutBodyComponent
          children={props.children}
          config={config}
          fuseBodyContentClasses={fuseBodyContentClasses}
          routes={routes}
          dispatch={dispatch}
          navbarTheme={navbarTheme}
          navbar={navbar}
          user={user}
          folded={folded}
          foldedAndClosed={foldedAndClosed}
          foldedAndOpened={foldedAndOpened}
          toolbarTheme={toolbarTheme}
        />
      );
    }
    case "content":
    default: {
      return (
        <LayoutContentComponent
          children={props.children}
          config={config}
          fuseBodyContentClasses={fuseBodyContentClasses}
          routes={routes}
          dispatch={dispatch}
          navbarTheme={navbarTheme}
          navbar={navbar}
          user={user}
          folded={folded}
          foldedAndClosed={foldedAndClosed}
          foldedAndOpened={foldedAndOpened}
          toolbarTheme={toolbarTheme}
        />
      );
    }
  }
}

export default LayoutContainer;
