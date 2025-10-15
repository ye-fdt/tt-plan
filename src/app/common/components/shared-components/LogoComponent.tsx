import React from "react";
import { Typography } from "@mui/material";
import clsx, { ClassValue } from "clsx";

/**
 * Props type
 */
type Props = {
  classes: {
    root: ClassValue;
  };
};

/**
 * Logo component
 * @param {Props} props
 * @returns {JSX.Element}
 */
const LogoComponent = (props: Props): JSX.Element => {
  const { classes } = props;
  return (
    <div className={clsx(classes?.root, "flex items-center")}>
      <img
        className="logo-icon"
        src="assets/images/logos/fondative.png"
        alt="logo"
      />
      <Typography className="text-16 ml-12 logo-text text-white font-bold">
        FondaTeam
      </Typography>
    </div>
  );
};

export default LogoComponent;
