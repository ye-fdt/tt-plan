import { ApiMetaType } from "./api";
import { User } from "./user";
import { Room } from "./room";

/**
 * export reservation type
 */
export type ReservationType = {
  id: string;
  description: string;
  startTime: string;
  endTime: string;
  room: Room;
  user: User;
  dateCreated?: Date;
  dateUpdate?: Date;
};

/**
 * Export type add and update reservation
 */
export interface ReservationAddUpdateType {
  id?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  roomId?: string;
}
