import { Theme } from "@mui/material";
import { makeStyles } from "@mui/styles";

export const useToolbarLayoutStyles = makeStyles((theme: Theme) => ({
  separator: {
    width: 1,
    height: 64,
    backgroundColor: theme?.palette?.divider,
  },
}));
