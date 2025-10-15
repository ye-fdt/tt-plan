import React from "react";
import { Avatar, Typography, Icon, Tooltip } from "@mui/material";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { User } from "app/types/user";
import { capitalizeFirstLetter } from "app/utils/globalFunction";

/**
 * Props type
 */
type Props = {
  user: User;
};

/**
 * Header Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const HeaderComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { user } = props;

  /**
   * Return JSX content
   */
  return (
    <div
      className="p-24 flex flex-1 flex-col items-center justify-center md:flex-row md:items-end"
      style={{
        backgroundColor: "#111827",
      }}
    >
      <div className="flex flex-1 flex-col items-center justify-center md:flex-row md:items-center md:justify-start">
        <motion.div animate={{ opacity: 1 }}>
          <Avatar
            className="w-96 h-96"
            src="assets/images/avatars/profile.jpg"
          />
        </motion.div>
        <motion.div animate={{ opacity: 1 }}>
          <Typography
            className="md:ml-24"
            variant="h4"
            color="inherit"
            style={{ color: "#fff" }}
          >
            {capitalizeFirstLetter(user?.firstname + " " + user?.lastname)}
          </Typography>
        </motion.div>
      </div>

      <div
        data-test="linkToChangePwd"
        className="flex items-center justify-end"
      >
        <Link to="/change-password">
          <Tooltip title={t("profileView.actions.changePwd")}>
            <Icon className="mr-12" style={{ color: "#fff" }}>
              lock
            </Icon>
          </Tooltip>
        </Link>
        <Link data-test="linkToEdit" to={`/profileEdit/${user?.id}`}>
          <Tooltip title={t("profileView.actions.editProfile")}>
            <Icon style={{ color: "#fff" }}>edit</Icon>
          </Tooltip>
        </Link>
      </div>
    </div>
  );
};
export default HeaderComponent;
