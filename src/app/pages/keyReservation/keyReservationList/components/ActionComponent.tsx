import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Box, Button, Typography } from "@mui/material";

import { Stack } from "@mui/system";
import moment from "moment";
import "moment-timezone";
import { KeyReservationType } from "app/types/keyReservation";

const ActionComponent = ({
  addKeyReservation,
  updateKeyReservation,
  data,
  user,
}): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * init states
   */
  const [lastOneGetTheKey, setLastOneGetTheKey] =
    useState<KeyReservationType | null>(null);

  useEffect(() => {
    if (data) {
      const firstElement = data[0];
      setLastOneGetTheKey(firstElement);
    }
  }, [data]);

  /**
   * On submit for adding or editing reservation
   */
  const onSubmit = () => {
    const dataToSend = {
      reservedDate: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
      available: "0",
    };
    addKeyReservation(dataToSend);
  };

  /**
   * On delete reservation of key
   */
  const onDeleteReservation = () => {
    if (lastOneGetTheKey) {
      updateKeyReservation({ id: lastOneGetTheKey.id, available: "1" });
    }
  };

  return (
    <div className="md:px-20 px-16 mt-20 pb-16">
      <Stack
        direction="row"
        justifyContent={"center"}
        alignItems={"center"}
        flexWrap={"wrap"}
        gap={1}
      >
        <Box
          display={"flex"}
          justifyContent={"flex-end"}
          alignItems={"center"}
          flexWrap={"wrap"}
          columnGap={1}
          sx={{
            marginTop: 2,
          }}
        >
          {(data?.length === 0 || lastOneGetTheKey?.available === 1) && (
            <Button
              type="button"
              variant="contained"
              color="info"
              onClick={() => onSubmit()}
              sx={{
                minWidth: "auto",
                backgroundColor: "darkblue",
                marginBottom: { xs: 1, sm: 1, md: 1, lg: "auto" },
                width: { xs: "90%", sm: "90%", lg: 300 },
                "@media (max-width: 600px)": {
                  padding: "6px 12px",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "14px", sm: "15px", md: "17px" },
                  fontWeight: "bold",
                }}
              >
                {t("reservationKey.action.btn")}
              </Typography>
            </Button>
          )}
          {lastOneGetTheKey?.reservedBy?.id === user?.id &&
            lastOneGetTheKey?.available === 0 && (
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  onDeleteReservation();
                }}
                sx={{
                  minWidth: "auto",
                  fontSize: { xs: "12px", sm: "14px", md: "16px" },
                  marginBottom: { xs: 2, sm: "auto", lg: "auto" },
                  width: { xs: "90%", sm: "90%", lg: 300 },
                  "@media (max-width: 600px)": {
                    padding: "6px 12px",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "14px", sm: "15px", md: "17px" },
                    fontWeight: "bold",
                  }}
                >
                  {t("reservationKey.action.cancel")}
                </Typography>
              </Button>
            )}
        </Box>
      </Stack>
      <h2 className="mt-16 flex flex-row">
        <div>{t("reservationKey.action.key")}</div>
        <div className="ml-4" style={{
          color : data?.length === 0 || lastOneGetTheKey?.available === 1 ? '#4BB543' : '#BB2525'
        }}>
        {data?.length === 0 || lastOneGetTheKey?.available === 1
          ? t("reservationKey.action.available")
          : t("reservationKey.action.unavailable") +
            lastOneGetTheKey?.reservedBy?.firstname +
            " " +
            lastOneGetTheKey?.reservedBy?.lastname +
            " )"}
            </div>
      </h2>
    </div>
  );
};

/**
 * Export default action component
 */
export default ActionComponent;
