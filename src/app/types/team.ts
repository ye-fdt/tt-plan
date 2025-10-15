import { ApiMetaType } from "./api";
import { User } from "./user";

/**
 * Export team type
 */
export type Team = {
  id: string;
  name: string;
  type: string;
  bgColor: string;
  users: User[] | null;
  createdDate?: Date;
  updateDate?: Date;
};

/**
 * Export team add type
 */
export type AddTeamForm = {
  name: string;
  type: string;
  bgColor: string;
  users?: string[];
};

/**
 * Export edit form
 */
export type EditTeamForm = {
  name: string;
  type: string;
  bgColor: string;
  addUsers?: string[];
  removeUsers?: string[];
  users?: string[];
  id: string;
};

/**
 * Export team type response api
 */
export type TeamTypeResponseApi = {
  data: Team[];
  meta: ApiMetaType;
};
