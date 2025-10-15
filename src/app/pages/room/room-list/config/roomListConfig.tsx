import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import RoomListContainer from "../RoomListContainer";

/**
 * Room list config
 */
export const roomListConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * Room list route
   */
  routes: [
    {
      path: "/rooms",
      element: <RoomListContainer />,
    },
  ],
};
