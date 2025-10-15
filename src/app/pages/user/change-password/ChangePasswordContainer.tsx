import React from "react";
import { withStyles } from "@mui/styles";
import { useForm } from "@fuse";
import { motion } from "framer-motion";
import clsx, { ClassValue } from "clsx";

import { useCurrentUser } from "app/state/user/hooks";
import { centerTheme } from "app/styles";
import { Password } from "app/types/user";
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
 * Change Password Container
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const ChangePasswordContainer = (props: Props): JSX.Element => {
  /**
   * Init callBack functions and states
   */
  const { updatePassword } = useCurrentUser();

  /**
   * Validate form
   */
  const canBeSubmitted = () => {
    return (
      form.newPassword.length > 7 && form.newPassword === form.confirmPassword
    );
  };

  /**
   * Init and handle change state
   */
  const { form, handleChange } = useForm({
    actualPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  /**
   * Change password
   */
  const onSubmit = (passwordModel: Password) => {
    updatePassword(passwordModel);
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
            onSubmit={onSubmit}
            form={form}
            handleChange={handleChange}
            canBeSubmitted={canBeSubmitted}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default withStyles(centerTheme, { withTheme: true })(
  ChangePasswordContainer
);
