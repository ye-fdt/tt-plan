import { FuseConfig } from 'app/types/fuse'
import React from 'react'
import ForgotPasswordContainer from '../ForgotPasswordContainer'

/**
 * Forgot password config
 */
export const forgotPasswordConfig: FuseConfig = {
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
   * Define forgot password route
   */
  routes: [
    {
      path: '/forgot-password',
      element: <ForgotPasswordContainer />,
    },
  ],
}
