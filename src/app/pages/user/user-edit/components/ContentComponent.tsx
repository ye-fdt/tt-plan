import React from "react";
import { Card, CardContent, AppBar, Toolbar, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Puff } from "react-loader-spinner";

import { EditUserForm, User } from "app/types/user";
import FormComponent from "./FormComponent";
import { useGlobalStyles } from "app/styles/globalStyles";
import { TeamTypeResponseApi } from "app/types/team";

/**
 * Props type
 */
type Props = {
  userById: User | null;
  form: EditUserForm;
  canSubmit: boolean;
  isLoading: boolean;
  teams: TeamTypeResponseApi | null;
  setForm(form: EditUserForm): void;
  onSubmit(userModel: EditUserForm): void;
  handleChange(): void;
  disableButton(): void;
  enableButton(): void;
};

/**
 * Content Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const ContentComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * Init props
   */
  const {
    userById,
    form,
    canSubmit,
    isLoading,
    teams,
    setForm,
    onSubmit,
    handleChange,
    disableButton,
    enableButton,
  } = props;

  /**
   * Return JSX content
   */
  return isLoading ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : (
    userById && (
      <Card className="w-full mb-16">
        <AppBar position="static" elevation={0}>
          <Toolbar className="pl-16 pr-8">
            <Typography variant="subtitle1" color="inherit" className="flex-1">
              {t("userEdit.title") +
                " " +
                userById?.firstname +
                " " +
                userById?.lastname}
            </Typography>
          </Toolbar>
        </AppBar>
        <CardContent>
          <FormComponent
            form={form}
            teams={teams}
            canSubmit={canSubmit}
            emailUserById={userById?.email}
            setForm={setForm}
            handleChange={handleChange}
            disableButton={disableButton}
            enableButton={enableButton}
            onSubmit={onSubmit}
          />
        </CardContent>
      </Card>
    )
  );
};

export default ContentComponent;
