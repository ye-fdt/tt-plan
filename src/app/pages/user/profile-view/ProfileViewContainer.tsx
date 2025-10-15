import React from "react";
import { FusePageSimple } from "@fuse";

import { useCurrentUser } from "app/state/user";
import { useMaterialCardStyles } from "app/styles";
import ContentComponent from "./components/ContentComponent";
import HeaderComponent from "./components/HeaderComponent";
import { useTitleStyles } from "app/styles/title.style";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Icon, Tooltip } from "@mui/material";

/**
 * Profile View Container
 *
 * @returns {JSX.Element}
 */
const ProfileViewContainer = (): JSX.Element => {
  /**
   * Init callBack functions and states
   */
  const { user } = useCurrentUser();

  /**
   * Init material card style
   */
  const materialCardClasses = useMaterialCardStyles();

  /**
   * Init title Style
   */
  const titleStyle = useTitleStyles();

  /**
   * Init translation
   */
  const { t } = useTranslation();

  return (
    <FusePageSimple
      classes={{
        header: materialCardClasses?.layoutHeader,
        toolbar: "px-16 sm:px-24",
      }}
      content={
        <>
          <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
            {t("profileView.title") +
              " : " +
              user?.firstname +
              " " +
              user?.lastname}
          </h1>

          <div
            data-test="linkToChangePwd"
            className="flex items-center justify-end mx-16"
          >
            <Link to="/change-password">
              <Tooltip title={t("profileView.actions.changePwd")}>
                <Icon className="mr-12" color="primary">
                  lock
                </Icon>
              </Tooltip>
            </Link>
            <Link data-test="linkToEdit" to={`/profileEdit/${user?.id}`}>
              <Tooltip title={t("profileView.actions.editProfile")}>
                <Icon color="primary">edit</Icon>
              </Tooltip>
            </Link>
          </div>

          <ContentComponent user={user} />
        </>
      }
    />
  );
};

export default ProfileViewContainer;
