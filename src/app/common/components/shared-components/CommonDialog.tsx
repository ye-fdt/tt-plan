import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

type Props = {
  title: string;
  description: string;
  open: any;
  setOpen: any;
  launchedPlan(): void;
};

const CommonDialog = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { title, description, open, setOpen, launchedPlan } = props;

  /**
   * Return content
   */
  return (
    <React.Fragment>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle
          id="alert-dialog-title"
          color="#3b4cd7"
          className="text-bold"
        >
          {title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {description}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="error">
            {t("teamList.deletePopUp.btnCancel")}
          </Button>
          <Button
            onClick={() => {
              launchedPlan();
              setOpen(false);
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
export default CommonDialog;
