import { ApiMetaType } from "./api";

/**
 * Export Room type
 */
export type Room = {
  id: string;
  name: string;
  dateCreated?: Date;
  dateUpdate?: Date;
};

/**
 * Export room add type
 */
export type AddRoomForm = {
  name: string;
};

/**
 * Edit room add type
 */
export type EditRoomForm = {
  name: string;
  id: string;
};

/**
 * Export room type response api
 */
export type RoomTypeResponseApi = {
  data: Room[];
  meta: ApiMetaType;
};
