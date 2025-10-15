import React from "react";
import { Avatar } from "@mui/material";
import { motion } from "framer-motion";

/**
 * Header Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const HeaderEditComponent = (): JSX.Element => {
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
      </div>
    </div>
  );
};
export default HeaderEditComponent;
