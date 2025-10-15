import { makeStyles } from '@mui/styles'
import { Theme } from '@mui/material/styles'
import { red } from '@mui/material/colors'

export const useMaterialCardStyles = makeStyles((theme: Theme) => ({
  root: {
    maxWidth: '80%',
    alignItems: 'center',
    marginLeft: '10%',
    marginBottom: 10,
  },
  content: {
    marginRight: 'auto',
  },
  media: {
    height: 0,
    paddingTop: '56.25%', // 16:9
  },
  expand: {
    transform: 'rotate(0deg)',
    marginLeft: 'auto',
  },
  expandOpen: {
    transform: 'rotate(180deg)',
  },
  avatar: {
    backgroundColor: red[500],
  },
  layoutHeader: {
    height: 'auto',
    minHeight: 'auto',
  },
}))
