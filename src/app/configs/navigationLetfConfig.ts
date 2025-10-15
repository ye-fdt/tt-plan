import i18n from "../../i18n";


/**
 * Define list of left navigation
 */
const navigationLetfConfig = () => [
  // {
  //   id: "applications",
  //   title: "",
  //   type: "group",
  //   icon: "apps",
  //   children: [
  //     // {
  //     //   id: "plan-component",
  //     //   title: i18n.t("config.applications.list.plans"),
  //     //   type: "item",
  //     //   icon: "calendar_today",
  //     //   url: "/planning",
  //     // },
  //     // {
  //     //   id: "reservation-component",
  //     //   title: i18n.t("config.applications.list.reservation"),
  //     //   type: "item",
  //     //   icon: "calendar_today",
  //     //   url: "/reservations-calender",
  //     // },
  //     // {
  //     //   id: "key-reservation-component",
  //     //   title: i18n.t("config.applications.list.keyManagement"),
  //     //   type: "item",
  //     //   icon: "vpn_key",
  //     //   url: "/key-management",
  //     // },
  //     // {
  //     //   id: "request-component",
  //     //   title: i18n.t("config.applications.list.requests"),
  //     //   type: "item",
  //     //   icon: "list",
  //     //   url: "/requests",
  //     // },
  //     // {
  //     //   id: "profile-component",
  //     //   title: i18n.t("config.configurations.list.profile"),
  //     //   type: "item",
  //     //   icon: "portrait",
  //     //   url: "/profile",
  //     // },
  //     // {
  //     //   id: "user-list-component",
  //     //   title: i18n.t("config.configurations.list.users"),
  //     //   type: "item",
  //     //   icon: "group",
  //     //   url: "/users",
  //     // },
  //     // {
  //     //   id: "team-list-component",
  //     //   title: i18n.t("config.configurations.list.teams"),
  //     //   type: "item",
  //     //   icon: "groups",
  //     //   url: "/teams",
  //     // },
  //     // {
  //     //   id: "room-list-component",
  //     //   title: i18n.t("config.configurations.list.room"),
  //     //   type: "item",
  //     //   icon: "meeting_room",
  //     //   url: "/rooms",
  //     // },
  //   ],
  // },

  {
    id: "coordination",
    title: i18n.t("config.coordination.title"),
    type: "group",
    icon: "apps",
    children: [
      {
        id: "plan-component",
        title: i18n.t("config.coordination.list.plans"),
        type: "item",
        icon: "calendar_today",
        url: "/planning",
      },
      {
        id: "key-reservation-component",
        title: i18n.t("config.coordination.list.keyManagement"),
        type: "item",
        icon: "vpn_key",
        url: "/key-management",
      },
      {
        id: "request-component",
        title: i18n.t("config.coordination.list.requests"),
        type: "item",
        icon: "list",
        url: "/requests",
      },
    ],
  },

  {
    id: "meetings",
    title: i18n.t("config.meetings.title"),
    type: "group",
    icon: "apps",
    children: [
      {
        id: "reservation-component",
        title: i18n.t("config.meetings.list.reservation"),
        type: "item",
        icon: "calendar_today",
        url: "/reservations-calender",
      },
      {
        id: "room-list-component",
        title: i18n.t("config.meetings.list.room"),
        type: "item",
        icon: "meeting_room",
        url: "/rooms",
      },
    ],
  },

  {
    id: "members",
    title: i18n.t("config.members.title"),
    type: "group",
    icon: "apps",
    children: [
      {
        id: "user-list-component",
        title: i18n.t("config.members.list.users"),
        type: "item",
        icon: "group",
        url: "/users",
      },
      {
        id: "team-list-component",
        title: i18n.t("config.members.list.teams"),
        type: "item",
        icon: "groups",
        url: "/teams",
      },
      {
        id: "profile-component",
        title: i18n.t("config.members.list.profile"),
        type: "item",
        icon: "portrait",
        url: "/profile",
      },
    ],
  },
];

export default navigationLetfConfig;
