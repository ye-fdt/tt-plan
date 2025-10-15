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
import { EditRoomForm } from "app/types/room";

type Props = {
  title: string;
  form: EditRoomForm;
  canSubmit: boolean;
  open: any;
  setOpen: any;
  onSubmit(roomModel: EditRoomForm): void;
  handleChange(): void;
  disableButton(): void;
  enableButton(): void;
};

const EditRoomDialog = (props: Props) => {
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
            minWidth: 300,
          },
        }}
        open={open[0]}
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
          ref={(form: EditRoomForm) => form}
          className="flex flex-col justify-center"
        >
          <DialogContent>
            <TextFieldFormsy
              className="mb-16"
              type="text"
              name="name"
              label={t("listRoom.form.name.label")}
              required={true}
              validations={{
                minLength: 2,
              }}
              validationErrors={{
                minLength: t("listRoom.form.name.validations.minlength"),
              }}
              onChange={handleChange}
              variant="outlined"
              value={form?.name}
            />
          </DialogContent>
          <DialogActions>
            <Button
              data-test="cancel"
              variant="contained"
              color="primary"
              aria-label="cancel"
              onClick={() => setOpen([false, null])}
            >
              {t("listRoom.editDialog.cancel")}
            </Button>
            <Button
              data-test="submit"
              type="submit"
              variant="contained"
              color="secondary"
              aria-label="Enregistrer"
              disabled={!canSubmit}
            >
              {t("listRoom.editDialog.save")}
            </Button>
          </DialogActions>
        </Formsy>
      </Dialog>
    </React.Fragment>
  );
};
export default EditRoomDialog;
