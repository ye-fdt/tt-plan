import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";

import RoomAddContainer from "../RoomAddContainer";

/**
 * room add config
 */
export const roomAddConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * room route
   */
  routes: [
    {
      path: "/roomAdd",
      element: <RoomAddContainer />,
    },
  ],
};
