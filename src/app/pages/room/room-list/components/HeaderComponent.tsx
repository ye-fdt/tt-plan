import * as React from "react";
import { Typography, Toolbar, AppBar, Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import List from "@mui/icons-material/Reorder";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { Link } from "react-router-dom";

/**
 * Header Component
 *
 * @returns {JSX.Element}
 */
const HeaderComponent = ({ isAccessGranted }): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Return TSX content
   */
  return (
    <AppBar position="static" elevation={0} data-test="appBar">
      <Toolbar className="pl-16 pr-8">
        <List style={{ color: "white", marginRight: "12px " }} />
        <Typography
          variant="subtitle1"
          color="inherit"
          className="flex-1"
          data-test="UserTitle"
        >
          {t("listRoom.title")}
        </Typography>

        {isAccessGranted && (
          <Button
            data-test="linkButton"
            variant="contained"
            color="primary"
            component={Link}
            to="/roomAdd"
            style={{ color: "#fff" }}
          >
            <AddCircleOutlineIcon
              style={{ color: "white", marginRight: "12px " }}
            />
            {t("listRoom.addRoom")}
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};
export default HeaderComponent;
