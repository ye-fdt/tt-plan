import React from "react";
import { Card, CardContent, Typography, AppBar, Toolbar } from "@mui/material";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { User } from "app/types/user";
import { getRoleName, getTeamName } from "app/utils/globalFunction";

/**
 * Props type
 */
type Props = {
  user: User;
};

/**
 * Content Component
 *
 * @param {Props} props
 * @returns {JSX.Element}
 */
const ContentComponent = (props: Props): JSX.Element => {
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
    <div className="p-32">
      <div className="md:flex">
        <div className="flex flex-col flex-1">
          <motion.div animate={{ opacity: 1 }}>
            <AppBar position="static" elevation={0} style={{borderTopLeftRadius: 10 , borderTopRightRadius : 10 ,marginTop : 10 }}>
              <Toolbar className="pl-16 pr-8">
                <Typography
                  variant="subtitle1"
                  color="inherit"
                  className="flex-1"
                >
                  {t("profileView.title")}
                </Typography>
              </Toolbar>
            </AppBar>
            <Card className="w-full mb-16" style={{borderRadius : 0}} elevation={0}>
              <CardContent>
                <div className="mb-24">
                  <Typography className="font-bold mb-4 text-15">
                    {t("profileView.card.firstName")}
                  </Typography>
                  <Typography>{user?.firstname}</Typography>
                </div>

                <div className="mb-24">
                  <Typography className="font-bold mb-4 text-15">
                    {t("profileView.card.lastName")}
                  </Typography>
                  <Typography>{user?.lastname}</Typography>
                </div>

                <div className="mb-24">
                  <Typography className="font-bold mb-4 text-15">
                    {t("profileView.card.email")}
                  </Typography>
                  <div className="flex items-center">
                    <Typography>{user?.email}</Typography>
                  </div>
                </div>
                <div className="mb-24">
                  <Typography className="font-bold mb-4 text-15">
                    {t("profileView.card.role")}
                  </Typography>
                  <div className="flex items-center">
                    <Typography>
                      {user?.roles
                        ?.map((role) => {
                          return getRoleName(role);
                        })
                        .join(", ")}
                    </Typography>
                  </div>
                </div>

                <div className="mb-24">
                  <Typography className="font-bold mb-4 text-15">
                    {t("profileView.card.team")}
                  </Typography>
                  <div className="flex items-center">
                    <Typography>
                      {user?.team
                        ? getTeamName(user.team)
                        : t("profileView.card.noTeam")}
                    </Typography>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
export default ContentComponent;
