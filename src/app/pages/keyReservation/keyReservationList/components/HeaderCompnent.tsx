import * as React from "react";
import { useTranslation } from "react-i18next";

import { Typography, Toolbar, AppBar } from "@mui/material";
import List from "@mui/icons-material/Reorder";

/**
 * Header Component
 *
 * @returns {JSX.Element}
 */
const HeaderComponent = ({}): JSX.Element => {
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
          data-test="reservationKeyTitle"
        >
          {t("reservationKey.title")}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};
export default HeaderComponent;
