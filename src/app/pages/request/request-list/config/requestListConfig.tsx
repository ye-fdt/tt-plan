import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import RequestListContainer from "../RequestListContainer";

/**
 * request list config
 */
export const requestListConfig: FuseConfig = {
  auth: authRoles.ALL_ROLES,

  /**
   * Request list route
   */
  routes: [
    {
      path: "/requests",
      element: <RequestListContainer />,
    },
  ],
};
