import { Plan } from "app/types/plan";
import { ReservationType } from "app/types/reservation";
import i18n from "i18next";

export const convertHomeDaysToEventsArray = (
  data: Plan[] | null,
  type: string
) => {
  let events = [];

  // Object to keep track of events by date and team
  let eventMap = {};

  data &&
    data?.forEach((day) => {
      if (day?.user) {
        let teamId = day?.user?.team?.id || null;
        let teamName = day?.user?.team?.name || i18n.t("plan.noTeamMember");
        let teamBgColor = day?.user?.team?.bgColor || null;

        if (day?.remoteDays && Array.isArray(day?.remoteDays)) {
          day.remoteDays.forEach((remoteDay) => {
            let key = `${remoteDay}_${teamId}`;

            if (!eventMap[key]) {
              eventMap[key] = {
                title: `${teamName}`,
                bgColor: `${teamBgColor}`,
                date: remoteDay,
                members: [],
              };
            }

            eventMap[key].members.push(
              `${day.user.firstname} ${day.user.lastname}`
            );
          });
        }
      }
    });

  // Convert eventMap to events array
  Object.keys(eventMap).forEach((key) => {
    events.push({
      title: eventMap[key]?.title,
      date: eventMap[key]?.date,
      members: eventMap[key]?.members,
      backgroundColor: eventMap[key]?.bgColor,
    });
  });

  return events;
};

export const convertOfficeDaysToEventsArray = (
  data: Plan[] | null,
  type: string
) => {
  let events = [];

  // Object to keep track of events by date and team
  let eventMap = {};

  data &&
    data?.forEach((day) => {
      if (day?.user) {
        let teamId = day?.user?.team?.id || null;
        let teamName = day?.user?.team?.name || i18n.t("plan.noTeamMember");
        let teamBgColor = day?.user?.team?.bgColor || null;
        if (day?.officeDays && Array.isArray(day?.officeDays)) {
          day.officeDays.forEach((officeDay) => {
            let key = `${officeDay}_${teamId}`;

            if (!eventMap[key]) {
              eventMap[key] = {
                title: `${teamName}`,
                bgColor: `${teamBgColor}`,
                date: officeDay,
                members: [],
              };
            }

            eventMap[key].members.push(
              `${day.user.firstname} ${day.user.lastname}`
            );
          });
        }
      }
    });

  // Convert eventMap to events array
  Object.keys(eventMap).forEach((key) => {
    events.push({
      title: eventMap[key].title,
      date: eventMap[key].date,
      members: eventMap[key].members,
      backgroundColor: eventMap[key].bgColor,
    });
  });

  return events;
};

export const getDayNameFromDate = (dateString: string) => {
  const date = new Date(dateString);
  const options: any = { weekday: "long" };

  return new Intl.DateTimeFormat("en-US", options).format(date);
};

/**
 * Capital letter for every word in chaine
 * @param str
 * @returns
 */
export const capitalizeEveryWord = (str) => {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

export const convertReservationEvent = (data: ReservationType[] | null) => {
  let events = [];

  // Convert eventMap to events array
  data &&
    data?.forEach((item) => {
      events.push({
        id: item?.id || "",
        title: item?.description,
        start: new Date(item?.startTime?.slice(0, 19)),
        end: new Date(item?.endTime.slice(0, 19)),
        userName: item?.user?.firstname + " " + item?.user?.lastname,
        user: item?.user,
        roomName: item?.room?.name,
        room: item?.room,
      });
    });
  return events;
};

export const convertDateToTimezoneOffset = (date: string) => {
  let newDate = new Date(date);
  return new Date(newDate.getTime() - newDate.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, -1);
};
