import { makeStyles } from '@mui/styles'

export const useComplexButtonStyles = makeStyles(() => ({
  buttonProgress: {
    color: '#fff',
  },
  verticalCenter: {
    display: 'flex',
    margin: 'auto',
    width: 'max-content',
    marginBottom: 20,
    padding: '15px 40px',
  },
  buttonRound: {
    borderColor: '#f44336',
    color: '#f44336 !important',
    fontSize: '14px',
    padding: '10px 60px',
    borderRadius: '20px',
    cursor: 'pointer',
    width: 'max-content',
    display: 'flex',
    marginTop: '10px',
  },
}))
