import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import UserEditContainer from "../UserEditContainer";

/**
 * User edit config
 */
export const userEditConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * User edit route
   */
  routes: [
    {
      path: "/userEdit/:userId" || "/userAdd",
      element: <UserEditContainer />,
    },
  ],
};
