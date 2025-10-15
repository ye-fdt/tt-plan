import React from "react";
import { useTranslation } from "react-i18next";
import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Puff } from "react-loader-spinner";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import {
  format,
  parse,
  startOfWeek,
  getDay,
  setHours,
  setMinutes,
} from "date-fns";
import fr from "date-fns/locale/fr";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

import { User } from "app/types/user";
import { useGlobalStyles } from "app/styles/globalStyles";
import "react-big-calendar/lib/css/react-big-calendar.css";

// Set up the date-fns localizer
const locales = {
  fr: fr, // Make sure the locale is set up correctly
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

type Props = {
  event: any;
  user: User;
  isLoading: boolean;
  handleEventClick(info: any): void;
  handleDateClick(info: any): void;
};

const BigCalender = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { event, isLoading, handleEventClick, handleDateClick } = props;

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  // Create a messages object with translations for calendar UI
  const messages = {
    today: t("reservation.calendar.today"),
    previous: t("reservation.calendar.previous"),
    next: t("reservation.calendar.next"),
    month: t("reservation.calendar.month"),
    week: t("reservation.calendar.week"),
    day: t("reservation.calendar.day"),
    agenda: t("reservation.calendar.agenda"),
    date: t("reservation.calendar.date"),
    time: t("reservation.calendar.time"),
    event: t("reservation.calendar.event"),
    noEventsInRange: t("reservation.calendar.noEventsInRange"),
    showMore: (total) => `+ ${total + " " + t("reservation.calendar.more")}`, // Customize the "Show more" label
  };

  // Custom Event Component
  const CustomEvent: React.FC<any> = ({ event }) => {
    return (
      <div
        style={{
          display: "flex",
          whiteSpace: "pre-wrap",
        }}
      >
        <Typography>
          <p style={{ fontWeight: "bold" }}>{event.roomName + " : "}</p>
          {event.userName + " - " + event.title}
        </Typography>
      </div>
    );
  };

  /**
   * Init theme
   */
  const theme = useTheme();

  /**
   * Responsive style config
   */
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  return isLoading ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : (
    <div
      className="md:px-20 px-16 mt-20 pb-10.2rem"
      style={{ paddingBottom: "10.2rem" }}
    >
      <motion.div animate={{ opacity: 1 }}>
        <div style={{ height: "100vh", padding: "20px" }}>
          <style>
            {`
                .rbc-row-bg {
                 cursor: pointer
                }
                .rbc-row {
                 cursor: pointer
                }
                .rbc-timeslot-group{
                    min-height: 100px;
                }
                .rbc-event {
                  cursor: pointer; /* Pointer cursor for events */
                  overflow: hidden; /* Prevent overflow */
                }
                .custom-event {
                  display: flex;
                  flex-direction: row;
                  align-items: flex-start;
                  height: auto; /* Allow height to grow based on content */
                  word-break: break-word; /* Ensure long words break */
                }
                .event-title {
                  word-break: break-word; /* Ensure long words break */
                }
                .event-details {
                  display: flex;
                  flex-direction: row;
                  word-break: break-word; /* Ensure long words break */
                }
                .event-user, .event-room {
                  font-size: 0.9em;
                  color: #ffffff;
                }
                /* Ensure inline style for month view to handle multiple events */
                .rbc-month-view .rbc-event {
                  min-height: 40px; /* Adjust as needed */
                  display: inline-flex; /* Align events inline in month view */
                  flex-direction: column;
                }
                  .rbc-timeslot-group{
                    min-height: 100px;
                }
                .rbc-event {
                    cursor: pointer; /* Pointer cursor for events */
                    overflow: hidden; /* Prevent overflow */
                }
                .rbc-day-slot .rbc-event, .rbc-day-slot .rbc-background-event {
                  min-height: 41px !important;
                }
            `}
          </style>
          <Calendar
            localizer={localizer}
            events={event}
            startAccessor="start"
            endAccessor="end"
            defaultView={fullScreen ? "day" : "week"}
            views={["week", "month", "day"]}
            step={30} // 5 minutes per slot
            timeslots={1} // Each slot is one step (5 minutes)// Single slot per step, so 08:00, 08:30, 09:00, etc.
            min={setMinutes(setHours(new Date(), 8), 0)} // Start time: 08:00 AM
            max={setMinutes(setHours(new Date(), 18), 0)} // End time: 06:00 PM
            selectable={true} // Make slots selectable
            onSelectEvent={handleEventClick}
            onSelectSlot={handleDateClick}
            style={{ height: "90%" }}
            components={{
              event: CustomEvent, // Use custom event component
            }}
            culture={localStorage.getItem("lang") || "fr"} // Set the culture here to ensure French localization
            messages={messages}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default BigCalender;
