import React from "react";
import { Card, CardContent, AppBar, Toolbar, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Puff } from "react-loader-spinner";

import { User } from "app/types/user";
import FormComponent from "./FormComponent";
import { useGlobalStyles } from "app/styles/globalStyles";
import { AddTeamForm, Team } from "app/types/team";

/**
 * Props type
 */
type Props = {
  users: User[] | null;
  form: AddTeamForm;
  canSubmit: boolean;
  isLoading: boolean;
  setForm(form: AddTeamForm): void;
  onSubmit(teamModel: AddTeamForm): void;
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
    users,
    form,
    canSubmit,
    isLoading,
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
    <Card className="w-full mb-16">
      <AppBar position="static" elevation={0}>
        <Toolbar className="pl-16 pr-8">
          <Typography variant="subtitle1" color="inherit" className="flex-1">
            {t("teamAdd.title")}
          </Typography>
        </Toolbar>
      </AppBar>
      <CardContent>
        <FormComponent
          form={form}
          users={users}
          canSubmit={canSubmit}
          setForm={setForm}
          handleChange={handleChange}
          disableButton={disableButton}
          enableButton={enableButton}
          onSubmit={onSubmit}
        />
      </CardContent>
    </Card>
  );
};

export default ContentComponent;
