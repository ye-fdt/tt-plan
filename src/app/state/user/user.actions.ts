import _ from "../../../@lodash";
import i18n from "i18next";
import { Dispatch } from "react";

import { showMessage } from "../../../@fuse/utils/store/fuse/messageSlice";
import history from "../../../@history";
import { authService, userService } from "app/services";
import {
  User,
  Password,
  DataLoadUsers,
  UsersTypeResponseApi,
  EditUserForm,
  AddUserForm,
  ProfileForm,
} from "app/types/user";
import { Action, State } from "app/types/store";

/**
 * Define user action types
 */
export const SET_USER_DATA = "SET_USER_DATA";
export const USER_LOGGED_OUT = "USER_LOGGED_OUT";
export const LOADING_DONE = "LOADING_DONE";

export const USER_REGISTER_START = " REGISTER_START";
export const USER_REGISTER_SUCCESS = "REGISTER_SUCCESS";
export const USER_REGISTER_FAILURE = "REGISTER_FAILURE";

export const LOAD_USER_START = "LOAD_USER_START";
export const LOAD_USER_SUCCESS = "LOAD_USER_SUCCESS";
export const LOAD_USER_FAILURE = "LOAD_USER_FAILURE";

export const LOAD_USER_BY_ID_START = "LOAD_USER_BY_ID_START";
export const LOAD_USER_BY_ID_SUCCESS = "LOAD_USER_BY_ID_SUCCESS";
export const LOAD_USER_BY_ID_FAILURE = "LOAD_USER_BY_ID_FAILURE";

export const LOAD_USERS_START = "LOAD_USERS_START";
export const LOAD_USERS_SUCCESS = "LOAD_USERS_SUCCESS";
export const LOAD_USERS_FAILURE = "LOAD_USERS_FAILURE";

export const DELETE_USER_START = "DELETE_USER_START";
export const DELETE_USER_SUCCESS = "DELETE_USER_SUCCESS";
export const DELETE_USER_FAILURE = "DELETE_USER_FAILURE";

export const UPDATE_PROFILE_START = "UPDATE_PROFILE_START";
export const UPDATE_PROFILE_SUCCESS = "UPDATE_PROFILE_SUCCESS";
export const UPDATE_PROFILE_FAILURE = "UPDATE_PROFILE_FAILURE";

export const UPDATE_PASSWORD_START = "UPDATE_PASSWORD_START";
export const UPDATE_PASSWORD_SUCCESS = "UPDATE_PASSWORD_SUCCESS";
export const UPDATE_PASSWORD_FAILURE = "UPDATE_PASSWORD_FAILURE";

/**
 * Register user action creator
 *
 * @param {AddUserForm} userModel
 * @returns {Dispatch<Function>}
 */
