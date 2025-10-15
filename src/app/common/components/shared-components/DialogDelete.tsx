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
  data: any;
  title: string;
  description: string;
  open: any;
  setOpen: any;
  deleteData(id: string): string;
};

const DialogDelete = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { data, title, description, open, setOpen, deleteData } = props;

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
          {title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {description}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen([false, null])} color="error">
            {t("teamList.deletePopUp.btnCancel")}
          </Button>
          <Button
            onClick={() => {
              deleteData(data.id);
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
export default DialogDelete;
