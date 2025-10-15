import { useTranslation } from "react-i18next";
/**
 * Export request constant
 * we use this in many componant
 */
export const requestConstant = {
  chipAdmin: "Admin",
  chipUser: "User",
  chipManager: "Manager",
  teleworking: "TELEWORKING",
  SWITCHING_TEAMS: "SWITCHING_TEAMS",
  CHANGE_TELEWORKING_DAYS: "CHANGE_TELEWORKING_DAYS",
  REQUEST_WORKING_IN_OFFICE: "REQUEST_WORKING_IN_OFFICE",
  REPEAT_ONCE: "REPEAT_ONCE",
  REPEAT_WEEKLY: "REPEAT_WEEKLY",
};

export const requestConstantWithTranslation = () => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  const status = [
    { value: "PENDING", label: t("listRequest.status.pending") },
    { value: "SUCCESS", label: t("listRequest.status.success") },
    { value: "FAILED", label: t("listRequest.status.failed") },
  ];

  const type = [
    {
      value: "SWITCHING_TEAMS",
      label: t("listRequest.requestType.switchingTeams"),
    },
    {
      value: "TELEWORKING",
      label: t("listRequest.requestType.teleworking"),
    },
    {
      value: "CHANGE_TELEWORKING_DAYS",
      label: t("listRequest.requestType.changeTeleworking"),
    },
    {
      value: "REQUEST_WORKING_IN_OFFICE",
      label: t("listRequest.requestType.workingInOffice"),
    },
  ];

  return {
    status,
    type,
  };
};
