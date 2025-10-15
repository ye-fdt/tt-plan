import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Box,
  Button,
  Grid,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  capitalizeFirstLetter,
  getRepeatType,
  getRequestTypeName,
} from "app/utils/globalFunction";
import i18n from "i18n";

const weekDaysTranslated = (day: string) => {
  switch (day) {
    case "Monday":
      return i18n.t("listRequest.weekDays.monday");
    case "Tuesday":
      return i18n.t("listRequest.weekDays.tuesday");
    case "Wednesday":
      return i18n.t("listRequest.weekDays.wednesday");
    case "Thursday":
      return i18n.t("listRequest.weekDays.thursday");
    case "Friday":
      return i18n.t("listRequest.weekDays.friday");
    default:
      return "";
  }
};

type Props = {
  title: string;
  open: any;
  setOpen: any;
  data: any;
  handleClose(): void;
};

const styleDetails = {
  backgroundColor: "#f5f5f5", // Light background for contrast
  p: 1.5, // Padding around the text
  borderRadius: 2, // Rounded corners for the text box
  border: "1px solid #ddd", // Subtle border
  wordBreak: "break-word", // Break long words to prevent overflow
};

const DetailsDialog = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { title, open, setOpen, data, handleClose } = props;

  /**
   * Init break point
   */
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm")); // Detect small screens

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      sx={{
        "& .MuiPaper-root": {
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "auto",
          maxWidth: "800px",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: 3,
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography
          id="event-modal-title"
          style={{ marginBottom: 10, fontSize: "2rem" }}
          fontWeight="bold"
        >
          {t("listRequest.detailsTitle")}
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Grid
          container
          flexDirection="column"
          alignItems="stretch"
          justifyContent="center"
          wrap="wrap"
          spacing={2} // Add spacing between rows
          sx={{
            "& .MuiGrid-root": {
              marginTop: "6px",
              paddingLeft: "29px",
            },
          }}
        >
          <Grid
            container
            flexDirection={isSmallScreen ? "column" : "row"} // Change direction on small screens
            alignItems={isSmallScreen ? "flex-start" : "center"} // Align items properly based on screen size
            justifyContent="flex-start"
            wrap="wrap"
            spacing={isSmallScreen ? 2 : 1} // Add more spacing between items on small screens
          >
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.type")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {getRequestTypeName(data?.type)}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.user")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {capitalizeFirstLetter(
                    data?.user?.firstname + " " + data?.user?.lastname
                  )}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.description")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">{data?.description}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.repeat")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {getRepeatType(data?.repeatType) || ""}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.startDate")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {data?.startDate?.slice(0, 10) || ""}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.endDate")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {data?.endDate?.slice(0, 10) || ""}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.fixedHomeDays")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {data?.fixedHomeDays
                    ?.map((fixedDay) => weekDaysTranslated(fixedDay))
                    .join(",") || ""}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.previousHomeDays")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {data?.previousHomeDays
                    ?.map((previousDay) => weekDaysTranslated(previousDay))
                    .join(",") || t("listRequest.none")}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={12} md={5}>
              <Typography variant="subtitle1" fontWeight="bold">
                {t("listRequest.tableHeader.affectedTo")}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={7}>
              <Box mt={isSmallScreen ? 1 : 0} sx={styleDetails}>
                <Typography variant="body1">
                  {data?.affectedTo?.firstname +
                    " " +
                    data?.affectedTo?.lastname}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "end", pt: 2 }}>
        <Button onClick={handleClose} color="error" variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};
export default DetailsDialog;
