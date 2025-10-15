import React from "react";
import { Navigate } from "react-router-dom";
import { FuseUtils } from "@fuse";

import { userConfig } from "app/pages/user/userConfig";
import { teamConfig } from "app/pages/team/teamConfig";
import { authConfig } from "app/pages/auth/authConfig";
import { requestConfig } from "app/pages/request/requestConfig";
import { planConfig } from "app/pages/plan/planConfig";
import { reservationConfig } from "app/pages/reservation/reservationConfig";
import { KeyReservationConfig } from "app/pages/keyReservation/keyReservationConfig";
import { roomConfig } from "app/pages/room/roomConfig";
import { errorConfig } from "app/utils/error/errorConfig";

/**
 * Define app routes
 */
const routeConfigs = [
  ...authConfig,
  ...userConfig,
  ...teamConfig,
  ...requestConfig,
  ...planConfig,
  ...roomConfig,
  ...reservationConfig,
  ...KeyReservationConfig,
  errorConfig,
];

const routes = [
  // if you want to make whole app auth protected by default change defaultAuth for example:
  // ...FuseUtils.generateRoutesFromConfigs(routeConfigs, ['admin','staff','user']),
  // The individual route configs which has auth option won't be overridden.
  ...FuseUtils.generateRoutesFromConfigs(routeConfigs, null),
  {
    path: "/",
    exact: true,
    element: <Navigate to="/planning" />,
  },
];

export default routes;
