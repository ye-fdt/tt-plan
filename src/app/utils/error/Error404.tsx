import React from 'react'
import { Typography } from '@mui/material'
import { Link } from 'react-router-dom'

/**
 * Error404
 *
 * @returns {JSX.Element}
 */
const Error404 = (): JSX.Element => {
  return (
    <div className="flex flex-col flex-1 items-center justify-center p-16">
      <div className="max-w-512 text-center">
        <Typography variant="h1" color="inherit" className="font-medium mb-16">
          404
        </Typography>

        <Typography variant="h5" color="textSecondary" className="mb-16">
          Page introuvable
        </Typography>

        <Link className="font-medium" to="/profile">
          Retourner à la page d'accueil
        </Link>
      </div>
    </div>
  )
}

export default Error404
