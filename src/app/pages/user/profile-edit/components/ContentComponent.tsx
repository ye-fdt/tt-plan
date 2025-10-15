import React from "react";
import { Card, CardContent, AppBar, Toolbar, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { ProfileForm, User } from "app/types/user";
import FormComponent from "./FormComponent";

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
   * Return JSX content
   */
  return (
    <Card className="w-full mb-16">
      <AppBar position="static" elevation={0}>
        <Toolbar className="pl-16 pr-8">
          <Typography variant="subtitle1" color="inherit" className="flex-1">
            {t("profileEdit.title")}
          </Typography>
        </Toolbar>
      </AppBar>
      <CardContent>
        <FormComponent
          form={form}
          user={user}
          handleChange={handleChange}
          disableButton={disableButton}
          enableButton={enableButton}
          canSubmit={canSubmit}
          onSubmit={onSubmit}
        />
      </CardContent>
    </Card>
  );
};

export default ContentComponent;
