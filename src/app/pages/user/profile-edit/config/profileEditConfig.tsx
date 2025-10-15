import React from 'react'
import { authRoles } from 'app/utils'
import { FuseConfig } from 'app/types/fuse'
import ProfileEditContainer from '../ProfileEditContainer'

/**
 * Profile edit config
 */
export const profileEditConfig: FuseConfig = {
  auth: authRoles.ROLE_SUPER_ADMIN,

  /**
   * Profile edit route
   */
  routes: [
    {
      path: '/profileEdit/:userId',
      element: <ProfileEditContainer />,
    },
  ],
}
