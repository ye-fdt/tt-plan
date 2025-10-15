import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import TeamEditContainer from "../TeamEditContainer";

/**
 * teams edit config
 */
export const teamEditConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * Team edit route
   */
  routes: [
    {
      path: "/teamEdit/:teamId",
      element: <TeamEditContainer />,
    },
  ],
};
