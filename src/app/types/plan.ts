import { User } from "./user";

/**
 * Export plan type
 */
export type Plan = {
  id: string;
  startDate: Date;
  endDate: Date;
  remoteDays: string[];
  officeDays: string[];
  user: User;
  dateCreated?: Date;
  dateUpdate?: Date;
};
