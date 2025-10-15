import { requestConstant } from "app/constant/requestConstant";
import { Team } from "app/types/team";
import i18n from "i18next";
/**
 * get role name
 * @param role
 * @returns
 */
export function getRoleName(role: string) {
  switch (role) {
    case "ROLE_MANAGER":
      return i18n.t("userList.userRole.roleManager");
    case "ROLE_DIRECTOR":
      return i18n.t("userList.userRole.roleDirector");
    case "ROLE_EMPLOYEE":
      return i18n.t("userList.userRole.roleEmployee");
    default:
      return "";
  }
}

/**
 * get team type name
 * @param type
 * @returns
 */
export function getTeamTypeName(type: string) {
  switch (type) {
    case "TEAM_CLIENT":
      return i18n.t("teamList.typeTeam.client");
    case "TEAM_OPS":
      return i18n.t("teamList.typeTeam.ops");
    case "TEAM_INTERN":
      return i18n.t("teamList.typeTeam.intern");
    case "TEAM_FIXED_DESK":
      return i18n.t("teamList.typeTeam.fixedDesk");
    default:
      return "";
  }
}

/**
 * get team type name
 * @param type
 * @returns
 */
export function getTeamName(team: Team) {
  switch (team.type) {
    case "TEAM_INTERN":
      return i18n.t("teamList.teamName.intern");
    case "TEAM_FIXED_DESK":
      return i18n.t("teamList.teamName.fixedDesk");
    default:
      return team.name || "";
  }
}

/**
 * get request type name
 * @param type
 * @returns
 */
export function getRequestTypeName(type: string) {
  switch (type) {
    case requestConstant.SWITCHING_TEAMS:
      return i18n.t("listRequest.requestType.switchingTeams");
    case requestConstant.teleworking:
      return i18n.t("listRequest.requestType.teleworking");
    case requestConstant.CHANGE_TELEWORKING_DAYS:
      return i18n.t("listRequest.requestType.changeTeleworking");
    case requestConstant.REQUEST_WORKING_IN_OFFICE:
      return i18n.t("listRequest.requestType.workingInOffice");
    case "EXCEPTIONAL_CHANGE_REGIME":
      return i18n.t("listRequest.requestType.exceptionalChangeRegime");
    default:
      return "";
  }
}

/**
 * get status name
 */
export function getStatusName(status: string) {
  switch (status) {
    case "PENDING":
      return i18n.t("listRequest.status.pending");
    case "SUCCESS":
      return i18n.t("listRequest.status.success");
    case "FAILED":
      return i18n.t("listRequest.status.failed");
    default:
      return "";
  }
}

/**
 * get repeat type
 */
export function getRepeatType(repeat: string) {
  switch (repeat) {
    case requestConstant.REPEAT_ONCE:
      return i18n.t("listRequest.repeatType.once");
    case requestConstant.REPEAT_WEEKLY:
      return i18n.t("listRequest.repeatType.weekly");
    default:
      return "";
  }
}

/**
 * Capitalize every first letter in sentence
 * @param str
 * @returns
 */
export function capitalizeFirstLetter(str) {
  return str
    .split(" ") // Split the string into an array of words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize the first letter of each word
    .join(" "); // Join the array back into a single string
}

/**
 * Formated date to yyyy-mm-dd
 */
export const convertDate = (dateToConvert: string) => {
  const date = new Date(dateToConvert);

  // Conversion en format YYYY-MM-DD
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Les mois sont indexés à partir de 0
  const day = String(date.getDate()).padStart(2, "0");
  const formattedDate = `${year}-${month}-${day}`;
  return formattedDate;
};
