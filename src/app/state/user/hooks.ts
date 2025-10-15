import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import * as UserActions from "app/state/user";
import {
  User,
  Password,
  DataLoadUsers,
  UsersTypeResponseApi,
  EditUserForm,
  AddUserForm,
  ProfileForm,
} from "app/types/user";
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
export const useCurrentUser = () => {
  /**
   * Init dispatch
   */
  const dispatch: any = useDispatch();

  /**
   * CallBack function
   * Update my profile
   * @param {ProfileForm} userModel
   */
  const updateProfile = (userModel: ProfileForm) =>
    dispatch(UserActions.updateProfile(userModel));

  /**
   * CallBack function
   * Update current password
   * @param {Password} passwordModel
   */
  const updatePassword = (passwordModel: Password) =>
    dispatch(UserActions.updatePassword(passwordModel));

  /**
   * CallBack function
   * Load users
   * @param {any} data
   */
  const loadUsers = (data: DataLoadUsers) =>
    dispatch(UserActions.loadUsers(data));

  /**
   * CallBack function
   * Load users by id
   * @param {string} id
   */
  const loadUserById = (id: string) => dispatch(UserActions.loadUserById(id));

  /**
   * CallBack function
   * Update user information
   * @param {User} userModel
   */
  const updateUserInformation = (userModel: EditUserForm) =>
    dispatch(UserActions.updateUserInformation(userModel));

  /**
   * CallBack function
   * Register
   * @param {AddUserForm} userModel
   */
  const register = (userModel: AddUserForm) =>
    dispatch(UserActions.register(userModel));

  /**
   * CallBack function
   * Delete user
   * @param {string} id
   */
  const deleteUser = (id: string) => dispatch(UserActions.deleteUser(id));

  /**
   * Get the connected user from global state
   */
  const user: User | null = useSelector(({ user }: State) => user.user);

  /**
   * Get user by id from global state
   */
  const userById: User | null = useSelector(({ user }: State) => user.userById);

  /**
   * Get list of users from global state
   */
  const users: UsersTypeResponseApi | null = useSelector(
    ({ user }: State) => user.users
  );

  /**
   * Get the connected user roles from global state
   */
  const roles: User["roles"] = useSelector(({ user }: State) => user.roles);

  /**
   * Define author access granted
   */
  const accessGranted: boolean = roles && roles.length > 1 ? false : true;

  /**
   * Get loading from global state
   */
  const loading: boolean = useSelector(({ user }: State) => user.loading);

  /**
   * Export callBack functions and states
   */
  return {
    updatePassword,
    updateProfile,
    loadUsers,
    deleteUser,
    loadUserById,
    updateUserInformation,
    register,
    loading,
    user,
    userById,
    users,
    roles,
    accessGranted,
  };
};
