import { FuseConfig } from "app/types/fuse";
import React from "react";
import ResetPasswordContainer from "../ResetPasswordContainer";

/**
 * Reset password config
 */
export const resetPasswordConfig: FuseConfig = {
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

  /**
   * Define reset password route
   */
  routes: [
    {
      path: "/reset-password",
      // @ts-ignore
      element: <ResetPasswordContainer />,
    },
  ],
};
