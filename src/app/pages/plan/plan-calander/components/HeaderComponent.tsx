import * as React from "react";
import { useTranslation } from "react-i18next";

import { Typography, Toolbar, AppBar, Button } from "@mui/material";
import List from "@mui/icons-material/Reorder";
//import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import EditIcon from "@mui/icons-material/Edit";

/**
 * Header Component
 *
 * @returns {JSX.Element}
 */
const HeaderComponent = ({
  isAccessGranted,
  setIsOpenEditDeskNumber,
  launchedPlan,
  //setIsModalLaunchScriptOpen,
}): JSX.Element => {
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
          {t("plan.title")}
        </Typography>

        {isAccessGranted && (
          <>
            <Button
              data-test="linkButton"
              variant="contained"
              color="primary"
              onClick={() => setIsOpenEditDeskNumber(true)}
              style={{ color: "#fff" }}
            >
              <EditIcon style={{ color: "white", marginRight: "12px " }} />
              {t("plan.editDeskBtn")}
            </Button>
            {/* <Button
              data-test="linkButton"
              variant="contained"
              color="primary"
              onClick={() => setIsModalLaunchScriptOpen(true)}
              style={{ color: "#fff" }}
            >
              <AddCircleOutlineIcon
                style={{ color: "white", marginRight: "12px " }}
              />
              {t("plan.btnScript")}
            </Button> */}
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};
export default HeaderComponent;
