import React from "react";
import { Button } from "@mui/material";
import Formsy, { addValidationRule } from "formsy-react";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import { useTranslation } from "react-i18next";
import CircularProgress from "@mui/material/CircularProgress";

import { Password } from "app/types/user";
import { useComplexButtonStyles } from "app/styles";
import { regexPassword } from "app/utils/regex";

/**
 * Props type
 */
type Props = {
  form: Password;
  handleChange(): void;
  canBeSubmitted(): boolean;
  onSubmit(passwordModel: Password): void;
  loading: boolean | undefined;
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
   * Init button progress button style
   */
  const complexButtonClasses = useComplexButtonStyles();

  /**
   * Init props
   */
  const { form, handleChange, canBeSubmitted, onSubmit, loading } = props;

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
   * Return JSX component
   */
  return (
    <Formsy
      onValidSubmit={onSubmit}
      ref={(form: Password) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        id="code"
        className="mb-16"
        label={t("resetPassword.form.code.label")}
        type="text"
        name="code"
        value={form?.code}
        onChange={handleChange}
        variant="outlined"
        validations={{
          minLength: 6,
        }}
        validationErrors={{
          minLength: t("resetPassword.form.code.validations.minlength"),
        }}
        required={true}
        fullWidth={true}
      />
      <TextFieldFormsy
        id="_password"
        className="mb-16"
        label={t("resetPassword.form.newPassword.label")}
        type="password"
        name="newPassword"
        value={form?.newPassword}
        onChange={handleChange}
        variant="outlined"
        validations={{
          minLength: 8,
          matchRegexp: new RegExp(regexPassword),
        }}
        validationErrors={{
          minLength: t("resetPassword.form.newPassword.validations.minlength"),
          matchRegexp: t(
            "resetPassword.form.newPassword.validations.mustContains"
          ),
        }}
        required={true}
        fullWidth={true}
      />

      <TextFieldFormsy
        id="_passwordConfirm"
        className="mb-16"
        label={t("resetPassword.form.passwordConfirm.label")}
        type="password"
        name="plainPassword"
        value={form?.confirmPassword}
        onChange={handleChange}
        variant="outlined"
        validations={"isPasswordIdentical:newPassword"}
        validationErrors={{
          isPasswordIdentical: t(
            "resetPassword.form.passwordConfirm.validations.identical"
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
        {loading && (
          <CircularProgress
            size={24}
            className={complexButtonClasses.buttonProgress}
          />
        )}
        {t("resetPassword.form.submit")}
      </Button>
    </Formsy>
  );
};
export default FormComponent;
