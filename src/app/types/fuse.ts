import { JSXElementConstructor } from 'react'
import { RouteObject } from 'react-router-dom'

export type FuseConfig = {
  settings?: {
    layout: {
      config: {
        navbar: {
          display: boolean
        }
        toolbar: {
          display: boolean
        }
        footer: {
          display: boolean
        }
        leftSidePanel: {
          display: boolean
        }
        rightSidePanel: {
          display: boolean
        }
      }
    }
  }
  auth?: string[]
  routes: RouteObject[]
}
