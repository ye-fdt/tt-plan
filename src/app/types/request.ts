import { ApiMetaType } from "./api";
import { User } from "./user";

/**
 * Export request type
 */
export type Request = {
  id: string;
  description: string;
  affectedTo: User;
  status: string;
  type: string;
  user: User;
  repeatType: string;
  startDate: string;
  endDate?: string;
  fixedHomeDays?: string[] | null;
  previousHomeDays?: string[] | null;
  dateCreated?: Date;
  dateUpdate?: Date;
};

/**
 * Export request type response api
 */
export type RequestTypeResponseApi = {
  data: Request[];
  meta: ApiMetaType;
};

/**
 * Export type edit request
 */
export type AddRequestForm = {
  description: string;
  type: string;
  repeat: string;
  startDate: string;
  endDate?: string;
  months?:
    | {
        key: string;
        value: string;
      }[]
    | null;
  fixedHomeDays?: string[] | null;
  previousHomeDays?: string[] | null;
  teamId?: string;
};

/**
 * Export type edit request
 */
export type EditRequestForm = {
  id: string;
  status: string;
};
