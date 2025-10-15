import React from "react";
import { useTranslation } from "react-i18next";
import { Card, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Puff } from "react-loader-spinner";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

import { useGlobalStyles } from "app/styles/globalStyles";
import { capitalizeEveryWord } from "app/utils/calanderEvent";
import "moment/locale/fr";
import { User } from "app/types/user";
import { MaxDesk } from "app/types/maxDesk";
import { convertDate } from "app/utils/globalFunction";

type Props = {
  event: any;
  user: User;
  maxDesk: MaxDesk;
  dateMembersCount: any;
  isLoading: boolean;
  isLoadingMaxDesk: boolean;
  setIsModalOpen(isModalOpen: boolean);
  handleDateClick(arg: any): void;
};
/**
 *
 */
const ContentComponent = (props: Props) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const {
    event,
    maxDesk,
    dateMembersCount,
    isLoading,
    isLoadingMaxDesk,
    setIsModalOpen,
    handleDateClick,
  } = props;

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * Content to render in event
   * @param eventInfo
   * @returns
   */
  const renderEventContent = (eventInfo) => {
    return (
      <>
        <div style={{ padding: 10, marginBottom: 10 }}>
          <strong
            style={{
              color: "whitesmoke",
              fontSize: 14,
            }}
          >
            {eventInfo.event.title}
          </strong>
          <div>
            {eventInfo?.event?.extendedProps?.members.map(function (
              member: string,
              key: number
            ) {
              return (
                <ul key={key} className="grid">
                  <li
                    style={{
                      whiteSpace: "pre-wrap",
                      marginBottom: "0.5rem",
                      textDecoration: "none",
                      color: "#ffffff",
                    }}
                  >
                    <Typography style={{ color: "#ffffff" }}>
                      {capitalizeEveryWord(member)}
                    </Typography>
                  </li>
                </ul>
              );
            })}
          </div>
        </div>
      </>
    );
  };

  // This function will handle rendering the vacancy message after events
  const handleDayCellDidMount = (info) => {
    const date = info.date;
    const dateConverted = convertDate(date);

    // Create a formatted string with the day number and month
    const dayNumber = date.getDate();
    const monthName = date.toLocaleString("default", { month: "short" }); // "Jan", "Feb", etc.

    // Display both the day number and month in the cell
    const dayContent = `${dayNumber} ${monthName}`;
    // Clear the existing content in the day cell (to remove the default day number)
    // Completely replace the default content of the day cell
    const dayTopElement = info.el.querySelector(".fc-daygrid-day-top");
    if (dayTopElement) {
      dayTopElement.innerHTML = ""; // Clear the existing day number
    }

    // Append the custom content (day number + month) to the cell
    const customDayElement = document.createElement("div");
    customDayElement.textContent = dayContent;
    customDayElement.style.fontWeight = "bold"; // Optional styling for the custom day
    customDayElement.style.marginLeft = "2px";
    customDayElement.style.fontSize = "1.4rem"; // Optional font size
    customDayElement.style.marginTop = "5px"; // Optional margin for spacing

    // Add the custom content
    if (dayTopElement) {
      dayTopElement.appendChild(customDayElement);
    }
    // Only add the message if there are vacancies data for the date
    if (dateMembersCount[dateConverted]) {
      const cell = info.el.querySelector(".fc-daygrid-day-events"); // Get the cell's event container

      // Create the custom div with styled <ul> and <li>
      const customDiv = document.createElement("div");
      customDiv.style.marginBottom = "10px";
      const ul = document.createElement("ul");
      ul.style.display = "inline-flex"; // Apply the inline-flex style to the <ul>

      const li = document.createElement("li");
      li.style.marginBottom = "0.5rem";
      li.style.textDecoration = "none";
      li.style.color = "#000000"; // Apply the color

      // Create Typography element content
      const typographyContent = `${t("plan.postVacancy") + " "}${
        maxDesk && maxDesk?.maxDeskNumber
          ? maxDesk.maxDeskNumber - dateMembersCount[dateConverted]
          : 0
      }
      `;

      // Create the text node and append it to the li element
      const textNode = document.createTextNode(typographyContent);
      li.appendChild(textNode);

      // Append the <li> to the <ul>
      ul.appendChild(li);

      // Append the <ul> to the customDiv
      customDiv.appendChild(ul);

      // Finally, append the customDiv to the cell if the cell exists
      if (cell) {
        cell.appendChild(customDiv);
      }
    }
  };

  /**
   * Init theme
   */
  const theme = useTheme();

  /**
   * Responsive style config
   */
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  return isLoading || !event || isLoadingMaxDesk ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : event && event.length ? (
    <div
      className="md:px-20 px-16 mt-20 pb-10.2rem"
      style={{
        paddingBottom: "10.2rem",
      }}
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
            .fc .fc-daygrid-day-top {
              flex-direction: inherit;
            }
            .fc-daygrid-day-number {
              display: none;
            }
          
        `}
        </style>

        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin, listPlugin]}
          initialView={fullScreen ? "dayGrid" : "dayGridMonth"}
          headerToolbar={{
            right: "prev,next",
            center: "title",
            left: "",
          }}
          contentHeight={"auto"}
          locale={"fr"}
          weekends={false}
          eventMinHeight={50}
          events={event}
          eventContent={renderEventContent}
          dayCellDidMount={handleDayCellDidMount}
          eventClick={() => setIsModalOpen(true)}
          dateClick={handleDateClick}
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
