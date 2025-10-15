import { useTranslation } from "react-i18next";

export const opsManagerMail = "mbi@fondative.com";
/**
 * Export user constant
 * we use this in many componant
 */
export const userConstant = () => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Export select option role
   */
  const selectOptionRoleType = [
    {
      label: t("userList.userRole.roleDirector"),
      value: "ROLE_DIRECTOR",
    },
    {
      label: t("userList.userRole.roleManager"),
      value: "ROLE_MANAGER",
    },
    {
      label: t("userList.userRole.roleEmployee"),
      value: "ROLE_EMPLOYEE",
    },
  ];

  const opsManagerMail = "mbi@fondative.com";

  return {
    selectOptionRoleType,
    opsManagerMail,
  };
};
