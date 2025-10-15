import React from 'react'
import Error403 from './Error403'
import Error404 from './Error404'
import Error500 from './Error500'

/**
 * Error config routes
 */
export const errorConfig = {
  routes: [
    {
      path: '/error-403',
      element: <Error403 />,
    },
    {
      path: '/error-404',
      element: <Error404 />,
    },
    {
      path: '/error-500',
      element: <Error500 />,
    },
  ],
}
