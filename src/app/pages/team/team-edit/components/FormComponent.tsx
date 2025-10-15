import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Formsy from "formsy-react";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import { Button, MenuItem, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import SelectFormsy from "app/common/components/shared-components/SelectFormsy";
import history from "../../../../../@history";
import { AddTeamForm, EditTeamForm, Team } from "app/types/team";
import { teamConstantWithTranslation } from "app/constant/teamConstant";
import { User } from "app/types/user";
import SelectMultipleFormsy from "app/common/components/shared-components/SelectMultipleFormsy";
import SketchPickerColor from "app/common/components/shared-components/SketchPickerColor";

/**
 * Props type
 */
type Props = {
  form: EditTeamForm;
  users: User[] | null;
  canSubmit: boolean;
  onSubmit(teamModel: EditTeamForm): void;
  handleChange(): void;
  setForm(form: EditTeamForm): void;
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
   * Init states
   */
  const [isOpen, setIsOpen] = useState(false);
  const toggleColorPicker = () => setIsOpen(!isOpen);

  /**
   * Init props
   */
  const {
    form,
    users,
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
      ref={(form: AddTeamForm) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        className="mb-16"
        type="text"
        name="name"
        label={t("teamEdit.form.name.label")}
        required={true}
        validations={{
          minLength: 2,
        }}
        validationErrors={{
          minLength: t("teamEdit.form.name.validations.minlength"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.name}
      />
      <Typography className="text-12 mt-5">
        {t("teamEdit.form.type.label")}
      </Typography>
      <SelectFormsy
        labelId={"type"}
        id={"type"}
        key={"type"}
        name={"type"}
        className="w-full mb-16"
        value={form.type}
        required={true}
        placeholder={t("teamEdit.form.type.placeholder")}
        onChange={(e: any) => {
          const { value } = e.target.value;
          setForm({
            ...form,
            type: value,
          });
        }}
        renderValue={(selected: any) => {
          if (selected?.length === 0 || !selected) {
            return (
              <Typography color={"gray"}>
                {t("teamEdit.form.type.placeholder")}
              </Typography>
            );
          }
          return teamConstantWithTranslation().teamTypeOption.filter(
            (team) => team.value === selected
          )[0].label;
        }}
        IconComponent={KeyboardArrowDownIcon}
      >
        <MenuItem disabled value="">
          <em>{t("teamEdit.form.type.placeholder")}</em>
        </MenuItem>
        {teamConstantWithTranslation().teamTypeOption?.map(
          (option: any, index) => {
            return (
              <MenuItem key={index} value={option}>
                {option.label}
              </MenuItem>
            );
          }
        )}
      </SelectFormsy>
      <Typography className="text-12 mt-5">
        {t("teamEdit.form.users.label")}
      </Typography>
      <SelectMultipleFormsy
        labelId={"users"}
        id={"users"}
        key={"users"}
        name={"users"}
        value={form?.users || []}
        data={users || []}
        placeholder={t("teamEdit.form.users.placeholder")}
        onChange={(e: any) => {
          const idsSelected = e.target.value;
          setForm({
            ...form,
            users: idsSelected,
          });
        }}
      />
      <div style={{ marginTop: 10 }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={toggleColorPicker}
        >
          {t("teamAdd.form.bgColor")}
        </Button>
        <SketchPickerColor
          name="bgColor"
          form={form}
          color={form.bgColor || "rgb(255, 255, 255)"}
          isOpen={isOpen}
          setForm={setForm}
        />
      </div>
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
              pathname: "/teams",
            });
          }}
        >
          {t("teamEdit.form.cancel")}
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
          {t("teamEdit.form.save")}
        </Button>
      </div>
    </Formsy>
  );
};

export default FormComponent;
