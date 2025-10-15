import React from "react";
import { AppBar, Avatar, Typography } from "@mui/material";
import clsx from "clsx";
import { User } from "app/types/user";
import { capitalizeFirstLetter } from "app/utils/globalFunction";

/**
 * FuserUser interface
 */
interface FuseUser extends User {
  photoURL?: string;
}

/**
 * Props type
 */
type Props = {
  user: FuseUser;
  classes: any;
};
const UserNavbarHeaderComponent = (props: Props) => {
  const { user, classes } = props;
  return user ? (
    <AppBar
      position="static"
      color="primary"
      elevation={0}
      classes={{ root: classes.root }}
      className="user relative flex flex-col items-center justify-center pt-24 pb-64 mb-32 z-0"
      data-test="appBar"
    >
      <Typography
        className="username text-16 whitespace-no-wrap"
        color="inherit"
      >
        {capitalizeFirstLetter(user.firstname + " " + user.lastname)}
      </Typography>
      <Typography
        className="email text-13 mt-8 opacity-50 whitespace-no-wrap"
        color="inherit"
      >
        {user.email}
      </Typography>
      <Avatar
        className={clsx(classes.avatar, "avatar")}
        alt="user photo"
        src={
          user.photoURL && user.photoURL !== ""
            ? user.photoURL
            : "assets/images/avatars/profile.jpg"
        }
      />
    </AppBar>
  ) : null;
};

export default UserNavbarHeaderComponent;
