import React from "react";
import { withStyles } from "@mui/styles";
import { motion } from "framer-motion";
import clsx, { ClassValue } from "clsx";

import WelcomeContainer from "app/common/containers/shared-components/WelcomeContainer";
import { useSubmit, useConnect } from "app/state/auth";
import { rightTheme } from "app/styles";
import { LoginForm } from "app/types/auth";
import ContentComponent from "./components/ContentComponent";

/**
 * Props type
 */
type Props = {
  classes: {
    root: ClassValue;
  };
};

/**
 * Login Container
 * @param {Props} props
 * @returns {JSX.Element}
 */
const LoginContainer = (props: Props): JSX.Element => {
  /**
   * Init manage edit dialog
   */
  const { canSubmit, setCanSubmit } = useSubmit();

  /**
   * Init callBack functions and states
   */
  const { login, loading } = useConnect();

  /**
   * Disable button if form invalid
   */
  const disableButton = () => {
    setCanSubmit(false);
  };

  /**
   * Enable button if form invalid
   */
  const enableButton = () => {
    setCanSubmit(true);
  };

  /**
   * Login
   * @param {LoginForm} model
   */
  const onSubmit = (model: LoginForm) => {
    login(model);
  };

  return (
    <div
      className={clsx(
        props.classes.root,
        "flex flex-col flex-1 flex-no-shrink p-24 md:flex-row md:p-0"
      )}
    >
      <WelcomeContainer />
      <motion.div animate={{ translateX: [0, "100%"] }}>
        <ContentComponent
          canSubmit={canSubmit}
          disableButton={disableButton}
          enableButton={enableButton}
          onSubmit={onSubmit}
          loading={loading}
        />
      </motion.div>
    </div>
  );
};

export default withStyles(rightTheme, { withTheme: true })(LoginContainer);
