import { authRoles } from "app/utils";
import { FuseConfig } from "app/types/fuse";
import LoginContainer from "../LoginContainer";
import React from "react";

/**
 * Login config
 */
export const loginConfig: FuseConfig = {
  settings: {
    layout: {
      config: {
        navbar: {
          display: false,
        },
        toolbar: {
          display: false,
        },
        footer: {
          display: false,
        },
        leftSidePanel: {
          display: false,
        },
        rightSidePanel: {
          display: false,
        },
      },
    },
  },
  auth: authRoles.ALL_ROLES,

  /**
   * Define login route
   */
  routes: [
    {
      path: "/login",
      element: <LoginContainer />,
    },
  ],
};
