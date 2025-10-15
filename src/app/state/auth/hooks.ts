import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import * as AuthActions from "app/state/auth";
import { User, Password } from "app/types/user";
import { LoginForm } from "app/types/auth";
import { State } from "app/types/store";

/**
 * Custom hook
 * Manage edit dialog
 */
export const useSubmit = () => {
  const [canSubmit, setCanSubmit] = useState(false);
  return {
    canSubmit,
    setCanSubmit,
  };
};

/**
 * Custom hook
 * Connect to application store
 */
export const useConnect = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Submit Login
   * @param {LoginForm} data
   */
  const login = (data: LoginForm) => dispatch(AuthActions.login(data));

  /**
   * CallBack function
   * Register
   * @param {User} userModel
   */
  const register = (userModel: User) =>
    dispatch(AuthActions.register(userModel));

  /**
   * CallBack function
   * Get password
   * @param {string} email
   */
  const forgotPassword = (email: string) =>
    dispatch(AuthActions.forgotPassword(email));

  /**
   * CallBack function
   * Reset password
   * @param {Password} data
   */
  const resetPassword = (data: Password) =>
    dispatch(AuthActions.resetPassword(data));

  /**
   * Get auth loading from global state
   */
  const loading = useSelector(({ auth }: State) => auth.loading);

  /**
   * Export CallBack functions and states
   */
  return {
    resetPassword,
    login,
    register,
    forgotPassword,
    loading,
  };
};
