import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import KeyReservationContainer from "../KeyReservationContainer";

/**
 * reservation list config
 */
export const reservationKeyConfig: FuseConfig = {
  auth: authRoles.ALL_ROLES,

  /**
   * reservation key list route
   */
  routes: [
    {
      path: "/key-management",
      element: <KeyReservationContainer />,
    },
  ],
};
