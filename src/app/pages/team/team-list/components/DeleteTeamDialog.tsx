import * as React from "react";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Team } from "app/types/team";

type Props = {
  team: Team | any;
  open: any;
  setOpen: any;
  deleteTeam(id: string): string;
};

const DeleteTeamDialog = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { team, open, setOpen, deleteTeam } = props;

  /**
   * Return content
   */
  return (
    <React.Fragment>
      <Dialog open={open[0]} onClose={() => setOpen([false, null])}>
        <DialogTitle
          id="alert-dialog-title"
          color="#3b4cd7"
          className="text-bold"
        >
          {t("teamList.deletePopUp.title")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {t("teamList.deletePopUp.description")}
            {" " + team?.name + " ?"}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen([false, null])} color="error">
            {t("teamList.deletePopUp.btnCancel")}
          </Button>
          <Button
            onClick={() => {
              deleteTeam(team.id);
              setOpen([false, null]);
            }}
            autoFocus
            color="success"
          >
            {t("teamList.deletePopUp.btnConfirm")}
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};
export default DeleteTeamDialog;
