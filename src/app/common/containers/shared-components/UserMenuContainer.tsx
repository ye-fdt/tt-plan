import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import i18next from "i18next";
import * as UserAction from "app/state/user";

import UserMenuComponent from "app/common/components/shared-components/UserMenuComponent";
import { State } from "app/types/store";
import { User } from "app/types/user";
import { useRequest } from "app/state/request";

/**
 * Type event
 */
type Event = {
  currentTarget: React.SetStateAction<null>;
};

/**
 * UserMenuContainer
 *
 * @returns {JSX.Element | null}
 */
const UserMenuContainer = (): JSX.Element | null => {
  const dispatch: any = useDispatch();
  const user: User | any = useSelector(({ user }: State) => user.user);
  const roles: User | any = useSelector(({ user }: State) => user.roles);

  /**
   * Init callBack functions and states
   */
  const { loadNumberPendingRequest, pendingRequest } = useRequest();

  function handleClick(lang: string) {
    i18next.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    flagMenuClose();
  }
  const [userMenu, setUserMenu] = useState(null);
  const [flagMenu, setFlagMenu] = useState(null);

  /**
   * is access granted for admin
   */
  const isAccessGranted = roles?.includes("ROLE_DIRECTOR");

  const isAccessGrantedManager = roles?.includes("ROLE_MANAGER");

  const userMenuClick = (event: Event) => {
    setUserMenu(event.currentTarget);
  };
  const flagMenuClick = (event: Event) => {
    setFlagMenu(event.currentTarget);
  };

  const userMenuClose = () => {
    setUserMenu(null);
  };
  const flagMenuClose = () => {
    setFlagMenu(null);
  };

  const logout = () => {
    dispatch(UserAction.logoutUser());
    userMenuClose();
  };

  useEffect(() => {
    if (user && (isAccessGranted || isAccessGrantedManager)) {
      loadNumberPendingRequest();
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("lang")) {
      let language = localStorage.getItem("lang");
      i18next.changeLanguage(language);
    }
  }, []);

  return user ? (
    <UserMenuComponent
      logout={logout}
      user={user}
      userMenu={userMenu}
      userMenuClick={userMenuClick}
      userMenuClose={userMenuClose}
      flagMenu={flagMenu}
      flagMenuClick={flagMenuClick}
      flagMenuClose={flagMenuClose}
      handleClick={handleClick}
      isAccessGranted={isAccessGranted || isAccessGrantedManager}
      numberPendingRequest={pendingRequest}
    />
  ) : null;
};

export default UserMenuContainer;
