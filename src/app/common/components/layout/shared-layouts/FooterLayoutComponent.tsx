import React from 'react'
import { AppBar, Toolbar } from '@mui/material'
import { ThemeProvider } from '@mui/styles'
import { useSelector } from 'react-redux'

/**
 * Footer Layout Component
 *
 * @returns {JSX.Element}
 */
function FooterLayoutComponent(): JSX.Element {
  const footerTheme = useSelector(({ fuse }: any) => fuse.settings.footerTheme)

  return (
    <ThemeProvider theme={footerTheme}>
      <AppBar id="fuse-footer" className="relative z-10" color="default">
        <Toolbar className="px-16 py-0 flex items-center">
          <div>Powred by Fondative copyright 2019</div>
        </Toolbar>
      </AppBar>
    </ThemeProvider>
  )
}

export default FooterLayoutComponent
