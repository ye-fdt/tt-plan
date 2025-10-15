import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import TeamAddContainer from "../TeamAddContainer";

/**
 * teams add config
 */
export const teamAddConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * Team add route
   */
  routes: [
    {
      path: "/teamAdd",
      element: <TeamAddContainer />,
    },
  ],
};
