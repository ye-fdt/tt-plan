import React from "react";
import { Avatar, Typography } from "@mui/material";
import { motion } from "framer-motion";

import { Team } from "app/types/team";

/**
 * Props type
 */
type Props = {
  team: Team;
};

/**
 * Header Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const HeaderEditComponent = (props: Props): JSX.Element => {
  /**
   * Init props
   */
  const { team } = props;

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
            {team?.name}
          </Typography>
        </motion.div>
      </div>
    </div>
  );
};
export default HeaderEditComponent;
