import { makeStyles } from "@mui/styles";

export const useTitleStyles = makeStyles(() => ({
  title: {
    marginLeft: 12,
    marginTop: 12,
    fontSize: 40,
    fontWeight: "600",
    backgroundImage: "linear-gradient(to left,  white  , #1e293b )",
    backgroundClip: "text",
    color: "transparent",
  },
}));
