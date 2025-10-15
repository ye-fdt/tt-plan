import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import PlanCalanderContainer from "../PlanCalanderContainer";

/**
 * plan list config
 */
export const planListConfig: FuseConfig = {
  auth: authRoles.ALL_ROLES,

  /**
   * plan list route
   */
  routes: [
    {
      path: "/planning",
      element: <PlanCalanderContainer />,
    },
  ],
};
