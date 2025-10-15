import React from "react";
import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import ReservationCalanderContainer from "../ReservationCalanderContainer";

/**
 * reservation list config
 */
export const reservationCalenderConfig: FuseConfig = {
  auth: authRoles.ALL_ROLES,

  /**
   * reservation calender list route
   */
  routes: [
    {
      path: "/reservations-calender",
      element: <ReservationCalanderContainer />,
    },
  ],
};
