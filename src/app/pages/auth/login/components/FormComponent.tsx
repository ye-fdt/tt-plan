import React from "react";
import { Button, InputAdornment, Icon } from "@mui/material";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import Formsy from "formsy-react";
import { useTranslation } from "react-i18next";
import CircularProgress from "@mui/material/CircularProgress";

import { LoginForm } from "app/types/auth";
import { useComplexButtonStyles } from "app/styles";

/**
 * Props type
 */
type Props = {
  canSubmit: boolean;
  disableButton(): void;
  enableButton(): void;
  onSubmit(form: LoginForm): void;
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
  const { canSubmit, disableButton, enableButton, onSubmit, loading } = props;

  /**
   * Return JSX content
   */
  return (
    <div className="w-full">
      <Formsy
        onValidSubmit={onSubmit}
        onValid={enableButton}
        onInvalid={disableButton}
        ref={(form: LoginForm) => form}
        className="flex flex-col justify-center w-full"
      >
        <TextFieldFormsy
          id="_email"
          className="mb-16"
          type="text"
          name="_email"
          label={t("login.form.email.label")}
          validations="isEmail"
          validationErrors={{
            isEmail: t("login.form.email.validations.email"),
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Icon className="text-20" color="action">
                  email
                </Icon>
              </InputAdornment>
            ),
          }}
          variant="outlined"
          required={true}
        />
        <TextFieldFormsy
          id="_password"
          className="mb-16"
          type="password"
          name="_password"
          label={t("login.form.password.label")}
          validations={{
            minLength: 8,
          }}
          validationErrors={{
            minLength: t("login.form.password.validations.minlength"),
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Icon className="text-20" color="action">
                  vpn_key
                </Icon>
              </InputAdornment>
            ),
          }}
          variant="outlined"
          required={true}
        />
        <Button
          data-test="submit"
          type="submit"
          variant="contained"
          color="primary"
          className="w-full mx-auto mt-16 normal-case"
          aria-label="LOG IN"
          disabled={!canSubmit}
          value="legacy"
        >
          {loading && (
            <CircularProgress
              size={24}
              className={complexButtonClasses.buttonProgress}
            />
          )}
          {t("login.form.submit")}
        </Button>
      </Formsy>
    </div>
  );
};

export default FormComponent;
