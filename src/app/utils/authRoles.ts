/**
 * Authorization Roles
 */
export const authRoles = {
  ROLE_SUPER_ADMIN: ["ROLE_MANAGER"],
  ROLE_EMPLOYEE: ["ROLE_EMPLOYEE"],
  ROLE_MANAGER: ["ROLE_MANAGER"],
  ROLE_DIRECTOR: ["ROLE_DIRECTOR"],
  ALL_ROLES: ["ROLE_MANAGER", "ROLE_DIRECTOR", "ROLE_EMPLOYEE"],
};

export default authRoles;
