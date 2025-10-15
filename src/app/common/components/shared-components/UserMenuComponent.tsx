import React from "react";

import {
  Avatar,
  Button,
  Icon,
  ListItemIcon,
  ListItemText,
  Popover,
  MenuItem,
  Typography,
  IconButton,
  Badge,
} from "@mui/material";
import { Link } from "react-router-dom";
import ReactCountryFlag from "react-country-flag";
import { useTranslation } from "react-i18next";
import NotificationsIcon from "@mui/icons-material/Notifications";
import history from "../../../../@history";

import { User } from "app/types/user";
import { capitalizeFirstLetter } from "app/utils/globalFunction";

/**
 * Event type
 */
type Event = {
  currentTarget: React.SetStateAction<any>;
};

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
  userMenu: null;
  userMenuClick(event: Event): void;
  userMenuClose(): void;
  flagMenu: null;
  flagMenuClick(event: Event): void;
  flagMenuClose(): void;
  handleClick(lang: string): void;
  isAccessGranted: boolean;
  numberPendingRequest: number | null;
  logout: any;
};

const NotificationIconWithBadge = ({ notificationCount, onClick }) => {
  return (
    <IconButton color="inherit" onClick={onClick}>
      <Badge
        badgeContent={notificationCount}
        color="error"
        max={99} // Set a max value to display "+99" if it exceeds 99
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
};

/**
 * User Menu Component
 *
 * @param props
 * @returns {JSX.Element | null}
 */
const UserMenuComponent = (props: Props): JSX.Element => {
  const { t } = useTranslation();
  const {
    logout,
    user,
    userMenu,
    userMenuClick,
    userMenuClose,
    flagMenu,
    flagMenuClick,
    flagMenuClose,
    isAccessGranted,
    numberPendingRequest,
    handleClick,
  } = props;

  return user ? (
    <>
      <React.Fragment>
        <Button data-test="menu" onClick={userMenuClick} className="m-12">
          {user.photoURL ? (
            <Avatar className="" alt="user photo" src={user.photoURL} />
          ) : (
            <Avatar style={{ backgroundColor: "#f1f5f9" }}>
              <Typography
                className="text-13"
                style={{
                  color: "#1e293b",
                  fontWeight: "bold",
                }}
              >
                {user?.firstname && user.firstname.charAt(0)?.toUpperCase()}
                {user?.lastname && user.lastname.charAt(0)?.toUpperCase()}
              </Typography>
            </Avatar>
          )}

          <div className="hidden md:flex flex-col ml-12 items-start">
            <Typography component="span" className="normal-case font-600 flex">
              {capitalizeFirstLetter(user?.firstname + " " + user?.lastname)}
            </Typography>
          </div>

          <Icon className="text-16 ml-12 hidden sm:flex">
            keyboard_arrow_down
          </Icon>
        </Button>

        <Popover
          open={Boolean(userMenu)}
          anchorEl={userMenu}
          onClose={userMenuClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
          classes={{
            paper: "py-8",
          }}
        >
          <React.Fragment>
            <MenuItem component={Link} to="/profile" onClick={userMenuClose}>
              <ListItemIcon>
                <Icon>account_circle</Icon>
              </ListItemIcon>
              <ListItemText
                className="pl-0"
                primary={t(
                  "sharedComponent.userMenuComponent.actions.myProfile"
                )}
              />
            </MenuItem>
            <MenuItem
              component={Link}
              to="/change-password"
              onClick={userMenuClose}
            >
              <ListItemIcon>
                <Icon>settings</Icon>
              </ListItemIcon>
              <ListItemText
                className="pl-0"
                primary={t(
                  "sharedComponent.userMenuComponent.actions.changePassword"
                )}
              />
            </MenuItem>
            <MenuItem data-test="menu_item" onClick={logout}>
              <ListItemIcon>
                <Icon>exit_to_app</Icon>
              </ListItemIcon>
              <ListItemText
                data-test="logout"
                className="pl-0"
                primary={t("sharedComponent.userMenuComponent.actions.logout")}
              />
            </MenuItem>
          </React.Fragment>
        </Popover>
      </React.Fragment>

      {isAccessGranted && (
        <NotificationIconWithBadge
          notificationCount={
            typeof numberPendingRequest === "number" ? numberPendingRequest : 0
          }
          onClick={() => {
            history.push({ pathname: "/requests" });
          }}
        />
      )}
      <React.Fragment>
        <Button
          data-test="flagMenu"
          className="h-64 m-12"
          onClick={flagMenuClick}
        >
          <ReactCountryFlag
            className="emojiFlag"
            countryCode={t(
              "sharedComponent.userMenuComponent.languages.countryFlag"
            )}
            style={{
              fontSize: "2em",
              lineHeight: "2em",
            }}
            aria-label={t(
              "sharedComponent.userMenuComponent.languages.countryCode"
            )}
          />
          <div className="hidden md:flex flex-col mx-12 items-start">
            <Typography component="span" className="normal-case font-600 flex">
              {t("sharedComponent.userMenuComponent.languages.countryCode")}
            </Typography>
          </div>
        </Button>

        <Popover
          open={Boolean(flagMenu)}
          anchorEl={flagMenu}
          onClose={flagMenuClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
          classes={{
            paper: "py-8",
          }}
        >
          <React.Fragment>
            <MenuItem data-test="fr" onClick={() => handleClick("fr")}>
              <ListItemIcon>
                <ReactCountryFlag
                  className="emojiFlag"
                  countryCode="FR"
                  style={{
                    fontSize: "2em",
                    lineHeight: "2em",
                  }}
                  aria-label="FR"
                />
              </ListItemIcon>
              <ListItemText
                className="pl-0"
                primary={t(
                  "sharedComponent.userMenuComponent.languages.countryLanguageList.french"
                )}
              />
            </MenuItem>
            <MenuItem data-test="en" onClick={() => handleClick("en")}>
              <ListItemIcon>
                <ReactCountryFlag
                  className="emojiFlag"
                  countryCode="US"
                  style={{
                    fontSize: "2em",
                    lineHeight: "2em",
                  }}
                  aria-label="US"
                />
              </ListItemIcon>
              <ListItemText
                className="pl-0"
                primary={t(
                  "sharedComponent.userMenuComponent.languages.countryLanguageList.english"
                )}
              />
            </MenuItem>
          </React.Fragment>
        </Popover>
      </React.Fragment>
    </>
  ) : null;
};

export default UserMenuComponent;
