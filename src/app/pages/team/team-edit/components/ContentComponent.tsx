import React from "react";
import { Card, CardContent, AppBar, Toolbar, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Puff } from "react-loader-spinner";

import { User } from "app/types/user";
import FormComponent from "./FormComponent";
import { useGlobalStyles } from "app/styles/globalStyles";
import { EditTeamForm, Team } from "app/types/team";

/**
 * Props type
 */
type Props = {
  teamById: Team | null;
  users: User[] | null;
  form: EditTeamForm;
  canSubmit: boolean;
  isLoading: boolean;
  isLoadingUser: boolean;
  setForm(form: EditTeamForm): void;
  onSubmit(teamModel: EditTeamForm): void;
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
    teamById,
    users,
    form,
    canSubmit,
    isLoading,
    isLoadingUser,
    setForm,
    onSubmit,
    handleChange,
    disableButton,
    enableButton,
  } = props;

  /**
   * Return JSX content
   */
  return isLoading || isLoadingUser ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : (
    teamById && (
      <Card className="w-full mb-16">
        <AppBar position="static" elevation={0}>
          <Toolbar className="pl-16 pr-8">
            <Typography variant="subtitle1" color="inherit" className="flex-1">
              {t("teamEdit.title") + " " + teamById?.name}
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
    )
  );
};

export default ContentComponent;
