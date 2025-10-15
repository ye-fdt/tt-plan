import React, { useEffect, useState } from "react";
import Formsy from "formsy-react";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import { Button, FormHelperText } from "@mui/material";
import { useTranslation } from "react-i18next";

import history from "../../../../../@history";
import { ProfileForm, User } from "app/types/user";
import { userService } from "app/services";
import useDebounce from "app/hooks/useDebounce";

/**
 * Props type
 */
type Props = {
  onSubmit(userModel: ProfileForm): void;
  canSubmit: boolean;
  user: User | null;
  handleChange(): void;
  form: ProfileForm;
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
   * Init props
   */
  const {
    onSubmit,
    canSubmit,
    user,
    handleChange,
    form,
    disableButton,
    enableButton,
  } = props;

  /**
   * Init states
   */
  const [emailUser, setEmailUser] = useState("");
  const [isEmailExist, setIsEmailExist] = useState(null);
  const emailUserDebounce = useDebounce(emailUser, 500);

  useEffect(() => {
    if (emailUserDebounce) {
      const fetchData = async () => {
        await userService
          .checkUserByEmail(emailUserDebounce)
          .then((result: any) => {
            if (result?.data === false) {
              setIsEmailExist(result?.data);
            } else {
              setIsEmailExist(result);
            }
          })
          .catch((error) => {});
      };
      fetchData();
    }
  }, [emailUserDebounce]);

  /**
   * Hook to get value of email
   */
  useEffect(() => {
    if (form.email !== user.email) {
      setEmailUser(form.email);
    }
  }, [form.email]);

  /**
   * Return JSX content
   */
  return (
    <Formsy
      onValidSubmit={onSubmit}
      onValid={enableButton}
      onInvalid={disableButton}
      ref={(form: ProfileForm) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        className="mb-16"
        type="text"
        name="firstname"
        label={t("profileEdit.form.firstName.label")}
        required={true}
        validations={{
          minLength: 2,
        }}
        validationErrors={{
          minLength: t("profileEdit.form.firstName.validations.minlength"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.firstname}
      />
      <TextFieldFormsy
        id="_lastname"
        className="mb-16"
        type="text"
        name="lastname"
        label={t("profileEdit.form.lastName.label")}
        required={true}
        validations={{
          minLength: 2,
        }}
        validationErrors={{
          minLength: t("profileEdit.form.lastName.validations.minlength"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.lastname}
      />
      <TextFieldFormsy
        className={
          isEmailExist === null || isEmailExist === false ? "mb-16" : ""
        }
        type="text"
        name="email"
        label={t("profileEdit.form.email.label")}
        required={true}
        validations="isEmail"
        validationErrors={{
          isEmail: t("profileEdit.form.email.validations.email"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.email}
      />
      {isEmailExist !== null ? (
        isEmailExist &&
        form?.email && (
          <FormHelperText style={{ color: "red", marginLeft: 14 }}>
            {t("userEdit.form.email.validations.exist")}
          </FormHelperText>
        )
      ) : (
        <></>
      )}
      <div className="flex flex-1 flex-col items-end justify-end md:flex-row md:items-end">
        <Button
          data-test="cancel"
          className="mr-12"
          variant="contained"
          color="primary"
          aria-label="Enregistrer"
          onClick={() => {
            history.push({
              pathname: "/profile",
            });
          }}
        >
          {t("profileEdit.form.cancel")}
        </Button>
        <Button
          data-test="submit"
          type="submit"
          variant="contained"
          color="secondary"
          aria-label="Enregistrer"
          disabled={!canSubmit}
        >
          {t("profileEdit.form.save")}
        </Button>
      </div>
    </Formsy>
  );
};

export default FormComponent;