export function register(userModel: AddUserForm): Dispatch<Function> {
  /**
   * Init data to send
   */
  const data = {
    firstname: userModel.firstname,
    lastname: userModel.lastname,
    email: userModel.email,
    roles: userModel.roles,
    teamId: userModel?.teamId || null,
  };

  return async (dispatch) => {
    dispatch({
      type: USER_REGISTER_START,
      payload: userModel,
    });
    await authService
      .register(data)
      .then(() => {
        history.push({ pathname: "/users" });
        dispatch({
          type: USER_REGISTER_SUCCESS,
        });
        dispatch(
          showMessage({
            message: i18n.t("userAdd.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        if (error && error.errors.email) {
          dispatch(
            showMessage({
              message: i18n.t("userAdd.alert.errors.email"),
              variant: "error",
            })
          );
        }
        dispatch({ type: USER_REGISTER_FAILURE, payload: error });
      });
  };
}

/**
 * Update user profile action creator
 *
 * @param {ProfileForm} userModel
 * @returns {Dispatch<Function>}
 */
export function updateProfile(userModel: ProfileForm): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_PROFILE_START });
    await userService
      .putUserMe(userModel)
      .then((user) => {
        dispatch({
          type: UPDATE_PROFILE_SUCCESS,
          payload: user,
        });
        history.push({
          pathname: "/profile",
        });
        dispatch(
          showMessage({
            message: i18n.t("profileEdit.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("profileEdit.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_PROFILE_FAILURE, payload: error });
      });
  };
}

export function updateUserInformation(
  userModel: EditUserForm
): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: UPDATE_PROFILE_START });
    await userService
      .updateUserInformation(userModel)
      .then((user) => {
        dispatch({
          type: UPDATE_PROFILE_SUCCESS,
          payload: user,
        });
        /**
         * Sign in and retrieve user data from Api
         */
        authService
          .loadUserSession()
          .then((user: any) => {
            dispatch(setUserData(user));
          })
          .catch((error) => {
            dispatch(showMessage({ message: error }));
          });
        history.push({
          pathname: "/users",
        });
        dispatch(
          showMessage({
            message: i18n.t("userEdit.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch(
          showMessage({
            message: i18n.t("userEdit.alert.error"),
            variant: "error",
          })
        );
        dispatch({ type: UPDATE_PROFILE_FAILURE, payload: error });
      });
  };
}

/**
 * Set user data action creator
 *
 * @param {User} user
 * @returns {Dispatch<Function>}
 */
export function setUserData(user: User): Dispatch<Function> {
  return (dispatch) => {
    dispatch({
      type: SET_USER_DATA,
      payload: user,
    });
  };
}

/**
 * Update user settings action creator
 *
 * @param {any} settings
 * @returns {Function}
 */
export function updateUserSettings(settings: any): Function {
  return (dispatch: Dispatch<Function>, getState: () => State) => {
    const oldUser = getState().user.user;
    const user = _.merge({}, oldUser, { data: { settings } });

    return dispatch(setUserData(user));
  };
}

/**
 * logout user action creator
 *
 * @returns { Function }
 */
export function logoutUser(): Function {
  return (dispatch: Dispatch<Action>) => {
    history.push({
      pathname: "/login",
    });

    authService.logout();

    dispatch({ type: USER_LOGGED_OUT });
    dispatch({ type: LOADING_DONE });
  };
}

export function loadUserById(id: string): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: LOAD_USER_BY_ID_START });
    await userService
      .loadUserById(id)
      .then((response) => {
        dispatch({
          type: LOAD_USER_BY_ID_SUCCESS,
          payload: response,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_USER_BY_ID_FAILURE, payload: error });
        dispatch(
          showMessage({ message: i18n.t("userEdit.alert.userNotFound") })
        );
      });
  };
}

/**
 * load all user action
 *
 * @param data
 * @returns {Function}
 */
export function loadUsers(data: DataLoadUsers): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: LOAD_USERS_START });
    await userService
      .getUsers(data)
      .then((users: UsersTypeResponseApi) => {
        dispatch({
          type: LOAD_USERS_SUCCESS,
          payload: users,
        });
      })
      .catch((error) => {
        dispatch({ type: LOAD_USERS_FAILURE, payload: error });
      });
  };
}

/**
 * Update current user password action creator
 *
 * @param {Password} passwordModel
 * @returns {Function}
 */
export function updatePassword(passwordModel: Password): Function {
  return async (dispatch: Dispatch<Function | Action>) => {
    dispatch({ type: UPDATE_PASSWORD_START });
    await userService
      .putPassword(passwordModel)
      .then((response) => {
        dispatch({
          type: UPDATE_PASSWORD_SUCCESS,
          payload: response,
        });
        dispatch(logoutUser());
        dispatch(
          showMessage({
            message: i18n.t("changePassword.alert.success"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: UPDATE_PASSWORD_FAILURE, payload: error });
        dispatch(
          showMessage({
            message: i18n.t("changePassword.alert.error"),
            variant: "error",
          })
        );
      });
  };
}

/**
 * Delete user action creator
 *
 * @param {string} id
 * @returns {Dispatch<Function>}
 */
export function deleteUser(id: string): Dispatch<Function> {
  return async (dispatch) => {
    dispatch({ type: DELETE_USER_START });
    await userService
      .deleteUser(id.split(";")[0])
      .then(() => {
        dispatch(
          loadUsers({
            page: 1,
            limit: 10,
          })
        );
        dispatch({
          type: DELETE_USER_SUCCESS,
          payload: id.split(";")[0],
        });
        dispatch(
          showMessage({
            message: i18n.t("userList.alert.successDelete"),
            variant: "success",
          })
        );
      })
      .catch((error) => {
        dispatch({ type: DELETE_USER_FAILURE, payload: error });

        const errorMessage = error?.response?.data?.message;
        const errorStatus = error?.response?.status;
        if (errorStatus === 500) {
          dispatch(
            showMessage({
              message: i18n.t("userList.alert.errorDelete"),
              variant: "error",
            })
          );
        } else {
          dispatch(
            showMessage({
              message: errorMessage,
              variant: "error",
            })
          );
        }
      });
  };
}
