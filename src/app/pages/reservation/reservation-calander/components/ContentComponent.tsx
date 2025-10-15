import React from "react";
import { useTranslation } from "react-i18next";
import { Card, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Puff } from "react-loader-spinner";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

import { useGlobalStyles } from "app/styles/globalStyles";
import "moment/locale/fr";
import { User } from "app/types/user";

type Props = {
  event: any;
  user: User;
  isLoading: boolean;
  handleEventClick(info: any): void;
  handleDateClick(info: any): void;
};

/**
 * Content component
 */
const ContentComponent = (props: Props) => {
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

  const renderEventContent = (eventInfo) => {
    return (
      <div
        style={{
          marginBottom: 10,
          whiteSpace: "pre-wrap",
          textDecoration: "none",
        }}
      >
        <Typography>
          {`${eventInfo.event.extendedProps.roomName} : ${eventInfo.event.extendedProps.userName} - ${eventInfo.event.title}`}
        </Typography>
      </div>
    );
  };

  return isLoading ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : event && event.length ? (
    <div
      className="md:px-20 px-16 mt-20 pb-10.2rem"
      style={{ paddingBottom: "10.2rem" }}
    >
      <motion.div animate={{ opacity: 1 }}>
        <style>
          {`
                .fc-daygrid-event-harness {
                  padding: 8px;
                  border-radius: 4px;
                  marginBotton: 10px;
                }
                .fc-direction-ltr .fc-daygrid-event.fc-event-end, .fc-direction-rtl .fc-daygrid-event.fc-event-start{
                  border: none;
                  text-decoration: none;  
                }
                .fc-event-title-container {
                  cursor: pointer;
                }
                .fc-theme-standard td, .fc-theme-standard th {
                  cursor: pointer;
                }
                .fc .fc-timegrid-slot {
                   height: 4.5em;
                }
            `}
        </style>
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridDay"
          headerToolbar={{
            right: "prev,next",
            center: "title",
            left: "dayGridMonth,timeGridDay",
          }}
          locale={"fr"}
          timeZone="local"
          weekends={false}
          eventTimeFormat={{
            hour: "2-digit",
            minute: "2-digit",
            meridiem: false,
          }}
          slotDuration="01:00:00" // Set slot duration to 5 minutes
          slotLabelInterval="01:00:00" // Set labels at every 5-minute interval
          scrollTime="08:00:00" // Start the calendar at 08:00 AM
          slotMinTime="08:00:00" // Min time to display (08:00 AM)
          slotMaxTime="18:15:00"
          allDaySlot={false}
          events={event}
          eventContent={renderEventContent}
          eventClick={(info) => handleEventClick(info)}
          dateClick={(info) => handleDateClick(info)}
        />
      </motion.div>
    </div>
  ) : (
    <Card
      style={{
        height: "100%",
        marginTop: "100px",
        zIndex: 999,
        position: "relative",
        backgroundColor: "transparent",
      }}
    >
      <div className="md:px-120 px-16 mt-32">
        <motion.div animate={{ opacity: 1 }}>
          <h2
            style={{
              width: "100%",
              color: "#1e293b",
              textAlign: "center",
              marginTop: "60px",
            }}
          >
            {t("plan.emptyEvent")}
          </h2>
        </motion.div>
      </div>
    </Card>
  );
};

/**
 * Export default Content Component
 */
export default ContentComponent;
