import { useTranslation } from "react-i18next";

/**
 * Export team constant
 * we use this in many componant
 */
export const teamConstant = {
  teamClient: "TEAM_CLIENT",
  teamFixedDesk: "TEAM_FIXED_DESK",
  teamOps: "TEAM_OPS",
};

export const teamConstantWithTranslation = () => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  const teamTypeOption = [
    { label: t("teamList.typeTeam.client"), value: "TEAM_CLIENT" },
    { label: t("teamList.typeTeam.ops"), value: "TEAM_OPS" },
    { label: t("teamList.typeTeam.intern"), value: "TEAM_INTERN" },
    { label: t("teamList.typeTeam.fixedDesk"), value: "TEAM_FIXED_DESK" },
  ];

  return {
    teamTypeOption,
  };
};
