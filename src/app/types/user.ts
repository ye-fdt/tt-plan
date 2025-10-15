import { ApiMetaType } from "./api";
import { Team } from "./team";

/**
 * Export user type
 */
export type User = {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  roles: string[];
  team?: Team;
  dateCreated?: Date;
  dateUpdate?: Date;
};

/**
 * Export Users type response api
 */
export type UsersTypeResponseApi = {
  data: User[];
  meta: ApiMetaType;
};

/**
 * Export password type
 */
export type Password = {
  currentPassword?: string;
  newPassword: string;
  confirmPassword: string;
  code?: string;
};

/**
 * Export user registring type
 */
export interface UserRegister extends User, Password {
  password?: string;
}

/**
 * Export profile form type
 */
export interface ProfileForm extends User {
  teamId?: string | null;
}

/**
 * Export edit user form type
 */
export interface EditUserForm extends User {
  selectedRole: {
    label: string;
    value: string;
  };
  teamType: string;
  teamId: string;
}

/**
 * Export add user form
 */
export interface AddUserForm extends User {
  selectedRole: {
    label: string;
    value: string;
  };
  teamType?: string;
  teamId?: string;
}

/**
 * Export current user type
 */
export type CurrentUser = {
  user: User;
  roles: User["roles"];
};

/**
 * Export data type Load users
 */
export type DataLoadUsers = {
  page: number;
  limit: number;
  searchTerm?: string;
  filters?: Record<string, any>;
};
