import { FuseConfig } from 'app/types/fuse'
import React from 'react'
import ChangePasswordContainer from '../ChangePasswordContainer'

/**
 * Change password config
 */
export const changePasswordConfig: FuseConfig = {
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
   * Define change password route
   */
  routes: [
    {
      path: '/change-password',
      element: <ChangePasswordContainer />,
    },
  ],
}
