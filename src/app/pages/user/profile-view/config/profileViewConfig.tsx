import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import ProfileViewContainer from "../ProfileViewContainer";

/**
 * Profile view config
 */
export const profileViewConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * Define profile view route
   */
  routes: [
    {
      path: "/profile",
      element: <ProfileViewContainer />,
    },
  ],
};
