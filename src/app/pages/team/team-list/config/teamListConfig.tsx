import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";

import TeamListContainer from "../TeamListContainer";

/**
 * teams list config
 */
export const teamListConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * Team list route
   */
  routes: [
    {
      path: "/teams",
      element: <TeamListContainer />,
    },
  ],
};
