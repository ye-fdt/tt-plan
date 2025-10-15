import { Dispatch } from "react";
import i18n from "i18next";

import { authService } from "app/services";
import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import * as UserActions from "app/state/user";
import history from "../../../@history";
import { User, Password } from "app/types/user";
import { LoginForm } from "app/types/auth";

/**
 * Define auth action types
 */
export const LOGIN_START = "LOGIN_START";
export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGIN_FAILURE = "LOGIN_FAILURE";

export const REGISTER_START = " REGISTER_START";
export const REGISTER_SUCCESS = "REGISTER_SUCCESS";
export const REGISTER_FAILURE = "REGISTER_FAILURE";

export const ACTIVATE_ACCOUNT_SUCCESS = "ACTIVATE_ACCOUNT_SUCCESS";
export const ACTIVATE_ACCOUNT_FAILURE = "ACTIVATE_ACCOUNT_FAILURE";

export const FORGOT_PASSWORD_START = "FORGOT_PASSWORD_START";
export const FORGOT_PASSWORD_SUCCESS = "FORGOT_PASSWORD_SUCCESS";
export const FORGOT_PASSWORD_FAILURE = "FORGOT_PASSWORD_FAILURE";

export const RESET_PASSWORD_START = "RESET_PASSWORD_START";
export const RESET_PASSWORD_SUCCESS = "RESET_PASSWORD_SUCCESS";
export const RESET_PASSWORD_FAILURE = "RESET_PASSWORD_FAILURE";

/**
 * Login action creator
 *
 * @param {string} _email
 * @param {string} _password
 * @returns {Dispatch<Function>}
 */
export function login({ _email, _password }: LoginForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: LOGIN_START,
    });
    await authService
      .login(_email, _password)
      .then((user: any) => {
        dispatch(UserActions.setUserData(user));
        history.push({ pathname: "/planning" });
        return dispatch({
          type: LOGIN_SUCCESS,
        });
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("login.alert.error"),
          })
        );
        return dispatch({
          type: LOGIN_FAILURE,
          payload: error,
        });
      });
  };
}

/**
 * Register user action creator
 *
 * @param {User} userModel
 * @returns {Dispatch<Function>}
 */
export function register(userModel: User): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({
      type: REGISTER_START,
      payload: userModel,
    });
    await authService
      .register(userModel)
      .then(() => {
        history.push({ pathname: "/confirm-email/confirm-email" });
        dispatch(
          {
            type: REGISTER_SUCCESS,
          },
          dispatch(showMessage({ message: i18n.t("userAdd.alert.success") }))
        );
      })
      .catch((error) => {
        if (error && error.errors.email) {
          dispatch(
            showMessage({ message: i18n.t("userAdd.alert.errors.email") })
          );
        }
        dispatch({ type: REGISTER_FAILURE, payload: error });
      });
  };
}

/**
 * Forgot password action creator
 *
 * @param {string} email
 * @returns {Dispatch<Function>}
 */
export function forgotPassword(email: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: FORGOT_PASSWORD_START });
    await authService
      .forgotPassword(email)
      .then(() => {
        dispatch({
          type: FORGOT_PASSWORD_SUCCESS,
        });
        dispatch(
          showMessage({
            message: i18n.t("forgotPassword.alert.success"),
            variant: "success",
          })
        );
        history.push({
          pathname: "/reset-password",
        });
      })
      .catch((error) => {
        dispatch({ type: FORGOT_PASSWORD_FAILURE, payload: error });
        dispatch(
          showMessage({
            message: i18n.t("forgotPassword.alert.error"),
            variant: "error",
          })
        );
      });
  };
}

/**
 * Reset user password action creator
 *
 * @param {Password} data
 * @returns {Dispatch<Function>}
 */
export function resetPassword(data: Password): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: RESET_PASSWORD_START });
    await authService
      .resetPassword(data)
      .then((data) => {
        return dispatch(
          {
            type: RESET_PASSWORD_SUCCESS,
            payload: data,
          },
          dispatch(UserActions.logoutUser()),
          dispatch(
            showMessage({ message: i18n.t("resetPassword.alert.success") })
          )
        );
      })
      .catch((error) =>
        dispatch(
          { type: RESET_PASSWORD_FAILURE, payload: error },
          showMessage({ message: i18n.t("resetPassword.alert.error") })
        )
      );
  };
}
