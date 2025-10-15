import React from "react";
import { Card, CardContent, Typography, Tabs, Tab } from "@mui/material";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { LoginForm } from "app/types/auth";
import FormComponent from "./FormComponent";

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
  const { canSubmit, disableButton, enableButton, onSubmit, loading } = props;

  /**
   * Return JSX content
   */
  return (
    <Card className="w-full max-w-400 h-full mx-auto m-16 md:m-0" square={true}>
      <CardContent className="flex flex-col items-center justify-center p-32 md:p-48 md:pt-128 ">
        <Typography variant="h6" className="text-center md:w-full mb-48">
          {t("login.title")}
        </Typography>
        <Tabs value={0} variant="fullWidth" className="mb-32">
          <Tab
            icon={
              <img
                className="h-40"
                src="assets/images/logos/fondative.png"
                alt="Fondative"
              />
            }
            className="min-w-0"
            label="Fondative"
          />
        </Tabs>
        <FormComponent
          canSubmit={canSubmit}
          disableButton={disableButton}
          enableButton={enableButton}
          onSubmit={onSubmit}
          loading={loading}
        />
        {/* <div className="flex flex-col items-center justify-center pt-32">
          <span className="font-medium">{t('login.askForAccount')}</span>
          <Link data-test="register" className="font-medium" to="/register">
            {t('login.goToRegister')}
          </Link>
        </div> */}
        <div className="flex flex-col items-center justify-center pt-32">
          <Link
            data-test="_forgotPassword"
            className="font-medium"
            to="/forgot-password"
          >
            {t("login.goToForgotPassword")}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
export default ContentComponent;
