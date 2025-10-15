import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Formsy from "formsy-react";
import TextFieldFormsy from "app/common/components/shared-components/TextFieldFromsy";
import { Button, MenuItem, Typography, FormHelperText } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import SelectFormsy from "app/common/components/shared-components/SelectFormsy";
import history from "../../../../../@history";
import { AddUserForm } from "app/types/user";
import { userConstant } from "app/constant/userConstant";
import { TeamTypeResponseApi } from "app/types/team";
import SelectComponent from "app/common/components/shared-components/Select";
import {
  teamConstant,
  teamConstantWithTranslation,
} from "app/constant/teamConstant";
import { userService } from "app/services";
import useDebounce from "app/hooks/useDebounce";

/**
 * Props type
 */
type Props = {
  form: AddUserForm;
  canSubmit: boolean;
  teams: TeamTypeResponseApi | null;
  onSubmit(userModel: AddUserForm): void;
  handleChange(): void;
  setForm(form: AddUserForm): void;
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
  const { form, teams, onSubmit, handleChange, setForm } = props;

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
    if (form.email) {
      setEmailUser(form.email);
    }
  }, [form.email]);

  /**
   * Return JSX content
   */
  return (
    <Formsy
      onValidSubmit={onSubmit}
      ref={(form: AddUserForm) => form}
      className="flex flex-col justify-center"
    >
      <TextFieldFormsy
        className="mb-16"
        type="text"
        name="firstname"
        label={t("userAdd.form.firstName.label")}
        required={true}
        validations={{
          minLength: 2,
        }}
        validationErrors={{
          minLength: t("userAdd.form.firstName.validations.minlength"),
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
        label={t("userAdd.form.lastName.label")}
        required={true}
        validations={{
          minLength: 2,
        }}
        validationErrors={{
          minLength: t("userAdd.form.lastName.validations.minlength"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.lastname}
      />
      <TextFieldFormsy
        type="text"
        className={
          isEmailExist === null || isEmailExist === false ? "mb-16" : ""
        }
        name="email"
        label={t("userAdd.form.email.label")}
        required={true}
        validations={{
          isEmail: true,
        }}
        validationErrors={{
          isEmail: t("userAdd.form.email.validations.email"),
        }}
        onChange={handleChange}
        variant="outlined"
        value={form?.email}
      />
      {isEmailExist !== null ? (
        isEmailExist &&
        form?.email && (
          <FormHelperText style={{ color: "red", marginLeft: 14 }}>
            {t("userAdd.form.email.validations.exist")}
          </FormHelperText>
        )
      ) : (
        <></>
      )}
      <Typography className="text-12 mt-5">
        {t("userAdd.form.roles.label")}
      </Typography>
      <SelectFormsy
        labelId={"selectedRole"}
        id={"selectedRole"}
        key={"selectedRole"}
        name={"selectedRole"}
        className="w-full mb-16"
        required={true}
        value={form.selectedRole}
        placeholder={t("userAdd.form.roles.placeholder")}
        onChange={(e: any) => {
          setForm({
            ...form,
            selectedRole: e.target.value,
          });
        }}
        renderValue={(selected: any) => {
          if (selected.length === 0) {
            return (
              <Typography color={"gray"}>
                {t("userAdd.form.roles.placeholder")}
              </Typography>
            );
          }

          return form.selectedRole.label;
        }}
        IconComponent={KeyboardArrowDownIcon}
      >
        <MenuItem disabled value="">
          <em>{t("userAdd.form.roles.placeholder")}</em>
        </MenuItem>
        {userConstant().selectOptionRoleType?.map((option: any, index) => {
          return (
            <MenuItem key={index} value={option}>
              {option.label}
            </MenuItem>
          );
        })}
      </SelectFormsy>
      <Typography className="text-12" style={{ marginTop: 10 }}>
        {t("userAdd.form.teamType.label")}
      </Typography>
      <SelectComponent
        name={"teamType"}
        displayEmpty={true}
        data={teamConstantWithTranslation().teamTypeOption}
        value={form.teamType}
        placeholder={t("userAdd.form.teamType.placeholder")}
        onChange={(e: any) => {
          const { value } = e.target.value;
          setForm({
            ...form,
            teamType: value,
          });
        }}
        overrideStyle={{
          minWidth: "auto",
          borderRadius: "none",
          height: "auto",
        }}
        fullWidth={true}
        IconComponent={KeyboardArrowDownIcon}
      />
      {form.teamType === teamConstant.teamClient && (
        <>
          <Typography className="text-12" style={{ marginTop: 10 }}>
            {t("userAdd.form.team.label")}
          </Typography>
          <SelectComponent
            name={"team"}
            displayEmpty={true}
            data={teams?.data.filter(
              (team) => team.type === teamConstant.teamClient
            )}
            value={form.team}
            placeholder={t("userAdd.form.team.placeholder")}
            onChange={(e: any) => {
              setForm({
                ...form,
                team: e.target.value,
              });
            }}
            overrideStyle={{
              minWidth: "auto",
              borderRadius: "none",
              height: "auto",
            }}
            fullWidth={true}
            IconComponent={KeyboardArrowDownIcon}
          />
        </>
      )}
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
              pathname: "/users",
            });
          }}
        >
          {t("userAdd.form.cancel")}
        </Button>
        <Button
          data-test="submit"
          className="mt-10"
          type="submit"
          variant="contained"
          color="secondary"
          aria-label="Enregistrer"
          disabled={
            !(
              form.firstname &&
              form.lastname &&
              form.email &&
              form?.selectedRole?.value &&
              !isEmailExist
            )
          }
        >
          {t("userAdd.form.save")}
        </Button>
      </div>
    </Formsy>
  );
};

export default FormComponent;
