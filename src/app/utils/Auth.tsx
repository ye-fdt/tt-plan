import React, { useEffect, useState } from "react";
import { FuseSplashScreen } from "@fuse";
import { useDispatch } from "react-redux";

import * as UserActions from "app/state/user";
import * as PlanActions from "app/state/plan";
import { showMessage } from "../../@fuse/utils/store/fuse/messageSlice";
import { authService } from "app/services";

/**
 * Auth
 *
 * @returns {JSX.Element}
 */
const Auth = (props: any): JSX.Element => {
  /**
   * Get current location
   */
  const currentLocation = window.location.pathname;

  /**
   * Extract params from current location
   */
  const params: string = currentLocation.substr(
    currentLocation.lastIndexOf("/") + 1,
    currentLocation.length
  );

  /**
   * Extract path from current location
   */
  const path = currentLocation.substr(0, currentLocation.lastIndexOf("/"));

  /**
   * Init auth wait check
   */
  const [waitAuthCheck, setWaitAuthCheck] = useState(true);

  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * Call jwtCheck to test events type
   */
  const authCheck = () => {
    return Promise.all([jwtCheck()]).then(() => {
      setWaitAuthCheck(false);
    });
  };
  /**
   * Effect function from first render
   */
  useEffect(() => {
    authCheck();
  }, []);

  const jwtCheck = () =>
    new Promise((resolve) => {
      authService.on("onAutoLogin", () => {
        if (path === "/planning") {
          PlanActions.loadPlans({});
        }
        /**
         * Sign in and retrieve user data from Api
         */
        authService
          .loadUserSession()
          .then((user: any) => {
            dispatch(UserActions.setUserData(user));
            resolve({});
          })
          .catch((error) => {
            dispatch(showMessage({ message: error }));
            resolve({});
          });
      });

      authService.on("onAutoLogout", (message: string) => {
        if (message) {
          dispatch(showMessage({ message }));
        }

        dispatch(UserActions.logoutUser);

        resolve({});
      });

      authService.on("onBadCredential", (message: string) => {
        if (message) {
          dispatch(showMessage({ message }));
        }
        resolve({});
      });

      authService.on("onNoAccessToken", () => {
        resolve({});
      });

      authService.init();

      return Promise.resolve();
    });

  return waitAuthCheck ? (
    <FuseSplashScreen />
  ) : (
    <React.Fragment children={props.children} />
  );
};

export default Auth;
