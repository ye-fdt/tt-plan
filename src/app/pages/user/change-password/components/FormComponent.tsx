import React from "react";
import { Button } from "@mui/material";
import Formsy, { addValidationRule } from "formsy-react";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import { useTranslation } from "react-i18next";

import { Password } from "app/types/user";
import { regexPassword } from "app/utils/regex";

/**
 * Props type
 */
type Props = {
  onSubmit(PasswordModel: Password): void;
  handleChange(): void;
  form: Password;
  canBeSubmitted(): boolean;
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
   * validation for confirm btn input
   */
  addValidationRule(
    "isPasswordIdentical",
    function (values, value, otherField) {
      return value === values[otherField];
    }
  );

  /**
   * Init props
   */
  const { onSubmit, handleChange, form, canBeSubmitted } = props;

  /**
   * Return JSX content
   */
  return (
    <Formsy
      onValidSubmit={onSubmit}
      ref={(form: Password) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        id="_currentPassword"
        className="mb-16"
        label={t("changePassword.form.currentPassword.label")}
        type="password"
        name="currentPassword"
        value={form?.currentPassword}
        onChange={handleChange}
        validations={{
          minLength: 8,
          matchRegexp: new RegExp(regexPassword),
        }}
        validationErrors={{
          minLength: t(
            "changePassword.form.currentPassword.validations.minlength"
          ),
          matchRegexp: t(
            "changePassword.form.currentPassword.validations.mustContains"
          ),
        }}
        variant="outlined"
        required={true}
        fullWidth={true}
      />

      <TextFieldFormsy
        id="_newPassword"
        className="mb-16"
        label={t("changePassword.form.newPassword.label")}
        type="password"
        name="newPassword"
        value={form?.newPassword}
        onChange={handleChange}
        validations={{
          minLength: 8,
          matchRegexp: new RegExp(regexPassword),
        }}
        validationErrors={{
          minLength: t("changePassword.form.newPassword.validations.minlength"),
          matchRegexp: t(
            "changePassword.form.newPassword.validations.mustContains"
          ),
        }}
        variant="outlined"
        required={true}
        fullWidth={true}
      />

      <TextFieldFormsy
        id="_confirmPassword"
        className="mb-16"
        label={t("changePassword.form.confirmNewPassword.label")}
        type="password"
        name="confirmPassword"
        value={form?.confirmPassword}
        onChange={handleChange}
        variant="outlined"
        validations={"isPasswordIdentical:newPassword"}
        validationErrors={{
          isPasswordIdentical: t(
            "changePassword.form.confirmNewPassword.validations.identical"
          ),
        }}
        required={true}
        fullWidth={true}
      />

      <Button
        data-test="submit"
        type="submit"
        variant="contained"
        color="primary"
        className="w-224 mx-auto mt-16"
        aria-label="Reset"
        disabled={!canBeSubmitted}
      >
        {t("changePassword.form.save")}
      </Button>
    </Formsy>
  );
};
export default FormComponent;
