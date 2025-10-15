import React from "react";
import { withStyles } from "@mui/styles";
import { useForm } from "@fuse";
import { motion } from "framer-motion";
import clsx, { ClassValue } from "clsx";

import { useConnect } from "app/state/auth";
import { centerTheme } from "app/styles";
import { Password } from "app/types/user";
import ContentComponent from "./components/ContentComponent";
import history from "../../../../@history";

/**
 * Props type
 */
type Props = {
  classes: {
    root: ClassValue;
  };
};

/**
 * Reset Password Container
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const ResetPasswordContainer = (props: Props): JSX.Element => {
  /**
   * Init and handle change state
   */
  const { form, handleChange } = useForm({
    newPassword: "",
    plainPassword: "",
  });

  /**
   * Init callBack functions and states
   */
  const { resetPassword, loading } = useConnect();

  /**
   * Validate form
   */
  const canBeSubmitted = () => {
    return (
      form.newPassword.length > 7 && form.newPassword === form.plainPassword
    );
  };

  /**
   * Change password
   */
  const onSubmit = (passwordModel: Password) => {
    resetPassword(passwordModel);
    history.push({ pathname: "/login" });
  };

  return (
    <div
      className={clsx(
        props.classes.root,
        "flex flex-col flex-auto flex-no-shrink items-center justify-center p-32"
      )}
    >
      <div className="flex flex-col items-center justify-center w-full">
        <motion.div animate={{ opacity: 1 }}>
          <ContentComponent
            form={form}
            handleChange={handleChange}
            canBeSubmitted={canBeSubmitted}
            onSubmit={onSubmit}
            loading={loading}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default withStyles(centerTheme, { withTheme: true })(
  ResetPasswordContainer
);
