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
  userToEdit: User;
};

/**
 * Header Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const HeaderEditComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { userToEdit } = props;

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
            {capitalizeFirstLetter(
              userToEdit?.lastname + " " + userToEdit?.firstname
            )}
          </Typography>
        </motion.div>
      </div>

      <div className="flex items-center justify-end">
        <Link to="/change-password">
          <Tooltip title={t("profileEdit.actions.changePwd")}>
            <Icon className="mr-12" style={{ color: "#fff" }}>
              lock
            </Icon>
          </Tooltip>
        </Link>
        <Link to="/profile">
          <Tooltip title={t("profileEdit.actions.profile")}>
            <Icon style={{ color: "#fff" }}>person</Icon>
          </Tooltip>
        </Link>
      </div>
    </div>
  );
};
export default HeaderEditComponent;
