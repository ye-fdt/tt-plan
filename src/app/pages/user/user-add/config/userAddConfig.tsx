import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import UserAddContainer from "../UserAddContainer";

/**
 * User add config
 */
export const userAddConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * User add route
   */
  routes: [
    {
      path: "/userAdd",
      element: <UserAddContainer />,
    },
  ],
};
