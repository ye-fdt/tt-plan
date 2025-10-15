import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import UsersListContainer from "../UsersListContainer";

/**
 * User list config
 */
export const userListConfig: FuseConfig = {
  auth: authRoles.ALL_ROLES,

  /**
   * User list route
   */
  routes: [
    {
      path: "/users",
      element: <UsersListContainer />,
    },
  ],
};
