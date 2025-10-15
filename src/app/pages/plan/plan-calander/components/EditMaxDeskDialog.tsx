import * as React from "react";
import { useTranslation } from "react-i18next";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import Formsy from "formsy-react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { MaxDesk } from "app/types/maxDesk";

type Props = {
  title: string;
  form: MaxDesk;
  canSubmit: boolean;
  open: any;
  setOpen: any;
  onSubmit(roomModel: MaxDesk): void;
  handleChange(): void;
  disableButton(): void;
  enableButton(): void;
};

const EditMaxDeskDialog = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const {
    title,
    form,
    canSubmit,
    open,
    handleChange,
    onSubmit,
    disableButton,
    enableButton,
    setOpen,
  } = props;

  /**
   * Return content
   */
  return (
    <React.Fragment>
      <Dialog
        sx={{
          "& .MuiPaper-root": {
            width : 350 , 
            textAlign : 'center'
          },
        }}
        open={open}
        onClose={() => setOpen([false, null])}
      >
        <DialogTitle
          id="alert-dialog-title"
          color="#3b4cd7"
          className="text-bold"
        >
          {title}
        </DialogTitle>
        <Formsy
          onValidSubmit={onSubmit}
          onValid={enableButton}
          onInvalid={disableButton}
          ref={(form: MaxDesk) => form}
          className="flex flex-col justify-center"
        >
          <DialogContent>
            <TextFieldFormsy
              className="mb-16"
              type="number"
              name="maxDeskNumber"
              required={true}
              onChange={handleChange}
              variant="outlined"
              value={form?.maxDeskNumber}
            />
          </DialogContent>
          <DialogActions style={{alignSelf : 'center' , marginBottom : 5}}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => setOpen(false)}
            >
              {t("plan.editDialog.cancel")}
            </Button>
            <Button
              data-test="submit"
              type="submit"
              variant="contained"
              color="secondary"
              aria-label="Enregistrer"
              disabled={!canSubmit}
            >
              {t("plan.editDialog.save")}
            </Button>
          </DialogActions>
        </Formsy>
      </Dialog>
    </React.Fragment>
  );
};
export default EditMaxDeskDialog;
