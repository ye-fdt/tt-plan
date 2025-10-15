import React from "react";
import { useTranslation } from "react-i18next";
import Formsy from "formsy-react";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import { Button } from "@mui/material";

import history from "../../../../../@history";
import { useSelectStyles } from "app/styles/select.style";
import { AddRoomForm, Room } from "app/types/room";

/**
 * Props type
 */
type Props = {
  form: Room;
  canSubmit: boolean;
  onSubmit(requestModel: AddRoomForm): void;
  handleChange(): void;
  setForm(form: Room): void;
  disableButton(): void;
  enableButton(): void;
};

/**
 * Form Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const FormComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Select classes
   */
  const selectClasses = useSelectStyles();

  /**
   * Init props
   */
  const {
    form,
    canSubmit,
    onSubmit,
    handleChange,
    setForm,
    disableButton,
    enableButton,
  } = props;

  /**
   * Return JSX content
   */
  return (
    <Formsy
      onValidSubmit={onSubmit}
      onValid={enableButton}
      onInvalid={disableButton}
      ref={(form: AddRoomForm) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        className="mb-16"
        type="text"
        name="name"
        label={t("roomAdd.form.name.label")}
        required={true}
        validations={{
          minLength: 2,
        }}
        validationErrors={{
          minLength: t("roomAdd.form.name.validations.minlength"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.name}
      />
      <div
        className="flex flex-1 flex-col items-end justify-end md:flex-row md:items-end"
        style={{ marginTop: 10 }}
      >
        <Button
          data-test="cancel"
          className="mr-12 mt-10"
          variant="contained"
          color="primary"
          aria-label="cancel"
          onClick={() => {
            history.push({
              pathname: "/rooms",
            });
          }}
        >
          {t("roomAdd.form.cancel")}
        </Button>
        <Button
          data-test="submit"
          className="mt-10"
          type="submit"
          variant="contained"
          color="secondary"
          aria-label="Enregistrer"
          disabled={!canSubmit}
        >
          {t("roomAdd.form.save")}
        </Button>
      </div>
    </Formsy>
  );
};

export default FormComponent;
